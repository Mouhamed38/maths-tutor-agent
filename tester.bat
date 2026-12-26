@echo off
setlocal
title Tuteur maths - test en local
chcp 65001 >nul
set "LANCEUR=%~f0"
set "PYTHONIOENCODING=utf-8"

rem --- 1. Trouver le dossier du projet -------------------------------------
cd /d "%~dp0"
if exist "src\app.py" goto projet_ok
echo.
echo  Ce fichier n'est pas au bon endroit.
echo  Mets-le dans ton dossier maths-tutor-agent, a cote de requirements.txt, puis relance-le.
goto echec

:projet_ok
echo.
echo  Projet : %CD%

rem --- 2. Recuperer la derniere version de la branche a-tester -------------
echo.
echo  [1/5] Recuperation de la branche a-tester...
where git >nul 2>nul
if errorlevel 1 goto sans_git
git fetch origin
if errorlevel 1 echo  GitHub ne repond pas : je continue avec ce qui est deja sur le PC.
git rev-parse --verify --quiet origin/a-tester >nul
if errorlevel 1 goto sans_branche
git checkout a-tester
if errorlevel 1 goto git_bloque
git merge --ff-only origin/a-tester
if errorlevel 1 goto git_bloque
goto python
:sans_git
echo  Git est introuvable : je teste les fichiers tels qu'ils sont.
goto python
:sans_branche
echo  La branche a-tester n'existe pas ici : je teste les fichiers tels qu'ils sont.
goto python
:git_bloque
echo.
echo  Git refuse de passer sur la derniere version de a-tester, sans doute a cause
echo  de modifications non enregistrees. Rien n'a ete efface.
echo  Enregistre-les (commit) dans VS Code, puis relance ce fichier.
goto echec

rem --- 3. Python et les bibliotheques --------------------------------------
:python
echo.
echo  [2/5] Python et bibliotheques (quelques minutes la premiere fois)...
set "PY=%CD%\venv\Scripts\python.exe"
if exist "%PY%" goto venv_ok
set "PY=%CD%\.venv\Scripts\python.exe"
if exist "%PY%" goto venv_ok
set "PY=%CD%\venv\Scripts\python.exe"
py -3.14 -m venv venv 2>nul
if exist "%PY%" goto venv_ok
py -3 -m venv venv 2>nul
if exist "%PY%" goto venv_ok
python -m venv venv
if exist "%PY%" goto venv_ok
echo  Python est introuvable. Installe Python 3.14 depuis python.org, puis relance.
goto echec
:venv_ok
"%PY%" -m pip install --quiet --disable-pip-version-check -r requirements.txt
if errorlevel 1 goto pip_rate

rem --- 4. La suite est en Python, a la fin de ce fichier --------------------
"%PY%" -c "import os; s=open(os.environ['LANCEUR'],encoding='utf-8').read(); exec(compile(s.split('#==PY'+'THON==')[1],'lanceur','exec'))"
if errorlevel 1 goto echec
goto fin
:pip_rate
echo  L'installation des bibliotheques a echoue (detail ci-dessus).
:echec
echo.
echo  Arret. Copie le texte de cette fenetre a Claude si tu ne vois pas d'ou ca vient.
:fin
echo.
pause
exit /b

#==PYTHON==
import os, socket, subprocess, sys, tempfile, threading, time, urllib.request, webbrowser
import shutil
from dotenv import dotenv_values

# --- Environnement isolé : seules ces clés du .env sont reprises. Ni DATABASE_URL (Neon)
# ni R2_* (photos en ligne) n'arrivent jusqu'à l'app.
env = {k: v for k, v in os.environ.items()
       if k not in ("DATABASE_URL", "RENDER") and not k.startswith("R2_")}
fichier_env = dotenv_values(".env")
for cle in ("MISTRAL_API_KEY", "TEACHER_PASSWORD", "SECRET_KEY"):
    if fichier_env.get(cle) and not env.get(cle):
        env[cle] = fichier_env[cle]
env["PYTHON_DOTENV_DISABLED"] = "1"   # l'app ne relit pas le .env
env["FLASK_SKIP_DOTENV"] = "1"
env["DATABASE_URL"] = "sqlite:///tutor.db"   # base locale : instance/tutor.db
sans_mistral = not env.get("MISTRAL_API_KEY")
if sans_mistral:
    env["MISTRAL_API_KEY"] = "absente"
mdp_provisoire = not env.get("TEACHER_PASSWORD")
if mdp_provisoire:
    env["TEACHER_PASSWORD"] = "prof"

print("\n [3/5] Exercices MathALÉA et fiches de cours (environ 25 Mo la première fois)...", flush=True)
if subprocess.call([sys.executable, "-m", "src.mathalea"], env=env):
    print(" La mise à jour des exercices a échoué. Je continue sans.")

# --- Vérification : un parcours complet, sur une copie jetable de la base
VERIF = r'''
import base64, io, os, sys
from src.app import app, db
from src.models import Exercise, ExerciseSubmission, Card, MathaleaExercise, FicheCours
from src import mathalea
app.config["UPLOAD_FOLDER"] = os.environ["VERIF_DOSSIER"]
assert app.config["SQLALCHEMY_DATABASE_URI"].startswith("sqlite"), "base non locale"
PNG = base64.b64decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==")
eleve, prof, rates = app.test_client(), app.test_client(), 0
def dernier(modele):
    with app.app_context():
        return db.session.query(db.func.max(modele.id)).scalar()
def page(client, url, attendu=None):
    r = client.get(url)
    assert r.status_code == 200, f"{url} répond {r.status_code}"
    assert attendu is None or attendu in r.get_data(as_text=True), f"{url} : contenu attendu absent"
def envoi(client, url, **donnees):
    r = client.post(url, data=donnees)
    assert r.status_code == 302, f"{url} répond {r.status_code}"
def connexion():
    page(eleve, "/"); envoi(eleve, "/login", full_name="Verification auto"); page(eleve, "/dashboard")
def cartes():
    envoi(eleve, "/cards/new", question="2+2 ?", answer="4", chapter="Verif")
    for u in ("/cards", "/review", "/chapters", "/chapters/Verif/review"): page(eleve, u)
    envoi(eleve, f"/cards/{dernier(Card)}/review", quality="good")
def copie():
    envoi(eleve, "/exercises/new", statement="Calculer 3/5 - 1/7", chapter="Verif")
    page(eleve, "/exercises")
    envoi(eleve, f"/exercises/{dernier(Exercise)}/submit", photo=(io.BytesIO(PNG), "copie.png", "image/png"))
def espace_prof():
    envoi(prof, "/teacher/login", password=os.environ["TEACHER_PASSWORD"])
    page(prof, "/teacher", "Verification auto"); page(prof, "/teacher/submissions")
def annotation():
    n = dernier(ExerciseSubmission)
    page(prof, f"/teacher/submissions/{n}")
    envoi(prof, f"/teacher/submissions/{n}", action="reussi", grade="20",
          annotation_data="data:image/png;base64," + base64.b64encode(PNG).decode())
    page(eleve, "/exercises", f"annot_{n}_")
def automatismes():
    with app.app_context():
        e = MathaleaExercise.query.filter_by(niveau="2e", actif=True, interactif=True).first()
        ref = e and e.ref
    moteur = mathalea.moteur_actif()
    assert ref and moteur, "exercices non téléchargés"
    page(prof, "/teacher/automatismes", ref); page(prof, f"/teacher/automatismes/{ref}")
    assert prof.get(f"/mathalea/{moteur['dossier']}/moteur.js").status_code == 200, "moteur.js absent"
def fiches():
    with app.app_context():
        slugs = [f.slug for f in FicheCours.query.all()]
    assert slugs, "fiches non téléchargées"
    page(eleve, "/fiches")
    for s in slugs: page(eleve, f"/fiches/{s}")
for nom, test in (("Connexion élève", connexion), ("Cartes à réviser", cartes),
                  ("Envoi d'une copie", copie), ("Espace prof", espace_prof),
                  ("Copie annotée, vue par l'élève", annotation),
                  ("Automatismes MathALÉA", automatismes), ("Fiches de cours", fiches)):
    try:
        test(); print("   OK      ", nom)
    except Exception as e:
        rates += 1; print("   ERREUR  ", nom, ":", e)
with app.app_context():
    db.engine.dispose()
sys.exit(1 if rates else 0)
'''
print("\n [4/5] Vérification automatique (sur une copie de ta base)...", flush=True)
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
    copie = os.path.join(tmp, "verif.db")
    if os.path.isfile("instance/tutor.db"):
        shutil.copy("instance/tutor.db", copie)
    script = os.path.join(tmp, "verif.py")
    with open(script, "w", encoding="utf-8") as f:
        f.write(VERIF)
    verif_env = {**env, "DATABASE_URL": "sqlite:///" + copie.replace("\\", "/"),
                 "VERIF_DOSSIER": tmp, "PYTHONPATH": os.getcwd(), "PYTHONWARNINGS": "ignore"}
    if subprocess.call([sys.executable, script], env=verif_env):
        print(" Il y a au moins une erreur ci-dessus. Je lance l'app quand même.")
    else:
        print(" Tout est bon.")

print("\n [5/5] Lancement de l'app")
try:
    telephone = input(" Tester aussi sur ton téléphone, en Wi-Fi ? (o = oui, Entrée = non) ").strip().lower().startswith("o")
except EOFError:
    telephone = False

def libre(port):
    with socket.socket() as s:
        return s.connect_ex(("127.0.0.1", port)) != 0
port = next(p for p in range(5000, 5050) if libre(p))
url = f"http://127.0.0.1:{port}"
print("\n ------------------------------------------------------------")
print(f"  Élève : {url}")
print(f"  Prof  : {url}/teacher")
if telephone:
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
            s.connect(("192.0.2.1", 9))   # n'envoie rien : donne l'adresse du PC sur le réseau
            print(f"  Téléphone (même Wi-Fi) : http://{s.getsockname()[0]}:{port}")
            print("  Si Windows demande l'autorisation, accepte pour les réseaux privés.")
    except OSError:
        print("  Adresse Wi-Fi introuvable : cherche-la avec ipconfig.")
print("  Mot de passe prof : " + ("prof (provisoire, aucun dans ton .env)" if mdp_provisoire else "celui de ton .env"))
if sans_mistral:
    print("  Pas de MISTRAL_API_KEY dans le .env : rapports et corrections rédigées par l'IA en erreur.")
print("  Base locale : instance/tutor.db. La vraie base Neon n'est pas utilisée.")
print("  Pour arrêter : ferme cette fenêtre.")
print(" ------------------------------------------------------------\n", flush=True)

serveur = subprocess.Popen([sys.executable, "-m", "flask", "--app", "src.app", "run",
                            "--host", "0.0.0.0" if telephone else "127.0.0.1", "--port", str(port)], env=env)
def ouvrir():
    for _ in range(120):
        if serveur.poll() is not None:
            return
        try:
            urllib.request.urlopen(url, timeout=2).close()
        except OSError:
            time.sleep(0.5)
        else:
            webbrowser.open(url)
            return
threading.Thread(target=ouvrir, daemon=True).start()
try:
    sys.exit(serveur.wait())
except KeyboardInterrupt:
    serveur.terminate()
    sys.exit(0)
