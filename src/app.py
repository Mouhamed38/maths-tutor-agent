import base64
import binascii
import hmac
import mimetypes
import os
import re
import time
from datetime import date, datetime, timedelta
from functools import wraps

import httpx
from dotenv import load_dotenv

load_dotenv()

from src.storage import save_photo, save_bytes, photo_url
from flask import Flask, abort, flash, g, render_template, request, redirect, send_from_directory, url_for, session
from sqlalchemy import func, inspect, text
from werkzeug.utils import secure_filename
from langchain_mistralai import ChatMistralAI
from langchain_core.messages import SystemMessage, HumanMessage

from src.models import db, Student, Card, StudentCardState, ReviewLog, Exercise, ExerciseSubmission, MathaleaExercise, FicheCours, LeconProgres
from src import mathalea
from src import comptes, rappels, revisions
from src.cartes import (MODELES, a_revoir, cartes_et_etats, en_texte, exercices_a_revoir, exercices_suivis, lecon_du_chapitre, prochaine_revision,
                        supprimer)
from src.graph import report_app
from src.lecons import (NIVEAUX, bilan_eleve, bp as lecons_bp, enregistrer, entrainements_du_niveau, lecon_a_continuer,
                        lecons_du_niveau, serie_de_jours, titre_de_lecon, total_points)
from src import seance

app = Flask(__name__)

# Render définit RENDER=true sur tous ses services : on s'en sert pour détecter la production.
IS_PRODUCTION = bool(os.environ.get("RENDER"))

database_url = os.environ.get("DATABASE_URL", "sqlite:///tutor.db")
if database_url.startswith("postgres://"):
    database_url = database_url.replace("postgres://", "postgresql://", 1)

secret_key = os.environ.get("SECRET_KEY")
if not secret_key:
    if IS_PRODUCTION:
        # Mieux vaut planter au démarrage que tourner avec une clé connue de tous.
        raise RuntimeError("SECRET_KEY manquante : définis-la dans les variables d'environnement.")
    secret_key = "dev-only-change-me"

app.config["SQLALCHEMY_DATABASE_URI"] = database_url
app.config["SECRET_KEY"] = secret_key
app.config["SESSION_COOKIE_HTTPONLY"] = True
app.config["SESSION_COOKIE_SAMESITE"] = "Lax"
app.config["SESSION_COOKIE_SECURE"] = IS_PRODUCTION
app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024  # 10 Mo max par requête (photos)
# Werkzeug limite chaque champ de formulaire à 500 Ko par défaut : trop peu pour le calque d'annotations.
app.config["MAX_FORM_MEMORY_SIZE"] = 8 * 1024 * 1024

TEACHER_PASSWORD = os.environ.get("TEACHER_PASSWORD")

db.init_app(app)
app.register_blueprint(lecons_bp)
app.register_blueprint(rappels.bp)
app.register_blueprint(seance.bp)
app.config["PERMANENT_SESSION_LIFETIME"] = timedelta(days=180)  # l'élève reste connecté sur son téléphone
app.config["UPLOAD_FOLDER"] = os.path.join(app.root_path, "static", "uploads")
os.makedirs(app.config["UPLOAD_FOLDER"], exist_ok=True)

# Colonnes apparues après la première mise en ligne, table par table
COLONNES_AJOUTEES = {
    "exercise_submission": {"annotation_path": "VARCHAR(500)"},
    "student": {"niveau": "VARCHAR(16)", "code": "VARCHAR(8)", "code_note": "BOOLEAN", "code_essais": "INTEGER",
                "code_bloque": "TIMESTAMP"},
    "card": {"modele": "VARCHAR(16)", "lecon": "VARCHAR(32)", "creee_le": "TIMESTAMP",
             "image_question": "VARCHAR(255)", "image_reponse": "VARCHAR(255)"},
    "exercise": {"image": "VARCHAR(255)", "slug": "VARCHAR(32)", "ref": "VARCHAR(64)", "graine": "VARCHAR(64)",
                 "questions": "INTEGER", "pour_le": "DATE", "donne_le": "TIMESTAMP"},
}


def ensure_columns():
    """db.create_all() ne modifie jamais une table existante : on ajoute à la main les colonnes
    manquantes (valable pour SQLite et Postgres)."""
    def presentes(table):
        return {c["name"] for c in inspect(db.engine).get_columns(table)}

    for table, colonnes in COLONNES_AJOUTEES.items():
        deja = presentes(table)
        for nom, type_sql in colonnes.items():
            if nom in deja:
                continue
            try:
                with db.engine.begin() as conn:
                    conn.execute(text(f"ALTER TABLE {table} ADD COLUMN {nom} {type_sql}"))
            except Exception:
                # un autre processus l'a peut-être ajoutée entre-temps : on revérifie avant d'abandonner
                if nom not in presentes(table):
                    raise


# Leçons réécrites ce jour-là (UTC) : une position notée avant désigne un écran qui n'existe plus.
LECONS_REECRITES = datetime(2026, 12, 30, 18, 40)


def oublier_anciennes_positions():
    """Les leçons commencées avant la réécriture repartent du début ; points et étoiles sont gardés."""
    LeconProgres.query.filter(LeconProgres.maj_le < LECONS_REECRITES, LeconProgres.etape > 0).update({"etape": 0})
    db.session.commit()


with app.app_context():
    db.create_all()
    ensure_columns()
    oublier_anciennes_positions()



correction_llm = ChatMistralAI(model="mistral-small-latest")

REFORMULATION_PROMPT = """Tu rédiges une correction d'exercice de maths, à partir de notes brutes
dictées par le professeur. Ce texte sera lu directement par l'élève.

Règles strictes :
- Tutoie l'élève ("tu"), jamais "vous".
- Écris UNIQUEMENT le texte de la correction, rien d'autre. Ne parle jamais au professeur,
  ne propose jamais d'affiner quoi que ce soit.
- Reste concis : reformule seulement ce que le professeur a dit. Pas d'intro, pas de conclusion générique.
- N'ajoute AUCUNE information mathématique que le professeur n'a pas mentionnée.
- Pas d'emoji, pas de "N'hésite pas à...", pas de formules de politesse artificielles.
- Si plusieurs erreurs distinctes sont mentionnées, une ligne par erreur. Sinon, un court paragraphe suffit."""

def structurer_correction(texte_brut):
    messages = [SystemMessage(content=REFORMULATION_PROMPT), HumanMessage(content=texte_brut)]
    try:
        return correction_llm.invoke(messages).content
    except Exception:  # service indisponible ou sans clé : la correction part telle que tu l'as écrite
        app.logger.exception("Reformulation impossible")
        return texte_brut

def compute_student_stats(student_id):
    now = datetime.utcnow()
    today = now.date()

    today_count = ReviewLog.query.filter(
        ReviewLog.student_id == student_id,
        func.date(ReviewLog.reviewed_at) == today
    ).count()

    last_review = (
        ReviewLog.query.filter_by(student_id=student_id)
        .order_by(ReviewLog.reviewed_at.desc())
        .first()
    )
    days_since_last = (now - last_review.reviewed_at).days if last_review else None

    total_reviews = ReviewLog.query.filter_by(student_id=student_id).count()
    success_reviews = ReviewLog.query.filter(
        ReviewLog.student_id == student_id,
        ReviewLog.quality.in_(["good", "easy"])
    ).count()
    success_rate = round(success_reviews / total_reviews * 100) if total_reviews else None

    # Heatmap : 30 derniers jours
    start_date = datetime.combine(today - timedelta(days=29), datetime.min.time())
    daily = (
        db.session.query(
            func.date(ReviewLog.reviewed_at).label("day"),
            func.count(ReviewLog.id).label("count")
        )
        .filter(ReviewLog.student_id == student_id, ReviewLog.reviewed_at >= start_date)
        .group_by("day")
        .all()
    )
    counts_by_day = {str(d.day): d.count for d in daily}
    heatmap = []
    for i in range(29, -1, -1):
        day = today - timedelta(days=i)
        heatmap.append({"date": day, "count": counts_by_day.get(str(day), 0)})

    # Taux de réussite par chapitre
    logs = (
        db.session.query(ReviewLog.quality, Card.chapter)
        .join(Card, Card.id == ReviewLog.card_id)
        .filter(ReviewLog.student_id == student_id)
        .all()
    )
    totals, successes = {}, {}
    for quality, chapter in logs:
        totals[chapter] = totals.get(chapter, 0) + 1
        if quality in ("good", "easy"):
            successes[chapter] = successes.get(chapter, 0) + 1
    chapters = [
        {"chapter": ch, "total": t, "rate": round(successes.get(ch, 0) / t * 100)}
        for ch, t in totals.items()
    ]

    return {
        "today_count": today_count,
        "days_since_last": days_since_last,
        "success_rate": success_rate,
        "total_reviews": total_reviews,
        "heatmap": heatmap,
        "chapters": chapters,
    }
DUREE_SESSION_PROF = 12 * 3600


@app.before_request
def verifier_session():
    """L'élève doit encore exister et avoir le même code ; l'accès professeur expire dans la journée."""
    g.eleve = None
    if request.endpoint in ("static", "mathalea_fichier"):
        return
    if session.get("is_teacher"):
        depuis = session.setdefault("prof_depuis", int(time.time()))
        if time.time() - depuis > DUREE_SESSION_PROF:
            session.pop("is_teacher")
            session.pop("prof_depuis")
    if session.get("student_id"):
        eleve = db.session.get(Student, session["student_id"])
        if eleve is None or (eleve.code and session.get("code_ok") != comptes.empreinte(eleve, app.config["SECRET_KEY"])):
            oublier_eleve()
        else:
            g.eleve = eleve


def oublier_eleve():
    for cle in ("student_id", "student_name", "code_ok", "dernier_chapitre"):
        session.pop(cle, None)


def eleve_requis(view):
    @wraps(view)
    def wrapped(*args, **kwargs):
        if g.eleve is None:
            return redirect(url_for("home"))
        return view(*args, **kwargs)
    return wrapped


@app.route("/")
def home():
    if g.eleve is not None:
        return redirect(url_for("dashboard"))
    return render_template("home.html")


@app.route("/login", methods=["POST"])
def login():
    name = " ".join(request.form["full_name"].split())
    if not name:
        return redirect(url_for("home"))
    # « momo » et « Momo » sont le même élève, sinon sa progression semblerait perdue
    student = (Student.query.filter_by(full_name=name).first()
               or next((s for s in Student.query.order_by(Student.id)
                        if " ".join(s.full_name.split()).casefold() == name.casefold()), None))
    if student is not None and student.code:
        if "code" not in request.form:
            return render_template("home.html", nom=student.full_name)
        erreur = comptes.verifier(student, request.form["code"])
        if erreur:
            return render_template("home.html", nom=student.full_name, erreur=erreur), 403
    else:
        if student is None:
            student = Student(full_name=name, email=f"{name.lower()}@exemple.com")
            db.session.add(student)
        comptes.nouveau_code(student)  # affiché sur l'accueil jusqu'à ce que l'élève l'ait noté
        db.session.commit()
    session.permanent = True
    session["student_id"] = student.id
    session["student_name"] = student.full_name
    session["code_ok"] = comptes.empreinte(student, app.config["SECRET_KEY"])
    return redirect(url_for("dashboard"))


@app.route("/code-note", methods=["POST"])
@eleve_requis
def code_note():
    g.eleve.code_note = True
    db.session.commit()
    return redirect(url_for("dashboard"))


@app.route("/classe", methods=["POST"])
@eleve_requis
def choisir_classe():
    if request.form.get("niveau") not in NIVEAUX:
        abort(400)
    g.eleve.niveau = request.form["niveau"]
    db.session.commit()
    return redirect(url_for("dashboard"))


def exercices_a_rendre(student_id):
    """Exercices à rendre en photo, le plus urgent d'abord."""
    a_faire = []
    exos = Exercise.query.filter_by(student_id=student_id).order_by(Exercise.id).all()
    for exo in sorted(exos, key=lambda e: (e.pour_le is None, e.pour_le or date.max)):
        last_sub = (ExerciseSubmission.query.filter_by(exercise_id=exo.id, student_id=student_id)
                    .order_by(ExerciseSubmission.submitted_at.desc()).first())
        if last_sub is None or last_sub.status in ("a_revoir", "petite_erreur"):
            a_faire.append(exo)
    return a_faire


JOURS = ("lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche")


@app.template_filter("pour_le")
def pour_le(jour):
    """« pour demain », « pour jeudi », « pour le 12/01 », « en retard »."""
    reste = (jour - revisions.jour_local(datetime.utcnow())).days
    if reste < 0:
        return f"à rendre depuis le {jour:%d/%m}"
    return ("pour aujourd'hui", "pour demain")[reste] if reste < 2 else f"pour {JOURS[jour.weekday()]}" if reste < 7 else f"pour {JOURS[jour.weekday()]} {jour:%d/%m}"


@app.template_filter("texte_carte")
def texte_carte(texte):
    """Énoncé écrit à la main : les formules des anciens exercices passent entre $…$, comme sur les cartes."""
    return re.sub(r"\\\((.+?)\\\)|\$\$(.+?)\$\$", lambda m: f"${m[1] or m[2]}$", texte or "", flags=re.S)


app.add_template_global(photo_url, "photo")


@app.route("/dashboard")
@eleve_requis
def dashboard():
    sid = g.eleve.id
    lignes = cartes_et_etats(sid)
    return render_template("dashboard.html", cards_due=len(a_revoir(lignes)), nb_cartes=len(lignes),
                           prochaine=revisions.quand(prochaine_revision(lignes)), a_rendre=exercices_a_rendre(sid), exos_due=len(exercices_a_revoir(sid)),
                           lecon=lecon_a_continuer(sid, g.eleve.niveau) if g.eleve.niveau else None,
                           niveaux=NIVEAUX, heures=rappels.HEURES, serie=serie_de_jours(sid), points=total_points(sid))


@app.route("/review")
@eleve_requis
def review_cards():
    return page_de_revision()


def page_de_revision(chapitre=None):
    """La prochaine carte à revoir, dans un chapitre ou dans tous."""
    lignes = [l for l in cartes_et_etats(g.eleve.id) if chapitre is None or (l[0].chapter or "") == chapitre]
    file = a_revoir(lignes)
    exos = exercices_a_revoir(g.eleve.id) if chapitre is None else []
    if not file and exos:  # les cartes d'abord, puis les exercices de méthode du jour
        return redirect(url_for("seance.rappel", suivi_id=exos[0].id))
    if not file:
        return render_template("review_done.html", chapitre=chapitre, prochaine=revisions.quand(prochaine_revision(lignes)),
                               lecon=lecon_a_continuer(g.eleve.id, g.eleve.niveau) if g.eleve.niveau else None)
    carte, etat = file[0]
    question, reponse = en_texte(carte)
    return render_template("review_card.html", card=carte, question=question, reponse=reponse, reste=len(file), exos=len(exos),
                           chapitre=chapitre, intervals=revisions.apercu(etat), titre_lecon=titre_de_lecon(carte.lecon))


PNG_MAGIC = b"\x89PNG\r\n\x1a\n"


def save_annotation(submission, data_url):
    """Enregistre le calque d'annotations envoyé par le navigateur (data URL PNG). Vide = rien à faire."""
    prefix = "data:image/png;base64,"
    if not data_url:
        return
    if not data_url.startswith(prefix):
        abort(400, "Annotation invalide.")
    try:
        raw = base64.b64decode(data_url[len(prefix):], validate=True)
    except (binascii.Error, ValueError):
        abort(400, "Annotation invalide.")
    if len(raw) > 4 * 1024 * 1024 or not raw.startswith(PNG_MAGIC):
        abort(400, "Annotation invalide.")
    filename = f"annot_{submission.id}_{int(datetime.utcnow().timestamp())}.png"
    save_bytes(raw, filename, "image/png", app.config["UPLOAD_FOLDER"])
    submission.annotation_path = filename


def correction_view(student_id):
    """Dernière copie corrigée de l'élève, avec les liens vers la photo et le calque d'annotations."""
    sub = (ExerciseSubmission.query
           .filter(ExerciseSubmission.student_id == student_id, ExerciseSubmission.status != "pending")
           .order_by(ExerciseSubmission.submitted_at.desc()).first())
    if sub is None:
        return None
    return {
        "submission": sub,
        "exercice": db.session.get(Exercise, sub.exercise_id),
        "photo_link": photo_url(sub.photo_path),
        "annotation_link": photo_url(sub.annotation_path) if sub.annotation_path else None,
    }


def teacher_required(view):
    @wraps(view)
    def wrapped(*args, **kwargs):
        if not session.get("is_teacher"):
            return redirect(url_for("teacher_login"))
        return view(*args, **kwargs)
    return wrapped


@app.route("/teacher/login", methods=["GET", "POST"])
def teacher_login():
    error = None
    if request.method == "POST":
        submitted = request.form.get("password", "")
        # compare_digest : comparaison en temps constant, pour ne rien laisser deviner via le temps de réponse
        if TEACHER_PASSWORD and hmac.compare_digest(submitted.encode(), TEACHER_PASSWORD.encode()):
            session["is_teacher"] = True
            session["prof_depuis"] = int(time.time())
            return redirect(url_for("teacher_dashboard"))
        error = "Mot de passe incorrect."
    return render_template("teacher_login.html", error=error, configured=bool(TEACHER_PASSWORD))


@app.route("/teacher/logout")
def teacher_logout():
    session.pop("is_teacher", None)
    return redirect(url_for("home"))


@app.route("/teacher")
@teacher_required
def teacher_dashboard():
    students = Student.query.all()
    summary, inactive = [], []

    for student in students:
        stats = compute_student_stats(student.id)
        summary.append({"student": student, **stats})
        if stats["today_count"] == 0:
            inactive.append(student.full_name)

    copies = ExerciseSubmission.query.filter_by(status="pending").count()
    return render_template("teacher_dashboard.html", summary=summary, inactive_students=inactive, copies=copies)


@app.route("/teacher/student/<int:student_id>")
@teacher_required
def teacher_student_detail(student_id):
    student = Student.query.get_or_404(student_id)
    stats = compute_student_stats(student_id)

    now = datetime.utcnow()
    late_cards = apercu(c for c, etat in cartes_et_etats(student_id) if etat is None or etat.next_review_date <= now)

    return render_template("teacher_student_detail.html", student=student, stats=stats, late_cards=late_cards,
                           bilan=bilan_eleve(student_id), niveaux=NIVEAUX, suivis=seance.lignes_suivis(student_id),
                           a_rendre=exercices_a_rendre(student_id))


@app.route("/teacher/student/<int:student_id>/reglages", methods=["POST"])
@teacher_required
def teacher_student_settings(student_id):
    """Classe de l'élève, et nouveau code (qui déconnecte ses appareils)."""
    student = db.session.get(Student, student_id) or abort(404)
    if request.form.get("niveau") in NIVEAUX:
        student.niveau = request.form["niveau"]
    if request.form.get("nouveau_code"):
        comptes.nouveau_code(student)
    db.session.commit()
    return redirect(url_for("teacher_student_detail", student_id=student_id))


@app.route("/teacher/codes", methods=["POST"])
@teacher_required
def teacher_codes():
    """Donne un code à tous les élèves qui n'en ont pas encore."""
    for student in Student.query.filter(Student.code.is_(None)):
        comptes.nouveau_code(student)
    db.session.commit()
    return redirect(url_for("teacher_dashboard"))


@app.route("/teacher/student/<int:student_id>/report")
@teacher_required
def generate_report(student_id):
    student = Student.query.get_or_404(student_id)

    state_ini = {
        "student_id": student.id,
        "student_name": student.full_name,
        "cards_stats": {},
        "exercises_stats": {},
        "rapport_final": "",
    }

    try:
        rapport = report_app.invoke(state_ini)["rapport_final"]
    except httpx.HTTPStatusError as e:
        if e.response.status_code != 429:
            raise
        rapport = "Le service IA est temporairement saturé (limite de requêtes atteinte). Réessaie dans quelques minutes."

    return render_template("student_report.html", student=student, rapport=rapport)


@app.route("/teacher/submissions")
@teacher_required
def teacher_submissions():
    pending = (ExerciseSubmission.query.filter_by(status="pending")
               .order_by(ExerciseSubmission.submitted_at.asc()).all())
    rows = []
    for s in pending:
        rows.append({
            "submission": s,
            "student": Student.query.get(s.student_id),
            "exercise": Exercise.query.get(s.exercise_id),
        })
    return render_template("teacher_submissions.html", rows=rows)


@app.route("/teacher/submissions/<int:submission_id>", methods=["GET", "POST"])
@teacher_required
def teacher_submission_detail(submission_id):
    submission = ExerciseSubmission.query.get_or_404(submission_id)
    exercise = Exercise.query.get(submission.exercise_id)
    student = Student.query.get(submission.student_id)

    if request.method == "POST":
        action = request.form["action"]

        commentaire = request.form.get("feedback_raw", "").strip()
        note = request.form.get("grade", type=int)
        if action == "a_revoir":
            submission.status, submission.grade = "a_revoir", None
        elif action in ("note", "petite_erreur", "reussi") and note is not None and 13 <= note <= 20:
            submission.status, submission.grade = "reussi" if note >= 17 else "petite_erreur", note
        else:
            abort(400, "La note va de 13 à 20. En dessous, choisis « À refaire ».")
        submission.feedback_text = structurer_correction(commentaire) if commentaire else None

        save_annotation(submission, request.form.get("annotation_data", ""))
        db.session.commit()
        return redirect(url_for("teacher_submissions"))

    return render_template("teacher_submission_detail.html",
                            submission=submission, exercise=exercise, student=student,
                            photo_link=photo_url(submission.photo_path))


# --- Automatismes : exercices de MathALÉA (Coopmaths) -----------------------

@app.template_filter("latex_inline")
def latex_inline(texte):
    """Les titres de MathALÉA notent les formules entre $…$ ; MathLive attend \\( … \\)."""
    return re.sub(r"\$([^$]+)\$", r"\\(\1\\)", texte or "")


NIVEAUX_MATHALEA = ["2e", "1e", "3e", "4e", "5e", "6e", "CAN"]


def moteur_mathalea():
    """Moteur MathALÉA installé par `python -m src.mathalea`, avec l'URL de ses fichiers."""
    actif = mathalea.moteur_actif()
    if actif is None:
        return None
    return {**actif,
            "url": url_for("mathalea_fichier", dossier=actif["dossier"], fichier="moteur.js").rsplit("/", 1)[0],
            "sources": f"{mathalea.DEPOT_SOURCES}/-/tree/{actif['commit']}" if actif.get("commit")
                       else mathalea.DEPOT_SOURCES}


# Types des fichiers du moteur, fixés ici : sous Windows, mimetypes lit le registre, qui
# annonce parfois .js en text/plain ; le navigateur refuserait alors de charger le moteur.
TYPES_MOTEUR = {
    ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
    ".json": "application/json", ".svg": "image/svg+xml", ".woff2": "font/woff2",
    ".woff": "font/woff", ".ttf": "font/ttf", ".png": "image/png", ".jpg": "image/jpeg",
    ".webp": "image/webp", ".mp3": "audio/mpeg", ".wasm": "application/wasm",
}


@app.route("/mathalea/<dossier>/<path:fichier>")
def mathalea_fichier(dossier, fichier):
    """Fichiers du moteur. Leur chemin contient la version : ils ne changent jamais,
    le navigateur peut les garder un an. Copie compressée (.gz) quand elle existe."""
    actif = mathalea.moteur_actif()
    if actif is None or dossier != actif["dossier"]:
        abort(404)
    racine = os.path.join(mathalea.DOSSIER_STATIQUE, dossier)
    extension = os.path.splitext(fichier)[1].lower()
    type_mime = TYPES_MOTEUR.get(extension) or mimetypes.guess_type(fichier)[0] or "application/octet-stream"
    compresse = ("gzip" in request.headers.get("Accept-Encoding", "")
                 and os.path.isfile(os.path.join(racine, fichier + ".gz")))
    reponse = send_from_directory(racine, fichier + ".gz" if compresse else fichier,
                                  mimetype=type_mime, max_age=31536000)
    if compresse:
        reponse.headers["Content-Encoding"] = "gzip"
    reponse.headers["Vary"] = "Accept-Encoding"
    reponse.headers["Cache-Control"] = "public, max-age=31536000, immutable"
    return reponse


@app.route("/teacher/automatismes")
@teacher_required
def teacher_automatismes():
    niveau = request.args.get("niveau", "2e")
    if niveau not in NIVEAUX_MATHALEA:
        niveau = "2e"
    exercices = (MathaleaExercise.query
                 .filter_by(niveau=niveau, actif=True, interactif=True)
                 .order_by(MathaleaExercise.ref).all())
    # theme > capacité > exercices, dans l'ordre des références
    groupes = {}
    for e in exercices:
        capacites = groupes.setdefault(e.theme or "Autres", {})
        capacites.setdefault((e.capacite_code, e.capacite), []).append(e)
    return render_template("teacher_automatismes.html", niveau=niveau, niveaux=NIVEAUX_MATHALEA,
                           groupes=groupes, total=len(exercices), moteur=moteur_mathalea(),
                           fiches=fiches_par_capacite(niveau))


@app.route("/teacher/automatismes/<ref>")
@teacher_required
def teacher_automatisme_essai(ref):
    exercice = MathaleaExercise.query.get_or_404(ref)
    moteur = moteur_mathalea()
    if moteur is None:
        abort(503, "Moteur MathALÉA non installé : lancer python -m src.mathalea.")
    # ?graine=… rejoue exactement le même tirage (la graine s'affiche en bas de la page)
    graine = request.args.get("graine", "")
    if not re.fullmatch(r"[\w-]{1,40}", graine):
        graine = ""
    fiche = fiches_par_capacite(exercice.niveau).get(exercice.capacite_code)
    return render_template("mathalea_exercice.html", exercice=exercice, moteur=moteur, graine=graine,
                           fiche=fiche)


# --- Fiches de cours (cahiers d'automatismes de Coopmaths) --------------------

NIVEAUX_FICHES = {"2e": "Seconde", "1e": "Première"}


def fiches_par_capacite(niveau):
    """{code de capacité: fiche} pour un niveau (une capacité renvoie à une seule fiche)."""
    correspondances = {}
    for fiche in FicheCours.query.filter_by(niveau=niveau).order_by(FicheCours.numero).all():
        for code in filter(None, (fiche.capacites or "").split(",")):
            correspondances.setdefault(code, fiche)
    return correspondances


def connexion_requise(view):
    """Élève connecté ou professeur."""
    @wraps(view)
    def wrapped(*args, **kwargs):
        if not session.get("student_id") and not session.get("is_teacher"):
            return redirect(url_for("home"))
        return view(*args, **kwargs)
    return wrapped


@app.route("/fiches")
@connexion_requise
def fiches_liste():
    niveau = request.args.get("niveau") or (g.eleve.niveau if g.eleve else "2e")
    if niveau not in NIVEAUX_FICHES:
        niveau = "2e"
    fiches = FicheCours.query.filter_by(niveau=niveau).order_by(FicheCours.numero).all()
    return render_template("fiches.html", fiches=fiches, niveau=niveau, niveaux=NIVEAUX_FICHES)


@app.route("/fiches/<slug>")
@connexion_requise
def fiche_detail(slug):
    fiche = db.session.get(FicheCours, slug) or abort(404)
    voisines = FicheCours.query.filter_by(niveau=fiche.niveau).order_by(FicheCours.numero).all()
    rang = [f.slug for f in voisines].index(fiche.slug)
    exercices = []
    if session.get("is_teacher") and fiche.capacites:
        codes = [c for c in fiche.capacites.split(",") if c]
        exercices = (MathaleaExercise.query
                     .filter(MathaleaExercise.capacite_code.in_(codes), MathaleaExercise.actif.is_(True),
                             MathaleaExercise.interactif.is_(True))
                     .order_by(MathaleaExercise.ref).all())
    return render_template("fiche.html", fiche=fiche, niveau_nom=NIVEAUX_FICHES.get(fiche.niveau, ""),
                           precedente=voisines[rang - 1] if rang > 0 else None,
                           suivante=voisines[rang + 1] if rang + 1 < len(voisines) else None,
                           exercices=exercices)


def carte_autorisee(card_id):
    """La carte, si elle appartient à l'élève connecté ou si c'est le professeur qui la demande."""
    carte = db.session.get(Card, card_id) or abort(404)
    if not session.get("is_teacher") and (g.eleve is None or carte.student_id != g.eleve.id):
        abort(404)
    return carte


def apres_modification(carte):
    if g.eleve is not None and carte.student_id == g.eleve.id:
        return redirect(url_for("cards_list"))
    return redirect(url_for("teacher_add_card", eleve=carte.student_id))


def apercu(cartes):
    return [(c, *en_texte(c)) for c in cartes]


@app.route("/cards")
@app.route("/chapters", endpoint="chapters_list")
@eleve_requis
def cards_list():
    lignes = cartes_et_etats(g.eleve.id)
    dues = {c.id for c, _ in a_revoir(lignes)}
    chapitres = {}
    for carte, _ in lignes:
        chapitres.setdefault(carte.chapter or "", []).append(carte)
    chapitres = [(nom, apercu(cartes), sum(c.id in dues for c in cartes)) for nom, cartes in chapitres.items()]
    chapitres.sort(key=lambda c: -c[2])
    return render_template("cards.html", suivis=seance.lignes_suivis(g.eleve.id), exos_dus=len(exercices_a_revoir(g.eleve.id)), chapitres=chapitres, dues=len(dues), total=len(lignes))


@app.route("/cards/<int:card_id>/delete", methods=["POST"])
def delete_card(card_id):
    carte = carte_autorisee(card_id)
    reponse = apres_modification(carte)
    supprimer(carte)
    return reponse


def lire_carte(niveau, carte=None):
    """Champs d'une carte envoyés par le formulaire. Une carte vide est refusée."""
    question, reponse = (request.form.get(c, "").strip() for c in ("question", "answer"))
    images = {}
    for cote, texte in (("question", question), ("reponse", reponse)):
        # Nouvelle image, sinon celle d'avant si on l'a gardée (carte déjà enregistrée)
        ancienne = getattr(carte, f"image_{cote}") if carte and request.form.get(f"garder_{cote}") else None
        images[f"image_{cote}"] = seance.image_envoyee(f"image_{cote}", "carte") or ancienne
        if not texte and not images[f"image_{cote}"]:
            abort(400, "Il manque la question ou la réponse.")
    chapitre = " ".join(request.form.get("chapter", "").split())[:255]
    modele = request.form.get("modele")
    return {"question": question, "answer": reponse, "chapter": chapitre, **images,
            "modele": modele if modele in MODELES else None,
            "lecon": lecon_du_chapitre(chapitre, request.form.get("lecon"), niveau)}


def chapitres_proposes(student_ids, niveau):
    """Chapitres déjà utilisés, puis titres des leçons de la classe."""
    deja = [c for (c,) in db.session.query(Card.chapter).filter(Card.student_id.in_(student_ids)).distinct() if c]
    titres = [l.titre for l in lecons_du_niveau(niveau)] if niveau else []
    return list(dict.fromkeys(deja + titres))


def page_creation(proprietaires, niveau, **contexte):
    """L'écran de création : il reste ouvert et garde le chapitre d'une carte à la suivante."""
    slug = request.args.get("lecon", "")
    titre = titre_de_lecon(slug)
    recentes = (Card.query.filter(Card.student_id.in_(proprietaires), Card.creee_le > datetime.utcnow() - timedelta(hours=3))
                .order_by(Card.id.desc()).limit(20).all())
    return render_template("carte_formulaire.html", chapitre=titre or session.get("dernier_chapitre", ""),
                           question=request.args.get("q", "")[:2000], reponse=request.args.get("r", "")[:2000], modele="formule",
                           lecon=slug if titre else "", titre_lecon=titre, recentes=apercu(recentes),
                           chapters=chapitres_proposes(proprietaires, niveau), **contexte)


@app.route("/cards/new", methods=["GET", "POST"])
@eleve_requis
def add_card():
    if request.method == "POST":
        champs = lire_carte(g.eleve.niveau)
        db.session.add(Card(student_id=g.eleve.id, **champs))
        db.session.commit()
        session["dernier_chapitre"] = champs["chapter"]
        flash("Carte ajoutée.")
        return redirect(url_for("add_card", lecon=request.form.get("lecon") or None))
    return page_creation([g.eleve.id], g.eleve.niveau)


@app.route("/teacher/cards/new", methods=["GET", "POST"])
@teacher_required
def teacher_add_card():
    """Le professeur prépare des cartes pour un ou plusieurs élèves."""
    eleves = Student.query.order_by(Student.full_name).all()
    choisis = [e for e in eleves if str(e.id) in request.values.getlist("eleve")]
    if request.method == "POST":
        if not choisis:
            abort(400, "Choisis au moins un élève.")
        champs = lire_carte(choisis[0].niveau)
        for e in choisis:
            db.session.add(Card(student_id=e.id, **champs | {"lecon": lecon_du_chapitre(champs["chapter"], request.form.get("lecon"), e.niveau)}))
        db.session.commit()
        session["dernier_chapitre"] = " ".join(request.form.get("chapter", "").split())[:255]
        flash("Carte ajoutée pour " + ", ".join(e.full_name for e in choisis) + ".")
        if request.form.get("seance"):
            return redirect(url_for("seance.page", eleve=[e.id for e in choisis], chapitre=request.form.get("lecon"), _anchor="ecrire"))
        return redirect(url_for("teacher_add_card", eleve=[e.id for e in choisis], lecon=request.form.get("lecon") or None))
    return page_creation([e.id for e in choisis], choisis[0].niveau if choisis else None,
                         eleves=eleves, choisis=[e.id for e in choisis])


@app.route("/cards/<int:card_id>/edit", methods=["GET", "POST"])
def edit_card(card_id):
    carte = carte_autorisee(card_id)
    proprietaire = db.session.get(Student, carte.student_id)
    if request.method == "POST":
        for nom, valeur in lire_carte(proprietaire.niveau, carte).items():
            setattr(carte, nom, valeur)
        db.session.commit()
        return apres_modification(carte)
    question, reponse = en_texte(carte)
    return render_template("carte_formulaire.html", carte=carte, chapitre=carte.chapter or "", question=question,
                           reponse=reponse, modele=carte.modele or "formule", lecon=carte.lecon or "", titre_lecon=None,
                           recentes=[], chapters=chapitres_proposes([proprietaire.id], proprietaire.niveau))


@app.route("/cards/<int:card_id>/review", methods=["POST"])
@eleve_requis
def review_card(card_id):
    quality = request.form.get("quality")
    if quality not in ("again", "hard", "good", "easy"):
        abort(400)
    card = db.session.get(Card, card_id) or abort(404)
    if card.student_id != g.eleve.id:
        abort(404)

    state = StudentCardState.query.filter_by(student_id=g.eleve.id, card_id=card_id).first()
    if state is None:
        state = StudentCardState(student_id=g.eleve.id, card_id=card_id, ease_factor=2.5, interval_days=0, repetitions=0)
        db.session.add(state)

    revisions.noter(state, quality)
    db.session.add(ReviewLog(student_id=g.eleve.id, card_id=card_id, quality=quality))
    enregistrer(g.eleve.id)  # réviser compte aussi pour la série de jours
    if quality == "again" and titre_de_lecon(card.lecon):
        flash(card.lecon, "lecon")
    if "chapitre" in request.form:
        return redirect(url_for("review_chapter", chapter=request.form["chapitre"]))
    return redirect(url_for("review_cards"))


@app.route("/exercises/new", methods=["GET", "POST"])
@eleve_requis
def add_exercise():
    if request.method == "POST":
        exo = Exercise(
            student_id=session["student_id"],
            statement=request.form["statement"],
            chapter=request.form.get("chapter"),
            reference_answer=request.form.get("reference_answer"),
        )
        db.session.add(exo)
        db.session.commit()
        return redirect(url_for("dashboard"))
    return render_template("add_exercise.html")


@app.route("/exercises")
@eleve_requis
def review_exercises():
    return render_template("exercices.html", a_rendre=exercices_a_rendre(g.eleve.id), corrected=correction_view(g.eleve.id),
                           entrainements=entrainements_du_niveau(g.eleve.id, g.eleve.niveau) if g.eleve.niveau else None)


@app.route("/exercises/<int:exercise_id>/submit", methods=["POST"])
@eleve_requis
def submit_exercise(exercise_id):
    exercise = Exercise.query.get_or_404(exercise_id)
    if exercise.student_id != session["student_id"]:
        return redirect(url_for("review_exercises"))

    photo = request.files.get("photo")
    if photo is None or not photo.filename or not (photo.mimetype or "").startswith("image/"):
        abort(400, "Fichier invalide : envoie une image.")

    filename = secure_filename(f"{session['student_id']}_{exercise_id}_{int(datetime.utcnow().timestamp())}.jpg")
    save_photo(photo, filename, app.config["UPLOAD_FOLDER"])

    db.session.add(ExerciseSubmission(
        exercise_id=exercise_id, student_id=session["student_id"],
        photo_path=filename, status="pending",
    ))
    db.session.commit()
    return redirect(url_for("review_exercises"))


@app.route("/chapters/<path:chapter>/review")
@eleve_requis
def review_chapter(chapter):
    return page_de_revision(chapter)


@app.route("/logout")
def logout():
    oublier_eleve()
    return redirect(url_for("home"))


@app.route("/sw.js")
def service_worker():
    """À la racine : un service worker ne couvre que les pages de son dossier."""
    reponse = send_from_directory(app.static_folder, "appli/sw.js", mimetype="text/javascript")
    reponse.headers["Cache-Control"] = "no-cache"
    return reponse


if __name__ == "__main__":
    app.run(debug=True)
