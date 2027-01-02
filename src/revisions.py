"""Quand revoir une carte ou un exercice.

Une carte connue depuis longtemps puis ratée ne repart pas de zéro : elle est « en rattrapage »
(repetitions à 0, intervalle réduit mais gardé). Elle repasse à la fin de la séance, puis revient
plus tôt que prévu, et ses écarts s'allongent de nouveau.
"""
from datetime import datetime, time, timedelta, timezone
from zoneinfo import ZoneInfo

PARIS = ZoneInfo("Europe/Paris")
NOTES = ("again", "hard", "good", "easy")
EXERCICES_PAR_JOUR = 3  # un exercice est plus long qu'une carte : le reste attend le lendemain
QUESTIONS_PAR_RAPPEL = 2


def jour_local(utc):
    """Jour de travail à Paris ; il change à 3 h, pas à minuit."""
    return (utc.replace(tzinfo=timezone.utc).astimezone(PARIS) - timedelta(hours=3)).date()


def dans_n_jours(maintenant, jours):
    """3 h du matin ce jour-là : une carte révisée le soir est déjà prête l'après-midi du jour prévu."""
    jour = jour_local(maintenant) + timedelta(days=jours)
    return datetime.combine(jour, time(3), PARIS).astimezone(timezone.utc).replace(tzinfo=None)


def calculer(intervalle, facilite, repetitions, note):
    """(intervalle en jours, facilité, répétitions, délai en minutes ou None si le délai est l'intervalle)"""
    i, rattrapage = intervalle, repetitions == 0 and intervalle > 0
    if note == "again":
        if rattrapage:  # ratée deux fois de suite : l'acquis ne fond pas une seconde fois
            return i, facilite, 0, 1
        return (max(1, round(i * 0.2)) if i else 0), max(1.3, facilite - 0.2), 0, 1
    if note == "hard":
        facilite = max(1.3, facilite - 0.15)
        if i == 0:
            return 0, facilite, repetitions + 1, 10
        return max(1, round(i * (0.5 if rattrapage else 0.3))), facilite, repetitions + 1, None
    if note == "easy":
        facilite += 0.15
        suivant = 4 if i == 0 else i * 1.5 if rattrapage else i * facilite * 1.3
    else:
        suivant = 1 if i == 0 else i if rattrapage else i * facilite
    return max(i if rattrapage and note == "good" else i + 1, round(suivant)), facilite, repetitions + 1, None


def noter(etat, note, maintenant=None):
    maintenant = maintenant or datetime.utcnow()
    etat.interval_days, etat.ease_factor, etat.repetitions, minutes = calculer(
        etat.interval_days, etat.ease_factor, etat.repetitions, note)
    etat.last_reviewed_at = maintenant
    etat.next_review_date = (maintenant + timedelta(minutes=minutes) if minutes else dans_n_jours(maintenant, etat.interval_days))


def apercu(etat):
    """Ce que chaque bouton annonce : « 10 min », « 3 j »…"""
    textes = {}
    for note in NOTES:
        jours, _, _, minutes = calculer(*((etat.interval_days, etat.ease_factor, etat.repetitions) if etat else (0, 2.5, 0)), note)
        textes[note] = f"{minutes}\u00a0min" if minutes else duree(jours)
    return textes


def noter_exercice(suivi, justes, total, maintenant=None):
    """Même idée, plus espacée : 3 jours, 8, 19, 48… Un raté ramène plus tôt, sans repartir de zéro."""
    maintenant, i = maintenant or datetime.utcnow(), suivi.interval_days or 0
    if total and justes == total:
        suivi.interval_days = 3 if i == 0 else max(i + 2, round(i * suivi.ease_factor))
        suivi.repetitions = (suivi.repetitions or 0) + 1
    elif justes:
        suivi.interval_days, suivi.ease_factor = max(2, round(i * 0.4)), max(1.3, suivi.ease_factor - 0.1)
    else:
        suivi.interval_days, suivi.ease_factor = max(2, round(i * 0.2)), max(1.3, suivi.ease_factor - 0.2)
    suivi.justes, suivi.total, suivi.last_reviewed_at = justes, total, maintenant
    suivi.next_review_date = dans_n_jours(maintenant, suivi.interval_days)


def duree(jours):
    return f"{jours}\u00a0j" if jours < 30 else f"{round(jours / 30)}\u00a0mois"


def quand(date, maintenant=None):
    """« dans 10 min », « demain », « dans 5 jours » ; None s'il n'y a pas de date."""
    if date is None:
        return None
    maintenant = maintenant or datetime.utcnow()
    jours = (jour_local(date) - jour_local(maintenant)).days
    if jours <= 0:
        minutes = max(1, round((date - maintenant).total_seconds() / 60))
        return "maintenant" if date <= maintenant else f"dans {minutes}\u00a0min" if minutes < 60 else f"dans {minutes // 60}\u00a0h"
    if jours == 1:
        return "demain"
    return f"dans {jours}\u00a0jours" if jours < 60 else f"dans {round(jours / 30)}\u00a0mois"
