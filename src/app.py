import base64
import binascii
import hmac
import mimetypes
import os
import re
from datetime import datetime, timedelta
from functools import wraps

import httpx
from dotenv import load_dotenv

load_dotenv()

from src.storage import save_photo, save_bytes, photo_url
from flask import Flask, abort, render_template, request, redirect, send_from_directory, url_for, session
from sqlalchemy import func, inspect, text
from werkzeug.utils import secure_filename
from langchain_mistralai import ChatMistralAI
from langchain_core.messages import SystemMessage, HumanMessage

from src.models import db, Student, Card, StudentCardState, ReviewLog, Exercise, ExerciseSubmission, MathaleaExercise, FicheCours
from src import mathalea
from src.graph import report_app
from src.lecons import bp as lecons_bp, bilan_eleve, serie_de_jours, total_points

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
app.config["UPLOAD_FOLDER"] = os.path.join(app.root_path, "static", "uploads")
os.makedirs(app.config["UPLOAD_FOLDER"], exist_ok=True)

def ensure_columns():
    """db.create_all() ne modifie jamais une table existante : on ajoute à la main les colonnes
    apparues après la première mise en ligne (valable pour SQLite et Postgres)."""
    cols = {c["name"] for c in inspect(db.engine).get_columns("exercise_submission")}
    if "annotation_path" not in cols:
        try:
            with db.engine.begin() as conn:
                conn.execute(text("ALTER TABLE exercise_submission ADD COLUMN annotation_path VARCHAR(500)"))
        except Exception:
            # un autre processus l'a peut-être ajoutée entre-temps : on revérifie avant d'abandonner
            cols = {c["name"] for c in inspect(db.engine).get_columns("exercise_submission")}
            if "annotation_path" not in cols:
                raise


with app.app_context():
    db.create_all()
    ensure_columns()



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
    reponse = correction_llm.invoke(messages)
    return reponse.content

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
def format_interval(delta):
    minutes = delta.total_seconds() / 60
    if minutes < 60:
        return f"{int(minutes)} min"
    if minutes < 24 * 60:
        return f"{int(minutes // 60)} h"
    days = delta.days
    if days < 30:
        return f"{days} j"
    return f"{round(days / 30)} mois"


def hard_schedule(interval_days):
    """Que faire quand l'élève répond 'difficile' ?
    - carte nouvelle ou en apprentissage (intervalle 0) : on la revoit dans 10 min ;
    - carte déjà installée : on la fait reculer à ~30 % de son intervalle (10 j -> 3 j), 1 jour minimum.
    Retourne (nouvel intervalle en jours, délai avant la prochaine révision)."""
    if interval_days == 0:
        return 0, timedelta(minutes=10)
    new_interval = max(1, round(interval_days * 0.3))
    return new_interval, timedelta(days=new_interval)


def preview_intervals(state):
    ease = state.ease_factor if state else 2.5
    interval = state.interval_days if state else 0

    good_interval = 1 if interval == 0 else round(interval * ease)
    easy_interval = 4 if interval == 0 else round(interval * (ease + 0.15) * 1.3)

    _, hard_delay = hard_schedule(interval)

    return {
        "again": format_interval(timedelta(minutes=1)),
        "hard": format_interval(hard_delay),
        "good": format_interval(timedelta(days=good_interval)),
        "easy": format_interval(timedelta(days=easy_interval)),
    }
def apply_sm2(state, quality):
    now = datetime.utcnow()

    if quality == "again":
        state.repetitions = 0
        state.interval_days = 0
        state.ease_factor = max(1.3, state.ease_factor - 0.2)
        next_review = now + timedelta(minutes=1)

    elif quality == "hard":
        state.repetitions += 1
        state.ease_factor = max(1.3, state.ease_factor - 0.15)
        state.interval_days, delay = hard_schedule(state.interval_days)
        next_review = now + delay

    elif quality == "good":
        state.repetitions += 1
        state.interval_days = 1 if state.interval_days == 0 else round(state.interval_days * state.ease_factor)
        next_review = now + timedelta(days=state.interval_days)

    elif quality == "easy":
        state.repetitions += 1
        state.ease_factor += 0.15
        state.interval_days = 4 if state.interval_days == 0 else round(state.interval_days * state.ease_factor * 1.3)
        next_review = now + timedelta(days=state.interval_days)

    state.next_review_date = next_review
    state.last_reviewed_at = now
@app.route("/")
def home():
    
        if "student_id" in session:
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
    if student is None:
        student = Student(full_name=name, email=f"{name.lower()}@exemple.com")
        db.session.add(student)
        db.session.commit()
    session["student_id"] = student.id
    session["student_name"] = student.full_name
    return redirect(url_for("dashboard"))

@app.route("/dashboard")
def dashboard():
    if "student_id" not in session:
        return redirect(url_for("home"))
    sid = session["student_id"]
    now = datetime.utcnow()

    cards_due = 0
    for card in Card.query.filter_by(student_id=sid).all():
        state = StudentCardState.query.filter_by(student_id=sid, card_id=card.id).first()
        if state is None or state.next_review_date <= now:
            cards_due += 1

    exercises_todo = 0
    for exo in Exercise.query.filter_by(student_id=sid).all():
        last_sub = (ExerciseSubmission.query.filter_by(exercise_id=exo.id, student_id=sid)
                    .order_by(ExerciseSubmission.submitted_at.desc()).first())
        if last_sub is None or last_sub.status in ("a_revoir", "petite_erreur"):
            exercises_todo += 1

    return render_template("dashboard.html", cards_due=cards_due, exercises_todo=exercises_todo,
                           serie=serie_de_jours(sid), points=total_points(sid))
@app.route("/review")
def review_cards():
    if "student_id" not in session:
        return redirect(url_for("home"))
    sid = session["student_id"]
    now = datetime.utcnow()

    due_card, due_state = None, None
    for card in Card.query.filter_by(student_id=sid).all():
        state = StudentCardState.query.filter_by(student_id=sid, card_id=card.id).first()
        if state is None or state.next_review_date <= now:
            due_card, due_state = card, state
            break

    if due_card is None:
        return render_template("review_done.html")

    intervals = preview_intervals(due_state)
    return render_template("review_card.html", card=due_card, intervals=intervals)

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

    return render_template("teacher_dashboard.html", summary=summary, inactive_students=inactive)


@app.route("/teacher/student/<int:student_id>")
@teacher_required
def teacher_student_detail(student_id):
    student = Student.query.get_or_404(student_id)
    stats = compute_student_stats(student_id)

    now = datetime.utcnow()
    late_cards = []
    for card in Card.query.filter_by(student_id=student_id).all():
        state = StudentCardState.query.filter_by(student_id=student_id, card_id=card.id).first()
        if state is None or state.next_review_date <= now:
            late_cards.append(card)

    return render_template("teacher_student_detail.html", student=student, stats=stats, late_cards=late_cards,
                           bilan=bilan_eleve(student_id))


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

        if action == "a_revoir":
            submission.status = "a_revoir"
            submission.feedback_text = structurer_correction(request.form["feedback_raw"])
            submission.grade = None

        elif action == "petite_erreur":
            submission.status = "petite_erreur"
            submission.feedback_text = structurer_correction(request.form["feedback_raw"])
            submission.grade = int(request.form["grade"])

        elif action == "reussi":
            submission.status = "reussi"
            submission.grade = int(request.form["grade"])
            submission.feedback_text = None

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
    niveau = request.args.get("niveau", "2e")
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


@app.route("/cards")
def cards_list():
    if "student_id" not in session:
        return redirect(url_for("home"))
    sid = session["student_id"]
    all_cards = Card.query.filter_by(student_id=sid).all()

    grouped = {}
    for card in all_cards:
        grouped.setdefault(card.chapter, []).append(card)

    return render_template("cards.html", grouped=grouped)

@app.route("/cards/<int:card_id>/delete", methods=["POST"])
def delete_card(card_id):
    if "student_id" not in session:
        return redirect(url_for("home"))
    card = Card.query.get_or_404(card_id)
    if card.student_id != session["student_id"]:
        return redirect(url_for("cards_list"))

    StudentCardState.query.filter_by(card_id=card_id).delete()
    ReviewLog.query.filter_by(card_id=card_id).delete()
    db.session.delete(card)
    db.session.commit()
    return redirect(url_for("cards_list"))
@app.route("/cards/new", methods=["GET", "POST"])
def add_card():
    if "student_id" not in session:
        return redirect(url_for("home"))

    if request.method == "POST":
        card = Card(
            student_id=session["student_id"],
            question=request.form["question"],
            answer=request.form["answer"],
            chapter=request.form.get("chapter"),
        )
        db.session.add(card)
        db.session.commit()
        return redirect(url_for("cards_list"))

    chapters = [c[0] for c in db.session.query(Card.chapter)
                .filter_by(student_id=session["student_id"]).distinct().all()]
    return render_template("add_card.html", chapters=chapters)


@app.route("/cards/<int:card_id>/edit", methods=["GET", "POST"])
def edit_card(card_id):
    card = Card.query.get_or_404(card_id)
    if card.student_id != session.get("student_id"):
        return redirect(url_for("cards_list"))

    if request.method == "POST":
        card.question = request.form["question"]
        card.answer = request.form["answer"]
        card.chapter = request.form.get("chapter")
        db.session.commit()
        return redirect(url_for("cards_list"))

    chapters = [c[0] for c in db.session.query(Card.chapter)
                .filter_by(student_id=session["student_id"]).distinct().all()]
    return render_template("edit_card.html", card=card, chapters=chapters)


@app.route("/cards/<int:card_id>/review", methods=["POST"])
def review_card(card_id):
    quality = request.form["quality"]
    card = Card.query.get_or_404(card_id)
    if card.student_id != session.get("student_id"):
        return redirect(url_for("dashboard"))

    state = StudentCardState.query.filter_by(
        student_id=session["student_id"], card_id=card_id
    ).first()
    if state is None:
        state = StudentCardState(
            student_id=session["student_id"], card_id=card_id,
            ease_factor=2.5, interval_days=0, repetitions=0,
        )
        db.session.add(state)

    apply_sm2(state, quality)
    db.session.add(ReviewLog(student_id=session["student_id"], card_id=card_id, quality=quality))
    db.session.commit()
    return redirect(url_for("review_cards"))
@app.route("/exercises/new", methods=["GET", "POST"])
def add_exercise():
    if "student_id" not in session:
        return redirect(url_for("home"))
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
def review_exercises():
    if "student_id" not in session:
        return redirect(url_for("home"))
    sid = session["student_id"]

    next_exo = None
    for exo in Exercise.query.filter_by(student_id=sid).all():
        sub = (ExerciseSubmission.query.filter_by(exercise_id=exo.id, student_id=sid)
               .order_by(ExerciseSubmission.submitted_at.desc()).first())
        if sub is None or sub.status in ("a_revoir", "petite_erreur"):
            next_exo = exo
            break

    corrected = correction_view(sid)
    if next_exo is None:
        return render_template("exercises_done.html", corrected=corrected)
    return render_template("exercise_page.html", exercise=next_exo, corrected=corrected)

@app.route("/exercises/<int:exercise_id>/submit", methods=["POST"])
def submit_exercise(exercise_id):
    if "student_id" not in session:
        return redirect(url_for("home"))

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


@app.route("/chapters")
def chapters_list():
    if "student_id" not in session:
        return redirect(url_for("home"))

    chapters = [c[0] for c in db.session.query(Card.chapter)
                .filter_by(student_id=session["student_id"]).distinct().all()]
    now = datetime.utcnow()

    due_counts = {}
    for chapter in chapters:
        cards = Card.query.filter_by(chapter=chapter, student_id=session["student_id"]).all()
        due = 0
        for card in cards:
            state = StudentCardState.query.filter_by(
                student_id=session["student_id"], card_id=card.id
            ).first()
            if state is None or state.next_review_date <= now:
                due += 1
        due_counts[chapter] = due

    return render_template("chapters.html", due_counts=due_counts)


@app.route("/chapters/<chapter>/review")
def review_chapter(chapter):
    if "student_id" not in session:
        return redirect(url_for("home"))

    now = datetime.utcnow()
    cards = Card.query.filter_by(chapter=chapter, student_id=session["student_id"]).all()

    due_card = None
    due_state = None
    for card in cards:
        state = StudentCardState.query.filter_by(
            student_id=session["student_id"], card_id=card.id
        ).first()
        if state is None or state.next_review_date <= now:
            due_card = card
            due_state = state
            break

    if due_card is None:
        return render_template("review_done.html", chapter=chapter)

    intervals = preview_intervals(due_state)
    return render_template("review_card.html", card=due_card, chapter=chapter, intervals=intervals)
@app.route("/logout")
def logout():
    session.pop("student_id", None)
    return redirect(url_for("home"))
if __name__ == "__main__":
    app.run(debug=True)