"""Leçons interactives : parcours, progression de l'élève et entraînement MathALÉA.

Le contenu des leçons est en JavaScript (src/static/lecons/contenu/), parce que les figures
et les vérifications tournent dans le navigateur. Ici : quelle leçon pour quelle fiche,
et ce qu'on enregistre. Une leçon porte le même slug que sa fiche de cours (2e-05, 1e-07…).
"""
import re
from collections import defaultdict
from datetime import datetime, timedelta
from functools import wraps
from zoneinfo import ZoneInfo

from flask import Blueprint, abort, g, jsonify, redirect, render_template, request, session, url_for
from sqlalchemy.exc import IntegrityError

from src import mathalea
from src.programme import COMPLEMENTS, PROGRAMME
from src.cartes import MODELES
from src.exercices_maison import MAISON, PAR_REF
from src.models import (db, Card, EntrainementEnCours, EntrainementResultat, ExerciceSuivi, Exercise, FicheCours, JourActif, LeconProgres, LeconReponse,
                        MathaleaExercise, Student)

bp = Blueprint("lecons", __name__)

NIVEAUX = {"6e": "6e", "5e": "5e", "4e": "4e", "3e": "3e", "2e": "Seconde", "1e": "Première", "Terminale": "Terminale"}

# Chapitre du cahier (FicheCours.chapitre) -> module de contenu et partie du parcours
CHAPITRES = {
    "Proportions": ("proportions", "Proportions et évolutions"),
    "Pourcentages": ("pourcentages", "Proportions et évolutions"),
    "Évolutions": ("evolutions", "Proportions et évolutions"),
    "Évolutions successives": ("successives", "Proportions et évolutions"),
    "Évolution réciproque": ("reciproque", "Proportions et évolutions"),
    "Comparer": ("comparer", "Nombres et calculs"),
    "Fractions": ("fractions", "Nombres et calculs"),
    "Puissances": ("puissances", "Nombres et calculs"),
    "Différentes écritures": ("ecritures", "Nombres et calculs"),
    "Ordre de grandeur": ("ordre_grandeur", "Nombres et calculs"),
    "Conversions": ("conversions", "Nombres et calculs"),
    "Littéral élémentaire": ("litteral", "Calcul littéral"),
    "Développer, factoriser": ("developper", "Calcul littéral"),
    "Equations": ("equations", "Calcul littéral"),
    "Inéquations": ("inequations", "Calcul littéral"),
    "Isoler": ("isoler", "Calcul littéral"),
    "Problème": ("probleme", "Calcul littéral"),
    "Fonctions images antécédents": ("images", "Fonctions"),
    "Courbe": ("courbe", "Fonctions"),
    "Fonctions affines": ("affines", "Fonctions"),
    "Fonctions graphiques": ("graphique", "Fonctions"),
    "Statistiques Calculer": ("statistiques", "Statistiques et probabilités"),
    "Statistiques Représenter": ("diagrammes", "Statistiques et probabilités"),
    "Probabilités Calculs": ("probabilites", "Statistiques et probabilités"),
    "Probabilités conditionnelles": ("conditionnelles", "Statistiques et probabilités"),
    "Repérage": ("reperage", "Géométrie"),
    "Périmètres, aires, volumes": ("mesures", "Géométrie"),
    "Géométrie plane": ("geometrie", "Géométrie"),
}


def connecte(view):
    """Élève connecté ou professeur (qui essaie les leçons sans rien enregistrer)."""
    @wraps(view)
    def enveloppe(*args, **kwargs):
        if not session.get("student_id") and not session.get("is_teacher"):
            return redirect(url_for("home"))
        return view(*args, **kwargs)
    return enveloppe


AUTOMATISMES = {"2e": "Automatismes", "1e": "Automatismes pour l'épreuve de Première"}


def module_de(fiche):
    if fiche.slug in PROGRAMME:
        return fiche.module
    return CHAPITRES.get(fiche.chapitre, (None, "Autres"))[0]


def lecons_du_niveau(niveau):
    """Les leçons dans l'ordre conseillé : le programme de l'année, puis les automatismes de Coopmaths."""
    fiches = FicheCours.query.filter_by(niveau=niveau).order_by(FicheCours.numero).all()
    return [l for l in PROGRAMME.values() if l.niveau == niveau] + [f for f in fiches if module_de(f)]


def fiche_ou_404(slug):
    """Leçon du programme (src/programme.py) ou fiche de Coopmaths : les deux ont slug, titre, niveau et numero."""
    if slug in PROGRAMME:
        return PROGRAMME[slug]
    fiche = db.session.get(FicheCours, slug)
    if fiche is None or module_de(fiche) is None:
        abort(404)
    return fiche


def exercices_de(fiche):
    """Tous les exercices du chapitre : ceux de MathALÉA, puis les nôtres."""
    return exercices_mathalea(fiche) + MAISON.get(module_de(fiche), [])


def a_des_exercices(fiche):
    return bool(fiche.capacites) or module_de(fiche) in MAISON


def trouver_exercice(ref):
    return PAR_REF.get(ref) or db.session.get(MathaleaExercise, ref)


# Défauts constatés dans cette version de MathALÉA : pas de corrigé, page vide, aucune réponse à saisir,
# ou un tirage sur cent environ qui fige la page (seconde ligne)
ECARTES = {"3Auto", "5N1L-5", "5N2C", "5N5autoA", "1G12-2",
           "1A-S02-6", "2A-S2-6", "4C20-1", "5N3A", "1G12-1",
           "5G5E-2"}  # ses nombres changent même avec la même graine : élève et corrigé ne concorderaient pas


def exercices_mathalea(fiche):
    codes = [c for c in (fiche.capacites or "").split(",") if c]
    if fiche.slug not in PROGRAMME:
        codes += COMPLEMENTS.get(fiche.niveau, {}).get(fiche.chapitre, [])
    if not codes:
        return []
    if fiche.slug in PROGRAMME:
        # Plusieurs voies de Première partagent des exercices : on garde un seul exemplaire de chaque titre
        trouves = (MathaleaExercise.query
                   .filter(MathaleaExercise.capacite_code.in_(codes), MathaleaExercise.niveau == fiche.niveau,
                           MathaleaExercise.actif.is_(True), MathaleaExercise.interactif.is_(True)).all())
        trouves = [e for e in trouves if fiche.garde(e.ref) and e.ref not in ECARTES]
        trouves.sort(key=lambda e: (codes.index(e.capacite_code), [int(m) if m.isdigit() else m for m in re.split(r"(\d+)", e.ref)]))
        uniques = {}
        for e in trouves:
            uniques.setdefault(e.titre.replace("’", "'").strip(), e)
        return list(uniques.values())
    return (MathaleaExercise.query
            .filter(MathaleaExercise.capacite_code.in_(codes), MathaleaExercise.niveau == fiche.niveau, MathaleaExercise.ref.notin_(ECARTES),
                    MathaleaExercise.actif.is_(True), MathaleaExercise.interactif.is_(True))
            .order_by(MathaleaExercise.ref).all())


def aujourdhui():
    return datetime.now(ZoneInfo("Europe/Paris")).date()


def enregistrer(student_id):
    """Valide les changements, puis note que l'élève a travaillé aujourd'hui. Chaque ajout est validé
    à part : si deux envois arrivent en même temps, le second ne fait pas perdre le reste."""
    try:
        db.session.commit()
    except IntegrityError:  # double clic : le premier envoi a déjà créé la ligne
        db.session.rollback()
    jour = aujourdhui()
    if db.session.get(JourActif, (student_id, jour)) is None:
        db.session.add(JourActif(student_id=student_id, jour=jour))
        try:
            db.session.commit()
        except IntegrityError:
            db.session.rollback()


def serie_de_jours(student_id):
    """Nombre de jours d'affilée, jusqu'à aujourd'hui ou hier (la série n'est pas encore perdue)."""
    jours = {j for (j,) in db.session.query(JourActif.jour).filter_by(student_id=student_id)}
    jour = aujourdhui()
    if jour not in jours:
        jour -= timedelta(days=1)
    serie = 0
    while jour in jours:
        serie += 1
        jour -= timedelta(days=1)
    return serie


def total_points(student_id):
    lecons = db.session.query(db.func.coalesce(db.func.sum(LeconReponse.points), 0)).filter_by(student_id=student_id).scalar()
    justes = db.session.query(db.func.coalesce(db.func.sum(EntrainementResultat.justes), 0)).filter_by(student_id=student_id).scalar()
    return int(lecons) + 2 * int(justes)


def meilleurs_scores(student_id):
    """{ref: meilleur taux de réussite entre 0 et 1}"""
    scores = {}
    for r in EntrainementResultat.query.filter_by(student_id=student_id):
        if r.total:
            scores[r.ref] = max(scores.get(r.ref, 0), r.justes / r.total)
    return scores


def chapitre_de_la_seance(student_id):
    """(chapitre, date) du dernier ajout du professeur : méthode qui revient ou exercice à rendre."""
    dates = [(s.slug, s.ajoute_le) for s in ExerciceSuivi.query.filter_by(student_id=student_id)]
    dates += [(e.slug, e.donne_le) for e in Exercise.query.filter_by(student_id=student_id) if e.slug and e.donne_le]
    return max(dates, key=lambda d: d[1]) if dates else None


def avancement(student_id, lecons):
    """({slug: progrès}, leçon conseillée) : celle de la dernière séance, la dernière commencée, sinon la première pas terminée."""
    progres = {p.slug: p for p in LeconProgres.query.filter_by(student_id=student_id)} if student_id else {}
    par_slug = {l.slug: l for l in lecons}
    en_cours = [p for p in progres.values() if p.slug in par_slug and p.etape and not p.termine_le]
    vu = chapitre_de_la_seance(student_id) if student_id else None
    if vu and vu[0] in par_slug and not (vu[0] in progres and progres[vu[0]].termine_le) and all(p.maj_le < vu[1] for p in en_cours):
        return progres, par_slug[vu[0]]  # ce qu'on vient de voir en cours passe devant
    if en_cours:
        return progres, par_slug[max(en_cours, key=lambda p: p.maj_le).slug]
    return progres, next((l for l in lecons if not (l.slug in progres and progres[l.slug].termine_le)), None)


def lecon_a_continuer(student_id, niveau):
    """Pour l'accueil : (leçon, déjà commencée ?), ou None quand tout est terminé."""
    progres, lecon = avancement(student_id, lecons_du_niveau(niveau))
    if lecon is None:
        return None
    return lecon, bool(lecon.slug in progres and progres[lecon.slug].etape)


def titre_de_lecon(slug):
    if not slug:
        return None
    lecon = PROGRAMME.get(slug) or db.session.get(FicheCours, slug)
    return lecon.titre if lecon else None


def entrainements_du_niveau(student_id, niveau):
    """Onglet Exercices : les leçons de la classe qui ont des exercices, et la série laissée en plan."""
    faits = dict(db.session.query(EntrainementResultat.slug, db.func.count(db.distinct(EntrainementResultat.ref)))
                 .filter_by(student_id=student_id).group_by(EntrainementResultat.slug).all())
    lecons = [(l, faits.get(l.slug, 0)) for l in lecons_du_niveau(niveau) if a_des_exercices(l)]
    reprise = (EntrainementEnCours.query.filter_by(student_id=student_id)
               .filter(EntrainementEnCours.slug.in_([l.slug for l, _ in lecons]))
               .order_by(EntrainementEnCours.maj_le.desc()).first())
    exercice = trouver_exercice(reprise.ref) if reprise else None
    return {"lecons": lecons, "reprise": (reprise, exercice) if exercice else None}


def bilan_eleve(student_id):
    """Pour la page prof : leçons commencées et notions à retravailler."""
    fiches = {f.slug: f for f in FicheCours.query.all()} | PROGRAMME
    ratees, posees = defaultdict(int), defaultdict(int)
    for r in LeconReponse.query.filter_by(student_id=student_id):
        posees[r.slug] += 1
        ratees[r.slug] += not r.premier_coup
    justes, total = defaultdict(int), defaultdict(int)
    for r in EntrainementResultat.query.filter_by(student_id=student_id):
        justes[r.slug] += r.justes
        total[r.slug] += r.total
    progres = {p.slug: p for p in LeconProgres.query.filter_by(student_id=student_id)}
    lignes = []
    for slug in sorted((set(progres) | set(posees) | set(total)) & set(fiches),
                       key=lambda s: (list(NIVEAUX).index(fiches[s].niveau), s not in PROGRAMME, fiches[s].numero)):
        questions = posees[slug] + total[slug]
        reussies = posees[slug] - ratees[slug] + justes[slug]
        taux = round(100 * reussies / questions) if questions else None
        lignes.append({"fiche": fiches[slug], "progres": progres.get(slug), "taux": taux, "questions": questions,
                       "lecon": (posees[slug] - ratees[slug], posees[slug]), "exos": (justes[slug], total[slug]),
                       "fragile": questions >= 4 and taux < 60})
    return {"lignes": lignes, "serie": serie_de_jours(student_id), "points": total_points(student_id),
            "terminees": sum(1 for p in progres.values() if p.termine_le)}


# ---------------------------------------------------------------------------
# Pages
# ---------------------------------------------------------------------------

@bp.route("/lecons")
@connecte
def parcours():
    # La classe de l'élève, sinon le dernier niveau ouvert (professeur) ; les autres restent à un toucher
    niveau = request.args.get("niveau") or (g.eleve and g.eleve.niveau) or session.get("niveau_lecons", "2e")
    if niveau not in NIVEAUX:
        niveau = "2e"
    if g.eleve is None:
        session["niveau_lecons"] = niveau
    sid = session.get("student_id")
    lecons = lecons_du_niveau(niveau)
    progres, conseillee = avancement(sid, lecons)
    parties = {}
    for fiche in lecons:
        if fiche.slug in PROGRAMME:
            partie = fiche.partie
        else:
            partie = f"{AUTOMATISMES[niveau]} : {CHAPITRES[fiche.chapitre][1]}"
        parties.setdefault(partie, []).append((fiche, progres.get(fiche.slug)))
    return render_template("lecons.html", avec_exos={l.slug for l in lecons if a_des_exercices(l)}, niveau=niveau, niveaux=NIVEAUX, parties=parties, conseillee=conseillee and conseillee.slug,
                           serie=serie_de_jours(sid) if sid else 0, points=total_points(sid) if sid else 0)


def page_du_chapitre(slug, vue, **plus):
    """Une des pages d'un chapitre : la leçon, la feuille de révision, les cartes prêtes, ou la figure seule."""
    fiche = fiche_ou_404(slug)
    sid = session.get("student_id")
    programme, exos = slug in PROGRAMME, bool(exercices_de(fiche))
    donnees = {
        "module": module_de(fiche), "niveau": fiche.niveau, "titre": fiche.titre, "slug": slug, "vue": vue,
        "fiche": url_for("lecons.feuille", slug=slug), "cartes": url_for("lecons.cartes_pretes", slug=slug),
        "exercices": url_for("lecons.exercices", slug=slug) if exos else None,
        "carte": url_for("add_card" if sid else "teacher_add_card", lecon=slug),
        "coopmaths": None if programme else url_for("fiche_detail", slug=slug),
        # Ouverte pendant une séance, la leçon ramène à la séance
        "parcours": (url_for("seance.page", chapitre=slug) if session.get("is_teacher") and not sid and session.get("seance_chapitre") == slug
                     else url_for("lecons.parcours", niveau=fiche.niveau)), **plus,
    }
    return render_template("lecon.html", fiche=fiche, donnees=donnees, niveau_nom=NIVEAUX[fiche.niveau],
                           programme=programme, vue=vue, exos=exos)


@bp.route("/lecons/<slug>")
@connecte
def lecon(slug):
    if request.args.get("resume") == "1":  # ancien lien vers le résumé
        return redirect(url_for("lecons.feuille", slug=slug))
    fiche = fiche_ou_404(slug)
    sid = session.get("student_id")
    if request.args.get("figure") == "1":  # la figure seule, en coup de pouce pendant un exercice
        return page_du_chapitre(slug, "figure")
    p = LeconProgres.query.filter_by(student_id=sid, slug=slug).first() if sid else None
    toutes = lecons_du_niveau(fiche.niveau)
    rang = [f.slug for f in toutes].index(slug)
    suivante = toutes[rang + 1] if rang + 1 < len(toutes) else None
    return page_du_chapitre(
        slug, "lecon", depart=p.etape if p else 0,
        acquis=[{"etape": r.etape, "premier": r.premier_coup, "points": r.points} for r in
                LeconReponse.query.filter_by(student_id=sid, slug=slug).filter(LeconReponse.etape < p.etape)] if p and p.etape else [],
        enregistrer=url_for("lecons.progres", slug=slug) if sid else None,
        suivante={"titre": suivante.titre, "url": url_for("lecons.lecon", slug=suivante.slug)} if suivante else None)


@bp.route("/lecons/<slug>/fiche")
@connecte
def feuille(slug):
    return page_du_chapitre(slug, "fiche")


@bp.route("/lecons/<slug>/cartes", methods=["GET", "POST"])
@connecte
def cartes_pretes(slug):
    """Cartes déjà écrites pour le chapitre : l'élève prend celles qu'il veut, le professeur les donne à ses élèves."""
    fiche = fiche_ou_404(slug)
    sid = session.get("student_id")
    if request.args.get("seance") and session.get("is_teacher"):
        sid = None  # depuis la séance, le professeur donne toujours à ses élèves
    if request.method == "GET":
        if sid:
            deja = [q for (q,) in db.session.query(Card.question).filter_by(student_id=sid, lecon=slug)]
            return page_du_chapitre(slug, "cartes", deja=deja, ajouter=url_for("lecons.cartes_pretes", slug=slug),
                                    reviser=url_for("review_cards"))
        eleves = [{"id": e.id, "nom": e.full_name} for e in Student.query.order_by(Student.full_name)]
        return page_du_chapitre(slug, "cartes", deja=[], eleves=eleves, ajouter=url_for("lecons.cartes_pretes", slug=slug))
    d = request.get_json(silent=True)
    if not isinstance(d, dict) or not isinstance(d.get("cartes"), list) or not 1 <= len(d["cartes"]) <= 40:
        abort(400)
    if sid:
        cibles = [sid]
    else:
        choisis = d.get("eleves")
        if not isinstance(choisis, list) or not all(isinstance(i, int) for i in choisis):
            abort(400)
        cibles = [e.id for e in Student.query.filter(Student.id.in_(choisis))]
    textes = []
    for c in d["cartes"]:
        if not isinstance(c, dict) or c.get("modele") not in MODELES or not all(
                isinstance(c.get(k), str) and 0 < len(c[k].strip()) <= 3000 for k in ("q", "r")):
            abort(400)
        textes.append((c["modele"], c["q"].strip(), c["r"].strip()))
    ajoutees = 0
    for cible in cibles:
        deja = {q for (q,) in db.session.query(Card.question).filter_by(student_id=cible, lecon=slug)}
        for modele, question, reponse in textes:
            if question not in deja:
                deja.add(question)
                db.session.add(Card(student_id=cible, question=question, answer=reponse, modele=modele,
                                    chapter=fiche.titre[:255], lecon=slug))
                ajoutees += 1
    db.session.commit()
    return jsonify(ajoutees=ajoutees)


def _entier(valeur, mini, maxi):
    return valeur if isinstance(valeur, int) and not isinstance(valeur, bool) and mini <= valeur <= maxi else None


@bp.route("/lecons/<slug>/progres", methods=["POST"])
def progres(slug):
    sid = session.get("student_id")
    if not sid:
        abort(403)
    fiche_ou_404(slug)
    d = request.get_json(silent=True)
    if not isinstance(d, dict):
        abort(400)
    suivante = _entier(d.get("suivante"), 0, 60)
    if suivante is None:
        abort(400)
    p = LeconProgres.query.filter_by(student_id=sid, slug=slug).first()
    if p is None:
        p = LeconProgres(student_id=sid, slug=slug, etape=0, etoiles=0)
        db.session.add(p)
    p.maj_le = datetime.utcnow()
    p.etape = suivante if d.get("fin") else max(p.etape or 0, suivante)
    if d.get("fin"):
        p.etoiles = max(p.etoiles or 0, _entier(d.get("etoiles"), 1, 3) or 1)
        p.termine_le = p.termine_le or p.maj_le
    if d.get("question"):
        etape, points = _entier(d.get("etape"), 0, 60), _entier(d.get("points"), 0, 10)
        if etape is None or points is None:
            abort(400)
        r = LeconReponse.query.filter_by(student_id=sid, slug=slug, etape=etape).first()
        if r is None:
            db.session.add(LeconReponse(student_id=sid, slug=slug, etape=etape, points=points,
                                        premier_coup=d.get("premier") is True))
        else:  # refaire une leçon améliore les points, sans les cumuler
            r.points = max(r.points, points)
            r.premier_coup = r.premier_coup or d.get("premier") is True
    enregistrer(sid)
    return jsonify(ok=True)


@bp.route("/lecons/<slug>/exercices")
@connecte
def exercices(slug):
    fiche = fiche_ou_404(slug)
    sid = session.get("student_id")
    liste, groupes = exercices_de(fiche), {}
    for e in liste:
        groupes.setdefault(e.capacite, []).append(e)
    scores = meilleurs_scores(sid) if sid else {}
    en_cours = {r.ref: r for r in EntrainementEnCours.query.filter_by(student_id=sid, slug=slug)} if sid else {}
    # L'exercice laissé en plan le plus récent, sinon le premier qui n'est pas encore réussi
    a_finir = [e for e in liste if e.ref in en_cours]
    reprendre = (max(a_finir, key=lambda e: en_cours[e.ref].maj_le) if a_finir
                 else next((e for e in liste if scores.get(e.ref, 0) < 0.8), None) if scores else None)
    return render_template("lecon_exercices.html", fiche=fiche, groupes=groupes, moteur=mathalea.moteur_actif(),
                           scores=scores, en_cours=en_cours, reprendre=reprendre, vue="exercices", exos=bool(liste))


@bp.route("/lecons/<slug>/exercices/feuille")
@connecte
def feuille_exercices(slug):
    """Pour le professeur : les exercices du chapitre à imprimer, avec leur correction."""
    from src.app import moteur_mathalea
    if not session.get("is_teacher"):
        abort(403)
    fiche = fiche_ou_404(slug)
    return render_template("feuille_exercices.html", fiche=fiche, niveau_nom=NIVEAUX[fiche.niveau], exercices=exercices_de(fiche),
                           moteur=moteur_mathalea(), maison=PAR_REF)


@bp.route("/teacher/exercices")
@connecte
def exercices_prof():
    """Tous les chapitres d'une classe, avec leurs exercices à imprimer ou à essayer."""
    if not session.get("is_teacher"):
        return redirect(url_for("home"))
    niveau = request.args.get("niveau") or session.get("niveau_lecons", "2e")
    if niveau not in NIVEAUX:
        niveau = "2e"
    session["niveau_lecons"] = niveau
    parties = {}
    for fiche in lecons_du_niveau(niveau):
        partie = fiche.partie if fiche.slug in PROGRAMME else f"{AUTOMATISMES[niveau]} : {CHAPITRES[fiche.chapitre][1]}"
        parties.setdefault(partie, []).append((fiche, len(exercices_de(fiche))))
    return render_template("exercices_prof.html", niveau=niveau, niveaux=NIVEAUX, parties=parties,
                           total=sum(n for l in parties.values() for _, n in l))


@bp.route("/lecons/<slug>/exercices/<ref>")
@connecte
def entrainement(slug, ref):
    from src.app import moteur_mathalea
    fiche = fiche_ou_404(slug)
    liste = exercices_de(fiche)
    refs = [e.ref for e in liste]
    if ref not in refs:
        abort(404)
    maison = ref in PAR_REF
    moteur = None if maison else moteur_mathalea()
    if moteur is None and not maison:
        abort(503, "Exercices pas encore installés : lancer python -m src.mathalea.")
    rang, sid = refs.index(ref), session.get("student_id")
    pause = db.session.get(EntrainementEnCours, (sid, slug, ref)) if sid else None
    suivant = liste[rang + 1] if rang + 1 < len(liste) else None
    revient = bool(sid and ExerciceSuivi.query.filter_by(student_id=sid, ref=ref).first())
    return render_template("entrainement.html", revient=revient, fiche=fiche, exercice=liste[rang], moteur=moteur, maison=maison, suivant=suivant,
                           rang=rang + 1, nombre=len(liste), enregistre=bool(sid),
                           pause={"graine": pause.graine, "position": pause.position, "justes": pause.justes,
                                  "comptees": pause.comptees} if pause else None)


@bp.route("/lecons/<slug>/exercices/<ref>/position", methods=["POST"])
def position(slug, ref):
    """Note où en est l'élève dans la série, à chaque question vérifiée."""
    sid = session.get("student_id")
    if not sid:
        abort(403)
    if ref not in {e.ref for e in exercices_de(fiche_ou_404(slug))}:
        abort(404)
    noter_position(sid, slug, ref)
    return jsonify(ok=True)


def noter_position(sid, slug, ref):
    d = request.get_json(silent=True)
    if not isinstance(d, dict):
        abort(400)
    questions = _entier(d.get("questions"), 1, 100)
    faite = _entier(d.get("position"), 0, questions) if questions else None
    comptees = _entier(d.get("comptees"), 0, faite) if faite is not None else None
    justes = _entier(d.get("justes"), 0, comptees) if comptees is not None else None
    graine = d.get("graine")
    if justes is None or not isinstance(graine, str) or not re.fullmatch(r"[\w-]{1,64}", graine):
        abort(400)
    db.session.merge(EntrainementEnCours(student_id=sid, slug=slug, ref=ref, graine=graine, position=faite,
                                         questions=questions, justes=justes, comptees=comptees,
                                         maj_le=datetime.utcnow()))
    enregistrer(sid)


@bp.route("/lecons/<slug>/exercices/<ref>/resultat", methods=["POST"])
def resultat(slug, ref):
    sid = session.get("student_id")
    if not sid:
        abort(403)
    fiche = fiche_ou_404(slug)
    if ref not in {e.ref for e in exercices_de(fiche)}:
        abort(404)
    d = request.get_json(silent=True)
    if not isinstance(d, dict):
        abort(400)
    total = _entier(d.get("total"), 1, 100)
    justes = _entier(d.get("justes"), 0, total) if total else None
    if justes is None:
        abort(400)
    db.session.add(EntrainementResultat(student_id=sid, ref=ref, slug=slug, justes=justes, total=total))
    EntrainementEnCours.query.filter_by(student_id=sid, slug=slug, ref=ref).delete()
    enregistrer(sid)
    return jsonify(ok=True)
