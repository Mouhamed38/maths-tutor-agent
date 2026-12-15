from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class Student(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(255), unique=True, nullable=False)
    full_name = db.Column(db.String(255))

class Card(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.Integer, db.ForeignKey("student.id"), nullable=False)
    question = db.Column(db.Text, nullable=False)
    answer = db.Column(db.Text, nullable=False)
    chapter = db.Column(db.String(255))

class StudentCardState(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.Integer, db.ForeignKey("student.id"), nullable=False)
    card_id = db.Column(db.Integer, db.ForeignKey("card.id"), nullable=False)

    ease_factor = db.Column(db.Float, default=2.5)
    interval_days = db.Column(db.Integer, default=0)
    repetitions = db.Column(db.Integer, default=0)
    next_review_date = db.Column(db.DateTime, default=datetime.utcnow)
    last_reviewed_at = db.Column(db.DateTime, default=datetime.utcnow)
class ReviewLog(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.Integer, db.ForeignKey("student.id"), nullable=False)
    card_id = db.Column(db.Integer, db.ForeignKey("card.id"), nullable=False)
    quality = db.Column(db.String(10))
    reviewed_at = db.Column(db.DateTime, default=datetime.utcnow)
class Exercise(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.Integer, db.ForeignKey("student.id"), nullable=False)
    chapter = db.Column(db.String(255))
    statement = db.Column(db.Text, nullable=False)
    reference_answer = db.Column(db.Text)  # note pour toi seulement, pas pour correction auto

class ExerciseSubmission(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    exercise_id = db.Column(db.Integer, db.ForeignKey("exercise.id"), nullable=False)
    student_id = db.Column(db.Integer, db.ForeignKey("student.id"), nullable=False)
    photo_path = db.Column(db.String(500), nullable=False)
    status = db.Column(db.String(20), default="pending")  # pending / a_revoir / petite_erreur / reussi
    grade = db.Column(db.Integer)  # note sur 20, seulement si petite_erreur ou reussi
    feedback_text = db.Column(db.Text)
    annotation_path = db.Column(db.String(500))  # calque PNG transparent (annotations du prof) posé sur la photo
    submitted_at = db.Column(db.DateTime, default=datetime.utcnow)

class MathaleaExercise(db.Model):
    """Exercice du catalogue de MathALÉA (Coopmaths), rempli par `python -m src.mathalea`."""
    __tablename__ = "mathalea_exercise"
    ref = db.Column(db.String(64), primary_key=True)  # référence MathALÉA, ex. 2A-C2-3 (unique)
    uuid = db.Column(db.String(64), nullable=False, index=True)  # identifiant passé au moteur
    titre = db.Column(db.Text)
    niveau = db.Column(db.String(64), index=True)  # ex. 2e, CAN, 5e
    theme = db.Column(db.String(255))  # ex. Automatismes
    objectif_code = db.Column(db.String(64))  # ex. 2A-C
    objectif = db.Column(db.Text)  # ex. Calcul algébrique
    capacite_code = db.Column(db.String(64), index=True)  # ex. 2A-C2 : l'unité de suivi de l'élève
    capacite = db.Column(db.Text)  # ex. Développer, factoriser, réduire une expression algébrique simple
    interactif = db.Column(db.Boolean, default=False)
    actif = db.Column(db.Boolean, default=True)  # False s'il a disparu du catalogue
    version_moteur = db.Column(db.String(64))
    vu_le = db.Column(db.DateTime)


class FicheCours(db.Model):
    """Fiche de cours d'un chapitre des cahiers d'automatismes de Coopmaths (CC BY-SA 4.0)."""
    __tablename__ = "fiche_cours"
    slug = db.Column(db.String(32), primary_key=True)  # ex. 2e-05 : Seconde, chapitre 5
    niveau = db.Column(db.String(16), index=True)  # niveau MathALÉA : 2e, 1e
    numero = db.Column(db.Integer)  # numéro du chapitre dans le cahier
    chapitre = db.Column(db.String(128))  # nom court du chapitre chez Coopmaths, ex. Fractions
    titre = db.Column(db.Text)
    html = db.Column(db.Text)  # déjà nettoyé ; formules en LaTeX, affichées par MathLive
    capacites = db.Column(db.Text, default="")  # ",2A-N2," : capacités MathALÉA couvertes
    page_cahier = db.Column(db.Integer)
    lien_cahier = db.Column(db.Text)  # PDF du cahier, ouvert à la bonne page
    source = db.Column(db.Text)  # fichier source sur la forge
    maj_le = db.Column(db.DateTime)
