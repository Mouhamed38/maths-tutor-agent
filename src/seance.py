"""La séance : le professeur choisit un élève et un chapitre, et tout se fait sur la même page.

Et ce que la séance laisse à l'élève : des exercices de méthode qui reviennent avec de nouvelles
valeurs (ExerciceSuivi), et un exercice à rendre en photo (Exercise) dont le corrigé est déjà prêt.
"""
import re
from datetime import date, datetime, timedelta

from flask import Blueprint, abort, current_app, flash, g, jsonify, redirect, render_template, request, session, url_for

from src import revisions
from src.cartes import a_revoir, cartes_et_etats, en_texte, exercices_a_revoir, exercices_suivis, supprimer
from src.exercices_maison import PAR_REF
from src.lecons import (NIVEAUX, _entier, bilan_eleve, connecte, enregistrer, exercices_de, fiche_ou_404, lecons_du_niveau,
                        module_de, titre_de_lecon, trouver_exercice)
from src.models import Card, EntrainementEnCours, EntrainementResultat, ExerciceSuivi, Exercise, ExerciseSubmission, Student, db
from src.storage import save_image

bp = Blueprint("seance", __name__)

DUREE_SEANCE = timedelta(hours=3)  # ce qui a été ajouté depuis s'affiche en bas de la page
EN_REVISION = "revision"  # « leçon » sous laquelle on garde la position dans un exercice qui revient


@bp.before_request
def reserver_au_prof():
    if request.path.startswith("/teacher/") and not session.get("is_teacher"):
        if request.method == "POST":
            abort(403)
        return redirect(url_for("teacher_login"))


# --- Aides ------------------------------------------------------------------------------------------

def moteurs():
    """Ce qu'il faut au navigateur pour fabriquer un exercice : le moteur MathALÉA et le nôtre."""
    from src.app import moteur_mathalea
    return moteur_mathalea()


def jour_lu(texte):
    try:
        return date.fromisoformat(texte or "")
    except ValueError:
        return None


def eleves_choisis(valeurs):
    ids = [int(v) for v in valeurs if str(v).isdigit()]
    return Student.query.filter(Student.id.in_(ids)).order_by(Student.full_name).all() if ids else []


def exercice_du_chapitre(slug, ref):
    fiche = fiche_ou_404(slug)
    return fiche, next((e for e in exercices_de(fiche) if e.ref == ref), None) or abort(404)


def graine_lue(texte):
    return texte if isinstance(texte, str) and re.fullmatch(r"[\w-]{1,40}", texte) else None


def suivre(student_id, slug, ref):
    """L'exercice commence à revenir le lendemain : pendant la séance, on vient de le travailler."""
    if ExerciceSuivi.query.filter_by(student_id=student_id, ref=ref).first() is None:
        db.session.add(ExerciceSuivi(student_id=student_id, slug=slug, ref=ref,
                                     next_review_date=revisions.dans_n_jours(datetime.utcnow(), 1)))


def lignes_suivis(student_id):
    """[(suivi, titre, quand)] pour les listes de l'élève et du professeur."""
    return [(s, e.titre, revisions.quand(s.next_review_date)) for s in exercices_suivis(student_id) if (e := trouver_exercice(s.ref))]


# --- La page de la séance ---------------------------------------------------------------------------

@bp.route("/teacher/seance")
def page():
    tous = Student.query.order_by(Student.full_name).all()
    if "eleve" in request.args or "choix" in request.args:
        eleves = eleves_choisis(request.args.getlist("eleve"))
    else:
        eleves = eleves_choisis(session.get("seance_eleves", []))
    ids = [e.id for e in eleves]
    niveau = request.args.get("niveau") or next((e.niveau for e in eleves if e.niveau), None) or session.get("niveau_lecons", "2e")
    if niveau not in NIVEAUX:
        niveau = "2e"
    lecons = lecons_du_niveau(niveau)
    chapitre = request.args.get("chapitre")
    if chapitre is None:  # on reprend où on en était avec cet élève
        derniere = (Card.query.filter(Card.student_id.in_(ids), Card.lecon.isnot(None)).order_by(Card.id.desc()).first() if ids else None)
        garde = session.get("seance_chapitre") if session.get("seance_eleves") == ids else None
        chapitre = garde or (derniere.lecon if derniere else None)
    fiche = next((l for l in lecons if l.slug == chapitre), None)
    session["seance_eleves"], session["seance_chapitre"], session["niveau_lecons"] = ids, fiche.slug if fiche else None, niveau
    if fiche:
        session["dernier_chapitre"] = fiche.titre
    suivis = {}
    for s in ExerciceSuivi.query.filter(ExerciceSuivi.student_id.in_(ids)):
        suivis.setdefault(s.ref, set()).add(s.student_id)
    parties = {}
    for l in lecons:
        parties.setdefault(getattr(l, "partie", None) or "Automatismes", []).append(l)
    return render_template(
        "seance.html", tous=tous, eleves=eleves, ids=ids, niveau=niveau, niveaux=NIVEAUX, parties=parties, fiche=fiche,
        module=module_de(fiche) if fiche else None, exercices=exercices_de(fiche) if fiche else [], suivis=suivis,
        points=[point_de_depart(e) for e in eleves], moteur=moteurs(), maison=PAR_REF,
        dans_une_semaine=(revisions.jour_local(datetime.utcnow()) + timedelta(days=7)).isoformat(), **ajouts(ids))


def point_de_depart(eleve):
    """Ce qu'il est utile de savoir avant de commencer."""
    lignes = cartes_et_etats(eleve.id)
    copie = ExerciseSubmission.query.filter_by(student_id=eleve.id, status="pending").order_by(ExerciseSubmission.id).first()
    return {"eleve": eleve, "cartes": len(a_revoir(lignes)), "total": len(lignes), "copie": copie,
            "fragiles": [l["fiche"] for l in bilan_eleve(eleve.id)["lignes"] if l["fragile"]][:3],
            "rates": [titre for s, titre, _ in lignes_suivis(eleve.id) if s.total and s.justes < s.total][:3]}


def ajouts(ids):
    """Ce que la séance a déjà donné à ces élèves."""
    depuis = datetime.utcnow() - DUREE_SEANCE
    noms = {e.id: e.full_name for e in Student.query.filter(Student.id.in_(ids))}
    return {"noms": noms,
            "cartes_ajoutees": [(c, *en_texte(c)) for c in Card.query.filter(Card.student_id.in_(ids), Card.creee_le > depuis).order_by(Card.id)],
            "suivis_ajoutes": [(s, trouver_exercice(s.ref)) for s in ExerciceSuivi.query.filter(
                ExerciceSuivi.student_id.in_(ids), ExerciceSuivi.ajoute_le > depuis).order_by(ExerciceSuivi.id) if trouver_exercice(s.ref)],
            "donnes_ajoutes": Exercise.query.filter(Exercise.student_id.in_(ids), Exercise.donne_le > depuis).order_by(Exercise.id).all()}


@bp.route("/teacher/seance/ajouts")
def liste_ajouts():
    ids = [e.id for e in eleves_choisis(request.args.getlist("eleve"))]
    return render_template("_seance_ajouts.html", ids=ids, **ajouts(ids))


@bp.route("/teacher/seance/cartes/<slug>")
def cartes_deja(slug):
    """Questions des cartes prêtes que tous ces élèves ont déjà."""
    eleves = eleves_choisis(request.args.getlist("eleve"))
    ont = [{q for (q,) in db.session.query(Card.question).filter_by(student_id=e.id, lecon=slug)} for e in eleves]
    return jsonify(questions=sorted(set.intersection(*ont)) if ont else [])


def demande():
    """Corps JSON d'une action de la séance : (données, élèves)."""
    d = request.get_json(silent=True)
    if not isinstance(d, dict) or not isinstance(d.get("eleves"), list):
        abort(400)
    eleves = eleves_choisis(d["eleves"])
    return d, eleves or abort(400, "Choisis au moins un élève.")


@bp.route("/teacher/seance/suivre", methods=["POST"])
def faire_revenir():
    d, eleves = demande()
    fiche, exercice = exercice_du_chapitre(str(d.get("slug")), d.get("ref"))
    for e in eleves:
        if d.get("actif"):
            suivre(e.id, fiche.slug, exercice.ref)
        else:
            ExerciceSuivi.query.filter_by(student_id=e.id, ref=exercice.ref).delete()
    db.session.commit()
    return jsonify(ok=True)


@bp.route("/teacher/seance/donner", methods=["POST"])
def donner():
    """Un exercice du catalogue à rendre en photo : celui que le professeur a sous les yeux, mêmes nombres."""
    d, eleves = demande()
    fiche, exercice = exercice_du_chapitre(str(d.get("slug")), d.get("ref"))
    graine, questions = graine_lue(d.get("graine")), _entier(d.get("questions"), 1, 10)
    if graine is None or questions is None:
        abort(400)
    for e in eleves:
        db.session.add(Exercise(student_id=e.id, statement=exercice.titre, chapter=fiche.titre, slug=fiche.slug, ref=exercice.ref,
                                graine=graine, questions=questions, pour_le=jour_lu(d.get("pour_le"))))
    db.session.commit()
    return jsonify(ok=True)


@bp.route("/teacher/seance/ecrire", methods=["POST"])
def donner_le_mien():
    eleves = eleves_choisis(request.form.getlist("eleve"))
    texte = request.form.get("enonce", "").strip()[:5000]
    image = image_envoyee("image", "enonce")
    if not eleves or not (texte or image):
        abort(400, "Il manque l'élève ou l'énoncé.")
    slug = request.form.get("slug")
    for e in eleves:
        db.session.add(Exercise(student_id=e.id, statement=texte, image=image, chapter=titre_de_lecon(slug), slug=slug or None,
                                reference_answer=request.form.get("reponse", "").strip()[:5000] or None, pour_le=jour_lu(request.form.get("pour_le"))))
    db.session.commit()
    flash("Exercice donné à " + ", ".join(e.full_name for e in eleves) + ".")
    return redirect(url_for("seance.page", eleve=[e.id for e in eleves], chapitre=slug, _anchor="exercices"))


def image_envoyee(champ, prefixe):
    try:
        return save_image(request.files.get(champ), prefixe, current_app.config["UPLOAD_FOLDER"])
    except ValueError:
        abort(400, "Cette image n'est pas lisible : envoie une photo JPG ou PNG.")


@bp.route("/teacher/seance/retirer", methods=["POST"])
def retirer():
    d = request.get_json(silent=True) or {}
    modele = {"carte": Card, "suivi": ExerciceSuivi, "exercice": Exercise}.get(d.get("type")) or abort(400)
    objet = db.session.get(modele, _entier(d.get("id"), 1, 10**9) or abort(400)) or abort(404)
    if modele is Card:
        supprimer(objet)
    elif modele is Exercise and ExerciseSubmission.query.filter_by(exercise_id=objet.id).first():
        abort(409, "L'élève a déjà rendu cet exercice.")
    else:
        db.session.delete(objet)
        db.session.commit()
    return jsonify(ok=True)


# --- Un énoncé sur papier, avec ou sans corrigé -------------------------------------------------------

@bp.route("/lecons/<slug>/exercices/<ref>/enonce")
@connecte
def enonce(slug, ref):
    """Page sans menu, affichée dans un cadre : aperçu du professeur, exercice à rendre, correction."""
    fiche, exercice = exercice_du_chapitre(slug, ref)
    graine = graine_lue(request.args.get("graine")) or abort(400)
    questions = request.args.get("questions", 3, int)
    corrige = request.args.get("corrige") == "1"
    if corrige and not session.get("is_teacher"):  # l'élève voit le corrigé une fois sa copie corrigée
        corrige = g.eleve is not None and db.session.query(ExerciseSubmission.id).join(
            Exercise, Exercise.id == ExerciseSubmission.exercise_id).filter(
            Exercise.student_id == g.eleve.id, Exercise.ref == ref, Exercise.graine == graine,
            ExerciseSubmission.status != "pending").first() is not None
    maison = ref in PAR_REF
    moteur = None if maison else moteurs() or abort(503, "Exercices pas encore installés : lancer python -m src.mathalea.")
    return render_template("enonce.html", exercice=exercice, moteur=moteur, maison=maison, donnees={
        "uuid": exercice.uuid, "id": ref, "graine": graine, "questions": max(1, min(10, questions)), "corrige": corrige,
        "moteur": url_for("static", filename="lecons/moteur_maison.js") if maison else moteur["url"] + "/moteur.js"})


# --- Côté élève : l'exercice qui revient ---------------------------------------------------------------

def suivi_de_l_eleve(suivi_id):
    suivi = db.session.get(ExerciceSuivi, suivi_id)
    if g.eleve is None or suivi is None or suivi.student_id != g.eleve.id:
        abort(404)
    return suivi


@bp.route("/revision/exercice/<int:suivi_id>")
def rappel(suivi_id):
    if g.eleve is None:
        return redirect(url_for("home"))
    suivi = suivi_de_l_eleve(suivi_id)
    fiche, exercice = exercice_du_chapitre(suivi.slug, suivi.ref)
    maison = exercice.ref in PAR_REF
    moteur = None if maison else moteurs() or abort(503, "Exercices pas encore installés : lancer python -m src.mathalea.")
    p = db.session.get(EntrainementEnCours, (g.eleve.id, EN_REVISION, exercice.ref))
    return render_template(
        "entrainement.html", fiche=fiche, exercice=exercice, moteur=moteur, maison=maison, suivant=None, enregistre=True, rappel=suivi,
        questions=revisions.QUESTIONS_PAR_RAPPEL, reste=len(exercices_a_revoir(g.eleve.id)),
        pause={"graine": p.graine, "position": p.position, "justes": p.justes, "comptees": p.comptees} if p else None)


@bp.route("/revision/exercice/<int:suivi_id>/position", methods=["POST"])
def rappel_position(suivi_id):
    from src.lecons import noter_position
    suivi = suivi_de_l_eleve(suivi_id)
    noter_position(g.eleve.id, EN_REVISION, suivi.ref)
    return jsonify(ok=True)


@bp.route("/revision/exercice/<int:suivi_id>/resultat", methods=["POST"])
def rappel_resultat(suivi_id):
    suivi = suivi_de_l_eleve(suivi_id)
    d = request.get_json(silent=True)
    total = _entier(d.get("total"), 0, 100) if isinstance(d, dict) else None
    justes = _entier(d.get("justes"), 0, total) if total is not None else None
    if justes is None:
        abort(400)
    revisions.noter_exercice(suivi, justes, total)
    if total:
        db.session.add(EntrainementResultat(student_id=g.eleve.id, ref=suivi.ref, slug=suivi.slug, justes=justes, total=total))
    EntrainementEnCours.query.filter_by(student_id=g.eleve.id, slug=EN_REVISION, ref=suivi.ref).delete()
    enregistrer(g.eleve.id)
    return jsonify(quand=revisions.quand(suivi.next_review_date), reste=len(exercices_a_revoir(g.eleve.id)))


@bp.route("/revision/exercices", methods=["POST"])
def choisir_rappel():
    """L'élève garde, ou retire, un exercice dans ses révisions."""
    if g.eleve is None:
        abort(403)
    if request.form.get("retirer"):
        db.session.delete(suivi_de_l_eleve(_entier(request.form.get("retirer", type=int), 1, 10**9) or abort(400)))
        db.session.commit()
        return redirect(url_for("cards_list"))
    d = request.get_json(silent=True) or {}
    fiche, exercice = exercice_du_chapitre(str(d.get("slug")), d.get("ref"))
    suivre(g.eleve.id, fiche.slug, exercice.ref)
    db.session.commit()
    return jsonify(ok=True)
