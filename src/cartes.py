"""Cartes de révision : écriture du texte et ordre de passage.

Une carte est un texte simple avec des formules entre $…$, comme dans les leçons, affiché par
src/static/cartes/carte.js. Les cartes d'avant ce format (modele vide) contiennent une seule
formule LaTeX écrite par MathLive : elles sont converties à l'affichage, sans toucher à la base.
"""
import re
from datetime import datetime, timedelta

from src import revisions
from src.models import Card, ExerciceSuivi, ReviewLog, StudentCardState, db
from src.programme import PROGRAMME

MODELES = ("formule", "methode")


def _accolade_fermante(s, i):
    """Position de l'accolade qui ferme celle ouverte en i, ou -1."""
    niveau = 0
    while i < len(s):
        if s[i] == "\\":
            i += 2
            continue
        niveau += (s[i] == "{") - (s[i] == "}")
        if niveau == 0:
            return i
        i += 1
    return -1


def texte_depuis_latex(latex):
    """« \\text{Dérivée de }x^2 » -> « Dérivée de $x^2$ ». Le texte pris dans une formule plus grande
    (accolades, \\left…\\right, \\begin…\\end) y reste."""
    s = latex or ""
    if "$" in s or ("\\" not in s and re.search(r"[^\W\d_]{3,}", s)):
        return s  # déjà du texte
    morceaux, formule, i, blocs = [], "", 0, 0

    def vider():
        nonlocal formule
        if formule.strip():
            morceaux.append(f"${formule.strip()}$")
        formule = ""

    while i < len(s):
        commande = re.match(r"\\([a-zA-Z]+|.)", s[i:], re.S)
        if commande is None:
            fin = _accolade_fermante(s, i) if s[i] == "{" else i
            fin = len(s) - 1 if fin < 0 else fin
            formule += s[i:fin + 1]
            i = fin + 1
            continue
        nom, suite = commande.group(1), i + commande.end()
        if nom == "text" and blocs == 0 and s[suite:suite + 1] == "{" and (fin := _accolade_fermante(s, suite)) > 0:
            vider()
            morceaux.append(s[suite + 1:fin])
            i = fin + 1
            continue
        if nom == "\\" and blocs == 0:
            vider()
            morceaux.append("\n")
        else:
            blocs += (nom in ("left", "mleft", "begin")) - (nom in ("right", "mright", "end"))
            formule += commande.group(0)
        i = suite
    vider()
    return "".join(morceaux)


def en_texte(carte):
    """(question, réponse) prêtes à afficher, avec les formules entre $…$."""
    if carte.modele in MODELES:
        return carte.question, carte.answer
    return texte_depuis_latex(carte.question), texte_depuis_latex(carte.answer)


def lecon_du_chapitre(chapitre, slug, niveau):
    """Leçon liée à une carte : celle d'où elle vient, sinon celle qui porte le nom du chapitre."""
    if slug in PROGRAMME or (slug and re.fullmatch(r"(2e|1e)-\d{2}", slug)):
        return slug
    from src.lecons import lecons_du_niveau
    if not chapitre or not niveau:
        return None
    return next((l.slug for l in lecons_du_niveau(niveau) if l.titre.casefold() == chapitre.casefold()), None)


def cartes_et_etats(student_id):
    return (db.session.query(Card, StudentCardState)
            .outerjoin(StudentCardState, (StudentCardState.card_id == Card.id) & (StudentCardState.student_id == student_id))
            .filter(Card.student_id == student_id).order_by(Card.id).all())


def a_revoir(lignes, maintenant=None):
    """Cartes à montrer maintenant : d'abord celles dont la date est passée (la plus en retard en tête),
    puis les cartes jamais vues, et à la fin celles qu'on vient de rater, sans attendre leur minute."""
    maintenant = maintenant or datetime.utcnow()
    dues, neuves, ratees = [], [], []
    for carte, etat in lignes:
        if etat is None:
            neuves.append((carte, etat))
        elif etat.repetitions == 0 and maintenant - etat.last_reviewed_at < timedelta(hours=1):
            ratees.append((carte, etat))
        elif etat.next_review_date <= maintenant:
            dues.append((carte, etat))
    dues.sort(key=lambda l: l[1].next_review_date)
    ratees.sort(key=lambda l: l[1].last_reviewed_at)
    return dues + neuves + ratees


def prochaine_revision(lignes):
    """Date de la prochaine carte à revoir, ou None."""
    dates = [etat.next_review_date for _, etat in lignes if etat is not None]
    return min(dates) if dates else None


def supprimer(carte):
    StudentCardState.query.filter_by(card_id=carte.id).delete()
    ReviewLog.query.filter_by(card_id=carte.id).delete()
    db.session.delete(carte)
    db.session.commit()


def exercices_suivis(student_id):
    """Exercices de méthode qui reviennent pour cet élève, le plus proche d'abord."""
    return ExerciceSuivi.query.filter_by(student_id=student_id).order_by(ExerciceSuivi.next_review_date, ExerciceSuivi.id).all()


def exercices_a_revoir(student_id, maintenant=None):
    """Ceux d'aujourd'hui : trois par jour au plus, les plus en retard d'abord."""
    maintenant = maintenant or datetime.utcnow()
    suivis, jour = exercices_suivis(student_id), revisions.jour_local(maintenant)
    faits = sum(1 for s in suivis if s.last_reviewed_at and revisions.jour_local(s.last_reviewed_at) == jour)
    dus = [s for s in suivis if s.next_review_date <= maintenant]
    return dus[:max(0, revisions.EXERCICES_PAR_JOUR - faits)]
