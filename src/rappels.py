"""Rappel du soir : une notification sur le téléphone quand il reste du travail.

Notifications Web Push standard : contenu chiffré selon la RFC 8291, serveur identifié selon la
RFC 8292 (VAPID). La paire de clés est créée une fois et gardée en base.

L'envoi est lancé chaque soir par `python -m src.rappels`, ou par un appel POST à /rappels/envoyer
avec l'en-tête X-Cle égal à la variable d'environnement RAPPELS_CLE.
"""
import base64
import hmac
import json
import os
import re
import time
from datetime import datetime
from urllib.parse import urlsplit
from zoneinfo import ZoneInfo

import httpx
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec
from cryptography.hazmat.primitives.asymmetric.utils import decode_dss_signature
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.hkdf import HKDF
from flask import Blueprint, abort, jsonify, request, session, url_for
from sqlalchemy.exc import IntegrityError

from src.cartes import a_revoir, cartes_et_etats, exercices_a_revoir
from src.models import AbonnementRappel, JourActif, Reglage, db

bp = Blueprint("rappels", __name__)

HEURES = (17, 18, 19, 20, 21)
# Services de notification des navigateurs : on n'envoie jamais ailleurs, l'adresse vient du navigateur de l'élève
SERVICES = re.compile(r"(fcm\.googleapis\.com|[\w.-]+\.push\.services\.mozilla\.com|[\w.-]+\.push\.apple\.com|[\w.-]+\.notify\.windows\.com)")


def b64(octets):
    return base64.urlsafe_b64encode(octets).rstrip(b"=").decode()


def debase64(texte):
    return base64.urlsafe_b64decode(texte + "=" * (-len(texte) % 4))


def point(cle_publique):
    return cle_publique.public_bytes(serialization.Encoding.X962, serialization.PublicFormat.UncompressedPoint)


def cle_serveur():
    reglage = db.session.get(Reglage, "vapid")
    if reglage is None:
        pem = ec.generate_private_key(ec.SECP256R1()).private_bytes(
            serialization.Encoding.PEM, serialization.PrivateFormat.PKCS8, serialization.NoEncryption()).decode()
        db.session.add(Reglage(cle="vapid", valeur=pem))
        try:
            db.session.commit()
        except IntegrityError:  # un autre processus vient de la créer
            db.session.rollback()
        reglage = db.session.get(Reglage, "vapid")
    return serialization.load_pem_private_key(reglage.valeur.encode(), None)


def _hkdf(sel, secret, info, longueur):
    return HKDF(algorithm=hashes.SHA256(), length=longueur, salt=sel, info=info).derive(secret)


def chiffrer(message, p256dh, auth, cle_ephemere=None, sel=None):
    """Corps « aes128gcm » de la RFC 8291. Les deux derniers paramètres ne servent qu'aux tests."""
    cle_ephemere = cle_ephemere or ec.generate_private_key(ec.SECP256R1())
    sel = sel or os.urandom(16)
    recepteur, emetteur = debase64(p256dh), point(cle_ephemere.public_key())
    partage = cle_ephemere.exchange(ec.ECDH(), ec.EllipticCurvePublicKey.from_encoded_point(ec.SECP256R1(), recepteur))
    ikm = _hkdf(debase64(auth), partage, b"WebPush: info\0" + recepteur + emetteur, 32)
    cle = _hkdf(sel, ikm, b"Content-Encoding: aes128gcm\0", 16)
    nonce = _hkdf(sel, ikm, b"Content-Encoding: nonce\0", 12)
    chiffre = AESGCM(cle).encrypt(nonce, message + b"\x02", None)
    return sel + (4096).to_bytes(4, "big") + bytes([len(emetteur)]) + emetteur + chiffre


def entete_vapid(endpoint, cle, contact):
    u = urlsplit(endpoint)
    corps = ".".join(b64(json.dumps(d, separators=(",", ":")).encode()) for d in (
        {"typ": "JWT", "alg": "ES256"},
        {"aud": f"{u.scheme}://{u.netloc}", "exp": int(time.time()) + 12 * 3600, "sub": contact}))
    r, s = decode_dss_signature(cle.sign(corps.encode(), ec.ECDSA(hashes.SHA256())))
    return f"vapid t={corps}.{b64(r.to_bytes(32, 'big') + s.to_bytes(32, 'big'))}, k={b64(point(cle.public_key()))}"


def envoyer(abonnement, titre, texte, lien, contact):
    """True si le service de notification a accepté. Un abonnement expiré est effacé."""
    corps = chiffrer(json.dumps({"titre": titre, "texte": texte, "lien": lien}).encode(), abonnement.p256dh, abonnement.auth)
    try:
        r = httpx.post(abonnement.endpoint, content=corps, timeout=10, headers={
            "Content-Encoding": "aes128gcm", "Content-Type": "application/octet-stream", "TTL": "14400", "Urgency": "normal",
            "Authorization": entete_vapid(abonnement.endpoint, cle_serveur(), contact)})
    except httpx.HTTPError:
        return False
    if r.status_code in (404, 410):
        db.session.delete(abonnement)
        db.session.commit()
    return r.is_success


def message_du_soir(student_id, jour):
    """Ce qu'on dit à l'élève ce soir, ou None s'il n'y a rien à lui rappeler."""
    n = len(a_revoir(cartes_et_etats(student_id)))
    e = len(exercices_a_revoir(student_id))
    if n or e:
        quoi = [f"{n} carte{'s' if n > 1 else ''}"] * bool(n) + [f"{e} exercice{'s' if e > 1 else ''}"] * bool(e)
        return f"{' et '.join(quoi)} à réviser. Quelques minutes suffisent."
    if db.session.get(JourActif, (student_id, jour)) is None:
        return "Rien de fait aujourd'hui : une petite leçon ?"
    return None


def envoyer_les_rappels(base, maintenant=None):
    """Une fois par soir et par appareil, à partir de l'heure choisie."""
    maintenant = maintenant or datetime.now(ZoneInfo("Europe/Paris"))
    jour, envoyes = maintenant.date(), 0
    if maintenant.hour >= 23:
        return 0
    for a in AbonnementRappel.query.filter(AbonnementRappel.heure <= maintenant.hour).all():
        if a.dernier_envoi == jour:
            continue
        texte = message_du_soir(a.student_id, jour)
        if texte and envoyer(a, "Maths Tutor", texte, "/dashboard", base):
            a.dernier_envoi = jour
            db.session.commit()
            envoyes += 1
    return envoyes


def contact(racine):
    """L'identité du serveur, demandée par la norme : l'adresse du site (https obligatoire)."""
    return racine if racine.startswith("https://") else "https://localhost"


@bp.route("/rappels/cle")
def cle_publique():
    if not session.get("student_id"):
        abort(403)
    return jsonify(cle=b64(point(cle_serveur().public_key())))


@bp.route("/rappels", methods=["POST"])
def activer():
    sid = session.get("student_id")
    if not sid:
        abort(403)
    d = request.get_json(silent=True)
    if not isinstance(d, dict):
        abort(400)
    endpoint, heure = d.get("endpoint"), d.get("heure")
    if not isinstance(endpoint, str) or len(endpoint) > 1000 or heure not in HEURES:
        abort(400)
    u = urlsplit(endpoint)
    if u.scheme != "https" or not SERVICES.fullmatch(u.netloc):
        abort(400, "Service de notification inconnu.")
    try:
        cles = [debase64(d[k]) for k in ("p256dh", "auth")]
        ec.EllipticCurvePublicKey.from_encoded_point(ec.SECP256R1(), cles[0])
        if len(cles[1]) != 16:
            raise ValueError
    except (KeyError, TypeError, ValueError):
        abort(400)
    a = AbonnementRappel.query.filter_by(endpoint=endpoint).first()
    if a is None:
        a = AbonnementRappel(endpoint=endpoint)
        db.session.add(a)
    a.student_id, a.p256dh, a.auth, a.heure = sid, d["p256dh"], d["auth"], heure
    db.session.commit()
    recu = envoyer(a, "Rappel activé", f"Je te préviendrai vers {heure} h quand il reste des cartes à réviser.",
                   url_for("dashboard"), contact(request.url_root))
    return jsonify(ok=True, essai=recu)


@bp.route("/rappels/arreter", methods=["POST"])
def arreter():
    sid = session.get("student_id")
    if not sid:
        abort(403)
    d = request.get_json(silent=True) or {}
    AbonnementRappel.query.filter_by(student_id=sid, endpoint=str(d.get("endpoint", ""))).delete()
    db.session.commit()
    return jsonify(ok=True)


@bp.route("/rappels/envoyer", methods=["POST"])
def envoyer_maintenant():
    cle = os.environ.get("RAPPELS_CLE")
    if not cle or not hmac.compare_digest(request.headers.get("X-Cle", "").encode(), cle.encode()):
        abort(404)
    return jsonify(envoyes=envoyer_les_rappels(contact(request.url_root)))


if __name__ == "__main__":
    from src.app import app
    with app.app_context():
        print(envoyer_les_rappels(contact(os.environ.get("RENDER_EXTERNAL_URL", ""))), "rappel(s) envoyé(s)")
