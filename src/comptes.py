"""Code personnel des élèves : quatre chiffres, demandés quand on se connecte sur un nouvel appareil."""
import hashlib
import hmac
import secrets
from datetime import datetime, timedelta

from src.models import db

ESSAIS_MAX = 5
BLOCAGE = timedelta(minutes=15)


def nouveau_code(eleve):
    eleve.code = f"{secrets.randbelow(10000):04d}"
    eleve.code_note = False
    eleve.code_essais = 0
    eleve.code_bloque = None


def empreinte(eleve, cle):
    """Gardée dans la session : si le professeur change le code, les appareils déjà connectés sont déconnectés."""
    return hmac.new(cle.encode(), f"{eleve.id}:{eleve.code}".encode(), hashlib.sha256).hexdigest()[:16]


def verifier(eleve, saisi):
    """None si le code est bon, sinon le message à afficher."""
    maintenant = datetime.utcnow()
    if eleve.code_bloque and eleve.code_bloque > maintenant:
        minutes = int((eleve.code_bloque - maintenant).total_seconds() // 60) + 1
        return f"Trop d'essais. Réessaie dans {minutes} min, ou demande ton code à ton prof."
    if hmac.compare_digest((saisi or "").strip().encode(), eleve.code.encode()):
        eleve.code_essais, eleve.code_bloque = 0, None
        db.session.commit()
        return None
    eleve.code_essais = (eleve.code_essais or 0) + 1
    if eleve.code_essais >= ESSAIS_MAX:
        eleve.code_essais, eleve.code_bloque = 0, maintenant + BLOCAGE
    db.session.commit()
    return "Ce n'est pas le bon code. Ton prof peut te le redonner."
