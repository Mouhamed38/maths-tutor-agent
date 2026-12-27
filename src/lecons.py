"""Leçons interactives : parcours, progression de l'élève et entraînement MathALÉA.

Le contenu des leçons est en JavaScript (src/static/lecons/contenu/), parce que les figures
et les vérifications tournent dans le navigateur. Ici : quelle leçon pour quelle fiche,
et ce qu'on enregistre. Une leçon porte le même slug que sa fiche de cours (2e-05, 1e-07…).
"""
from collections import defaultdict
from datetime import datetime, timedelta
from functools import wraps
from zoneinfo import ZoneInfo

from flask import Blueprint, abort, jsonify, redirect, render_template, request, session, url_for
from sqlalchemy.exc import IntegrityError

from src import mathalea
from src.models import (db, EntrainementResultat, FicheCours, JourActif, LeconProgres, LeconReponse,
                        MathaleaExercise)

bp = Blueprint("lecons", __name__)

NIVEAUX = {"2e": "Seconde", "1e": "Première"}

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


def module_de(fiche):
    return CHAPITRES.get(fiche.chapitre, (None, "Autres"))[0]


def fiche_ou_404(slug):
    fiche = db.session.get(FicheCours, slug)
    if fiche is None or module_de(fiche) is None:
        abort(404)
    return fiche


def exercices_de(fiche):
    codes = [c for c in (fiche.capacites or "").split(",") if c]
    if not codes:
        return []
    return (MathaleaExercise.query
            .filter(MathaleaExercise.capacite_code.in_(codes), MathaleaExercise.niveau == fiche.niveau,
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


def bilan_eleve(student_id):
    """Pour la page prof : leçons commencées et notions à retravailler."""
    fiches = {f.slug: f for f in FicheCours.query.all()}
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
                       key=lambda s: (fiches[s].niveau != "2e", fiches[s].numero)):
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
    niveau = request.args.get("niveau") or session.get("niveau_lecons", "2e")
    if niveau not in NIVEAUX:
        niveau = "2e"
    session["niveau_lecons"] = niveau
    sid = session.get("student_id")
    progres = {p.slug: p for p in LeconProgres.query.filter_by(student_id=sid)} if sid else {}
    parties, conseillee = {}, None
    for fiche in FicheCours.query.filter_by(niveau=niveau).order_by(FicheCours.numero):
        if module_de(fiche) is None:
            continue
        p = progres.get(fiche.slug)
        if conseillee is None and not (p and p.termine_le):
            conseillee = fiche.slug
        parties.setdefault(CHAPITRES[fiche.chapitre][1], []).append((fiche, p))
    # Une leçon commencée passe avant la suivante du parcours
    en_cours = [p for p in progres.values() if p.slug.startswith(niveau + "-") and p.etape and not p.termine_le]
    if en_cours:
        conseillee = max(en_cours, key=lambda p: p.maj_le).slug
    return render_template("lecons.html", niveau=niveau, niveaux=NIVEAUX, parties=parties, conseillee=conseillee,
                           serie=serie_de_jours(sid) if sid else 0, points=total_points(sid) if sid else 0)


@bp.route("/lecons/<slug>")
@connecte
def lecon(slug):
    fiche = fiche_ou_404(slug)
    sid = session.get("student_id")
    p = LeconProgres.query.filter_by(student_id=sid, slug=slug).first() if sid else None
    suivante = (FicheCours.query.filter(FicheCours.niveau == fiche.niveau, FicheCours.numero > fiche.numero)
                .order_by(FicheCours.numero).first())
    donnees = {
        "module": module_de(fiche), "niveau": fiche.niveau, "titre": fiche.titre, "depart": p.etape if p else 0,
        "acquis": [{"etape": r.etape, "premier": r.premier_coup, "points": r.points} for r in
                   LeconReponse.query.filter_by(student_id=sid, slug=slug).filter(LeconReponse.etape < p.etape)] if p and p.etape else [],
        "enregistrer": url_for("lecons.progres", slug=slug) if sid else None,
        "exercices": url_for("lecons.exercices", slug=slug) if exercices_de(fiche) else None,
        "fiche": url_for("fiche_detail", slug=slug), "parcours": url_for("lecons.parcours", niveau=fiche.niveau),
        "suivante": {"titre": suivante.titre, "url": url_for("lecons.lecon", slug=suivante.slug)} if suivante else None,
        "figure": request.args.get("figure") == "1",  # la figure seule, en coup de pouce pendant un exercice
    }
    return render_template("lecon.html", fiche=fiche, donnees=donnees, niveau_nom=NIVEAUX[fiche.niveau])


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
    groupes = {}
    for e in exercices_de(fiche):
        groupes.setdefault((e.capacite_code, e.capacite), []).append(e)
    return render_template("lecon_exercices.html", fiche=fiche, groupes=groupes, moteur=mathalea.moteur_actif(),
                           scores=meilleurs_scores(sid) if sid else {})


@bp.route("/lecons/<slug>/exercices/<ref>")
@connecte
def entrainement(slug, ref):
    from src.app import moteur_mathalea
    fiche = fiche_ou_404(slug)
    liste = exercices_de(fiche)
    refs = [e.ref for e in liste]
    if ref not in refs:
        abort(404)
    moteur = moteur_mathalea()
    if moteur is None:
        abort(503, "Exercices pas encore installés : lancer python -m src.mathalea.")
    rang = refs.index(ref)
    suivant = liste[rang + 1] if rang + 1 < len(liste) else None
    return render_template("entrainement.html", fiche=fiche, exercice=liste[rang], moteur=moteur, suivant=suivant,
                           rang=rang + 1, nombre=len(liste), enregistre=bool(session.get("student_id")))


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
    enregistrer(sid)
    return jsonify(ok=True)
