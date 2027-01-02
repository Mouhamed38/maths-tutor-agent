from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class Student(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(255), unique=True, nullable=False)
    full_name = db.Column(db.String(255))
    niveau = db.Column(db.String(16))  # classe choisie par l'élève : 2e, 1e, Terminale
    code = db.Column(db.String(8))  # code personnel à 4 chiffres ; lisible par le prof, qui le redonne en cas d'oubli
    code_note = db.Column(db.Boolean)  # l'élève a dit qu'il l'avait noté : on ne l'affiche plus
    code_essais = db.Column(db.Integer)
    code_bloque = db.Column(db.DateTime)  # après trop d'essais, pas de connexion avant cette heure

class Card(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.Integer, db.ForeignKey("student.id"), nullable=False)
    question = db.Column(db.Text, nullable=False)
    answer = db.Column(db.Text, nullable=False)
    chapter = db.Column(db.String(255))
    modele = db.Column(db.String(16))  # formule, methode ; vide pour les anciennes cartes, en LaTeX pur
    lecon = db.Column(db.String(32))  # slug de la leçon à revoir quand la carte est ratée
    creee_le = db.Column(db.DateTime, default=datetime.utcnow)
    image_question = db.Column(db.String(255))  # nom du fichier, comme pour les copies
    image_reponse = db.Column(db.String(255))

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
    image = db.Column(db.String(255))
    slug = db.Column(db.String(32))  # chapitre
    ref = db.Column(db.String(64))  # exercice du catalogue ; la graine redonne les mêmes nombres, et le corrigé
    graine = db.Column(db.String(64))
    questions = db.Column(db.Integer)
    pour_le = db.Column(db.Date)
    donne_le = db.Column(db.DateTime, default=datetime.utcnow)


class ExerciceSuivi(db.Model):
    """Exercice de méthode qui revient comme une carte, avec de nouvelles valeurs à chaque fois."""
    __tablename__ = "exercice_suivi"
    __table_args__ = (db.UniqueConstraint("student_id", "ref"),)
    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.Integer, db.ForeignKey("student.id"), nullable=False, index=True)
    slug = db.Column(db.String(32), nullable=False)
    ref = db.Column(db.String(64), nullable=False)
    ease_factor = db.Column(db.Float, default=2.5, nullable=False)
    interval_days = db.Column(db.Integer, default=0, nullable=False)
    repetitions = db.Column(db.Integer, default=0, nullable=False)
    next_review_date = db.Column(db.DateTime, nullable=False)
    last_reviewed_at = db.Column(db.DateTime)
    justes = db.Column(db.Integer)  # dernier passage
    total = db.Column(db.Integer)
    ajoute_le = db.Column(db.DateTime, default=datetime.utcnow)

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


class LeconProgres(db.Model):
    """Où en est un élève dans une leçon interactive."""
    __tablename__ = "lecon_progres"
    __table_args__ = (db.UniqueConstraint("student_id", "slug"),)
    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.Integer, db.ForeignKey("student.id"), nullable=False, index=True)
    slug = db.Column(db.String(32), nullable=False)  # même slug que la fiche, ex. 2e-05
    etape = db.Column(db.Integer, default=0)  # prochaine étape à afficher
    etoiles = db.Column(db.Integer, default=0)  # 1 à 3 une fois terminée, 0 sinon
    termine_le = db.Column(db.DateTime)
    maj_le = db.Column(db.DateTime, default=datetime.utcnow)


class LeconReponse(db.Model):
    """Meilleur résultat d'un élève à chaque question d'une leçon : sert aux points et aux points faibles."""
    __tablename__ = "lecon_reponse"
    __table_args__ = (db.UniqueConstraint("student_id", "slug", "etape"),)
    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.Integer, db.ForeignKey("student.id"), nullable=False, index=True)
    slug = db.Column(db.String(32), nullable=False)
    etape = db.Column(db.Integer, nullable=False)
    premier_coup = db.Column(db.Boolean, default=False)  # réussie du premier coup, au moins une fois
    points = db.Column(db.Integer, default=0)


class EntrainementResultat(db.Model):
    """Une série de questions MathALÉA terminée par un élève."""
    __tablename__ = "entrainement_resultat"
    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.Integer, db.ForeignKey("student.id"), nullable=False, index=True)
    ref = db.Column(db.String(64), nullable=False, index=True)
    slug = db.Column(db.String(32), index=True)  # leçon d'où vient l'élève
    justes = db.Column(db.Integer, default=0)
    total = db.Column(db.Integer, default=0)
    le = db.Column(db.DateTime, default=datetime.utcnow)


class EntrainementEnCours(db.Model):
    """Série MathALÉA commencée et pas finie : la graine redonne les mêmes nombres quand l'élève revient."""
    __tablename__ = "entrainement_en_cours"
    student_id = db.Column(db.Integer, db.ForeignKey("student.id"), primary_key=True)
    slug = db.Column(db.String(32), primary_key=True)
    ref = db.Column(db.String(64), primary_key=True)
    graine = db.Column(db.String(64), nullable=False)
    position = db.Column(db.Integer, default=0)  # nombre de questions déjà vérifiées
    questions = db.Column(db.Integer, default=0)
    justes = db.Column(db.Integer, default=0)
    comptees = db.Column(db.Integer, default=0)  # questions corrigées automatiquement
    maj_le = db.Column(db.DateTime, default=datetime.utcnow)


class JourActif(db.Model):
    """Un jour où l'élève a travaillé (heure de Paris) : sert à la série de jours."""
    __tablename__ = "jour_actif"
    student_id = db.Column(db.Integer, db.ForeignKey("student.id"), primary_key=True)
    jour = db.Column(db.Date, primary_key=True)


class AbonnementRappel(db.Model):
    """Un appareil d'élève qui a accepté le rappel du soir."""
    __tablename__ = "abonnement_rappel"
    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.Integer, db.ForeignKey("student.id"), nullable=False, index=True)
    endpoint = db.Column(db.Text, nullable=False, unique=True)
    p256dh = db.Column(db.String(128), nullable=False)
    auth = db.Column(db.String(64), nullable=False)
    heure = db.Column(db.Integer, nullable=False)  # heure de Paris
    dernier_envoi = db.Column(db.Date)


class Reglage(db.Model):
    """Réglages internes du site, créés tout seuls (clé des notifications)."""
    __tablename__ = "reglage"
    cle = db.Column(db.String(64), primary_key=True)
    valeur = db.Column(db.Text, nullable=False)
