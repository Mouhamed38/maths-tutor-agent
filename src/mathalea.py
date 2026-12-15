"""Synchronisation avec MathALÉA, le générateur d'exercices libre de Coopmaths.

`python -m src.mathalea` fait tout, sans intervention :

1. il lit l'annonce de la dernière version du « moteur embarquable » de
   MathALÉA (https://mathalea.fr/releases/mise-a-jour.json) ;
2. si elle est nouvelle, il télécharge l'archive, vérifie sa taille et son
   empreinte SHA-256, puis l'extrait dans src/static/mathalea/<version>/ ;
3. il relit le catalogue des exercices contenu dans le moteur et le range
   dans la table mathalea_exercise (ajouts, mises à jour, retraits).

Le moteur s'exécute ensuite dans le navigateur de l'élève : il génère les
énoncés (nouvelles valeurs à chaque graine), affiche les champs de réponse
et corrige.

MathALÉA est un logiciel libre (GNU AGPLv3) de l'association Coopmaths :
https://forge.apps.education.fr/coopmaths/mathalea
"""
import gzip
import hashlib
import io
import json
import os
import re
import shutil
import sys
import tarfile
import urllib.request
from datetime import datetime, timezone

URL_PUBLICATIONS = "https://mathalea.fr/releases/"
FORMAT_ATTENDU = "moteur-mathalea/1"
API_ATTENDUE = 1  # version de l'API du moteur que notre code sait utiliser
DOSSIER_STATIQUE = os.path.join(os.path.dirname(__file__), "static", "mathalea")
FICHIER_ACTIF = os.path.join(DOSSIER_STATIQUE, "actif.json")
DEPOT_SOURCES = "https://forge.apps.education.fr/coopmaths/mathalea"
USER_AGENT = "maths-tutor-agent (synchronisation MathALEA)"


# ---------------------------------------------------------------------------
# 1. Le moteur : annonce, téléchargement, vérification, installation
# ---------------------------------------------------------------------------

def telecharger(url, timeout=120):
    requete = urllib.request.Request(
        url, headers={"User-Agent": USER_AGENT, "Cache-Control": "no-cache"}
    )
    with urllib.request.urlopen(requete, timeout=timeout) as reponse:
        return reponse.read()


def lire_annonce():
    """Dernière publication du moteur, après les contrôles de format."""
    annonce = json.loads(telecharger(URL_PUBLICATIONS + "mise-a-jour.json"))
    if annonce.get("format") != FORMAT_ATTENDU:
        raise ValueError(f"format d'annonce inconnu : {annonce.get('format')}")
    archive = str(annonce.get("archive", ""))
    if not archive or "/" in archive or ".." in archive:
        raise ValueError(f"nom d'archive invalide : {archive!r}")
    return annonce


def moteur_actif():
    """Version installée ({version, dossier, publieLe, commit}) ou None."""
    try:
        with open(FICHIER_ACTIF, encoding="utf-8") as f:
            actif = json.load(f)
    except (OSError, ValueError):
        return None
    if not os.path.isfile(os.path.join(DOSSIER_STATIQUE, actif.get("dossier", ""), "moteur.js")):
        return None
    return actif


def nom_dossier(version):
    """« 2026-11-28+85f7781fb0 » -> « 2026-11-28_85f7781fb0 » (sans caractère spécial)."""
    return re.sub(r"[^A-Za-z0-9.-]", "_", version)


def commit_de(version):
    """Le commit de MathALÉA dont vient le moteur (après le « + » de la version)."""
    return version.split("+", 1)[1] if "+" in version else ""


def _extraire(octets, destination):
    racine = os.path.realpath(destination)
    with tarfile.open(fileobj=io.BytesIO(octets), mode="r:gz") as archive:
        membres = []
        for m in archive.getmembers():
            if os.path.basename(m.name).startswith("._"):  # métadonnées de macOS, inutiles
                continue
            if not (m.isfile() or m.isdir()):  # ni lien ni fichier spécial
                continue
            cible = os.path.realpath(os.path.join(racine, m.name))
            if os.path.commonpath([racine, cible]) != racine:
                raise ValueError(f"chemin suspect dans l'archive : {m.name}")
            membres.append(m)
        try:
            archive.extractall(destination, members=membres, filter="data")
        except TypeError:  # Python trop ancien pour filter= ; les contrôles ci-dessus suffisent
            archive.extractall(destination, members=membres)


EXTENSIONS_TEXTE = (".js", ".css", ".json", ".svg", ".html", ".txt", ".map")


def _precompresser(dossier):
    """Écrit une copie .gz des fichiers texte : le plus gros fichier du moteur
    passe de 13 Mo à 3 Mo, ce qui compte sur un téléphone."""
    for racine, _, fichiers in os.walk(dossier):
        for nom in fichiers:
            if not nom.endswith(EXTENSIONS_TEXTE):
                continue
            chemin = os.path.join(racine, nom)
            if os.path.getsize(chemin) < 1024:
                continue
            with open(chemin, "rb") as source, gzip.open(chemin + ".gz", "wb", compresslevel=6) as cible:
                shutil.copyfileobj(source, cible)


def installer(annonce):
    octets = telecharger(URL_PUBLICATIONS + annonce["archive"], timeout=600)
    empreinte = hashlib.sha256(octets).hexdigest()
    if len(octets) != annonce["taille"] or empreinte != annonce["sha256"]:
        raise ValueError("archive incomplète ou altérée (taille ou SHA-256 différents)")

    dossier = nom_dossier(annonce["version"])
    final = os.path.join(DOSSIER_STATIQUE, dossier)
    temporaire = final + ".tmp"
    shutil.rmtree(temporaire, ignore_errors=True)
    os.makedirs(temporaire)
    _extraire(octets, temporaire)

    manifeste_path = os.path.join(temporaire, "manifest.json")
    with open(manifeste_path, encoding="utf-8") as f:
        manifeste = json.load(f)
    if manifeste.get("api") != API_ATTENDUE or not os.path.isfile(os.path.join(temporaire, "moteur.js")):
        shutil.rmtree(temporaire, ignore_errors=True)
        raise ValueError("le contenu de l'archive ne correspond pas à l'annonce")

    _precompresser(temporaire)
    shutil.rmtree(final, ignore_errors=True)
    os.replace(temporaire, final)

    actif = {
        "version": annonce["version"],
        "dossier": dossier,
        "publieLe": annonce.get("publieLe", ""),
        "commit": commit_de(annonce["version"]),
    }
    with open(FICHIER_ACTIF, "w", encoding="utf-8") as f:
        json.dump(actif, f, ensure_ascii=False, indent=2)

    # On ne garde que la version active (une version fait environ 70 Mo)
    for nom in os.listdir(DOSSIER_STATIQUE):
        chemin = os.path.join(DOSSIER_STATIQUE, nom)
        if os.path.isdir(chemin) and nom != dossier:
            shutil.rmtree(chemin, ignore_errors=True)
    return actif


def mettre_a_jour_moteur():
    """Installe la dernière version si besoin. Renvoie (moteur actif, message)."""
    os.makedirs(DOSSIER_STATIQUE, exist_ok=True)
    actif = moteur_actif()
    try:
        annonce = lire_annonce()
    except Exception as erreur:  # réseau coupé, site en maintenance…
        return actif, f"annonce illisible ({erreur}) : on garde le moteur installé"

    if annonce.get("api") != API_ATTENDUE:
        return actif, (f"le moteur publié utilise l'API {annonce.get('api')}, "
                       f"notre code attend l'API {API_ATTENDUE} : on garde le moteur installé")
    if actif and actif["version"] == annonce["version"]:
        return actif, f"moteur déjà à jour ({actif['version']})"
    try:
        return installer(annonce), f"moteur installé : {annonce['version']}"
    except Exception as erreur:
        return actif, f"installation impossible ({erreur}) : on garde le moteur installé"


# ---------------------------------------------------------------------------
# 2. Le catalogue : relu dans le moteur, sans navigateur
# ---------------------------------------------------------------------------
# Dans le moteur construit, les listes d'exercices sont des modules JavaScript
# de la forme : const e = JSON.parse(`{...}`). On récupère le texte entre les
# guillemets, on le décode comme le ferait JavaScript, puis on le lit en JSON.
# lire_catalogue() reproduit listerExercices('FR') du moteur (même résultat,
# vérifié sur les 4 632 exercices de la version du 28/11/2026).

def _decoder_chaine_js(texte):
    remplacements = {"n": "\n", "r": "\r", "t": "\t", "b": "\b", "f": "\f", "v": "\v", "0": "\0"}
    sortie, i, n = [], 0, len(texte)
    while i < n:
        c = texte[i]
        if c != "\\" or i + 1 >= n:
            sortie.append(c)
            i += 1
            continue
        d = texte[i + 1]
        if d in remplacements:
            sortie.append(remplacements[d])
            i += 2
        elif d == "u" and texte[i + 2:i + 3] == "{":
            fin = texte.index("}", i)
            sortie.append(chr(int(texte[i + 3:fin], 16)))
            i = fin + 1
        elif d == "u":
            sortie.append(chr(int(texte[i + 2:i + 6], 16)))
            i += 6
        elif d == "x":
            sortie.append(chr(int(texte[i + 2:i + 4], 16)))
            i += 4
        elif d == "\n":  # continuation de ligne
            i += 2
        else:  # \\  \`  \$  \'  \"
            sortie.append(d)
            i += 2
    return "".join(sortie)


def _lire_morceau(dossier_moteur, prefixe):
    morceaux = os.path.join(dossier_moteur, "morceaux")
    nom = next(f for f in sorted(os.listdir(morceaux))
               if f.startswith(prefixe) and f.endswith(".js"))
    with open(os.path.join(morceaux, nom), encoding="utf-8") as f:
        texte = f.read()
    trouve = re.search(r"JSON\.parse\((['`])(.*)\1\)", texte, re.S)
    if not trouve:
        raise ValueError(f"liste illisible dans {nom}")
    return json.loads(_decoder_chaine_js(trouve.group(2)))


def lire_catalogue(dossier_moteur):
    referentiel = _lire_morceau(dossier_moteur, "referentiel2022FR-")
    themes = _lire_morceau(dossier_moteur, "codeToThemeList-")
    chapitres = _lire_morceau(dossier_moteur, "levelsThemesList-")

    def libelle(code):
        titre = (chapitres.get(code) or {}).get("titre")
        if titre:
            return titre
        theme = themes.get(code)
        if isinstance(theme, str):
            return theme
        if isinstance(theme, dict):
            return theme.get("fr-FR") or theme.get("fr-CH") or code
        return code

    exercices = []

    def parcourir(noeud, chemin):
        if not isinstance(noeud, dict):
            return
        if isinstance(noeud.get("uuid"), str) and isinstance(noeud.get("id"), str):
            fonctions = noeud.get("features") or {}
            # Niveau > chapitre > objectif du programme > (capacité) > exercice
            objectif = chemin[2] if len(chemin) >= 4 and chemin[2].startswith(chemin[1]) else ""
            capacite = chemin[-2] if len(chemin) >= 3 else (chemin[1] if len(chemin) > 1 else "")
            exercices.append({
                "uuid": noeud["uuid"],
                "ref": noeud["id"],
                "titre": str(noeud.get("titre") or ""),
                "niveau": chemin[0] if chemin else "",
                "theme": libelle(chemin[1]) if len(chemin) > 1 else "",
                "objectif_code": objectif,
                "objectif": libelle(objectif) if objectif else "",
                "capacite_code": capacite,
                "capacite": libelle(capacite) if capacite else "",
                "interactif": (fonctions.get("interactif") or {}).get("isActive") is True,
            })
            return
        for cle, valeur in noeud.items():
            parcourir(valeur, chemin + [cle])

    parcourir(referentiel, [])
    return exercices


def synchroniser_catalogue(exercices, version):
    """Range le catalogue dans la base. Renvoie (ajoutés, modifiés, retirés)."""
    from src.models import db, MathaleaExercise

    existants = {e.ref: e for e in MathaleaExercise.query.all()}
    vus, ajoutes, modifies = set(), 0, 0
    maintenant = datetime.now(timezone.utc).replace(tzinfo=None)  # UTC, comme le reste de la base
    champs = ("uuid", "titre", "niveau", "theme", "objectif_code", "objectif",
              "capacite_code", "capacite", "interactif")
    for donnees in exercices:
        vus.add(donnees["ref"])
        ligne = existants.get(donnees["ref"])
        if ligne is None:
            db.session.add(MathaleaExercise(ref=donnees["ref"], actif=True, version_moteur=version,
                                            vu_le=maintenant, **{c: donnees[c] for c in champs}))
            ajoutes += 1
            continue
        if not ligne.actif or any(getattr(ligne, c) != donnees[c] for c in champs):
            modifies += 1
        for c in champs:
            setattr(ligne, c, donnees[c])
        ligne.actif, ligne.version_moteur, ligne.vu_le = True, version, maintenant

    retires = 0
    for ref, ligne in existants.items():
        if ref not in vus and ligne.actif:
            ligne.actif = False  # gardé pour l'historique des élèves, mais plus proposé
            retires += 1
    db.session.commit()
    return ajoutes, modifies, retires


def main():
    actif, message = mettre_a_jour_moteur()
    print("[MathALÉA]", message)
    if actif is None:
        print("[MathALÉA] aucun moteur disponible : catalogue non synchronisé")
        return 0  # ne bloque pas le déploiement : l'app fonctionne sans les automatismes

    exercices = lire_catalogue(os.path.join(DOSSIER_STATIQUE, actif["dossier"]))
    from src.app import app
    with app.app_context():
        ajoutes, modifies, retires = synchroniser_catalogue(exercices, actif["version"])
    interactifs = sum(e["interactif"] for e in exercices)
    print(f"[MathALÉA] catalogue : {len(exercices)} exercices ({interactifs} interactifs) ; "
          f"{ajoutes} ajoutés, {modifies} modifiés, {retires} retirés")

    # Fiches de cours des cahiers d'automatismes (Coopmaths), rattachées aux capacités ci-dessus
    from src import fiches
    try:
        lues = fiches.lire_fiches()
        with app.app_context():
            ajoutees, modifiees = fiches.synchroniser_fiches(lues)
        print(f"[Fiches] {len(lues)} fiches de cours ; {ajoutees} ajoutées, {modifiees} modifiées")
    except Exception as erreur:  # forge indisponible… : on garde les fiches déjà en base
        print(f"[Fiches] mise à jour impossible ({erreur}) : on garde les fiches déjà en base")
    return 0


if __name__ == "__main__":
    sys.exit(main())
