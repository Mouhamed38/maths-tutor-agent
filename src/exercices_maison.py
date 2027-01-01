"""Exercices maison : les chapitres où MathALÉA n'a aucun exercice auto-corrigé, ou un seul.

Les questions sont fabriquées dans le navigateur (static/lecons/exos_maison.js), avec les mêmes
fonctions que le moteur MathALÉA. Ici : les titres, rangés par module de leçon."""
from dataclasses import dataclass


@dataclass(frozen=True)
class ExerciceMaison:
    ref: str
    titre: str
    capacite: str = "Exercices de l'application"
    capacite_code: str = ""
    uuid: str = "maison"


_TITRES = {
    "dependance_5": ["Calculer avec une formule", "Trouver la bonne formule", "Retrouver la grandeur de départ", "Dire ce qui dépend de quoi"],
    "reciproque_pythagore_4": ["Ce triangle est-il rectangle ?", "Placer l'angle droit"],
    "pyramides_4": ["Volume d'une pyramide ou d'un cône", "Retrouver la hauteur d'une pyramide"],
    "inequations_3": ["Tester un nombre", "Résoudre une inéquation", "Résoudre un problème avec une inéquation"],
    "parite": ["Paire, impaire, ou ni l'une ni l'autre ?", "Calculer l'image de l'opposé", "Variations et symétrie"],
    "echantillonnage": ["Calculer une fréquence observée", "Prévoir ce qu'on va observer", "Comprendre une simulation en Python", "Écart habituel et taille d'un échantillon"],
    "logique": ["Écrire la négation", "Réciproque et contraposée", "Compter avec « et », « ou »", "Trouver un contre-exemple"],
    "python_bases": ["Suivre des variables", "Suivre un if et un else", "Suivre une boucle for", "Suivre une boucle while", "Calculer avec une fonction"],
    "python_algos": ["Reste et multiples", "Chercher un seuil", "Nombre premier ou pas ?", "Encadrer une racine par balayage"],
    "probleme": ["Traduire par une équation", "Résoudre un problème", "Comparer deux situations"],
    "reciproque": ["Trouver l'évolution réciproque", "Retrouver le prix de départ"],
    "variations": ["Étudier un polynôme du second degré", "Étudier un polynôme du troisième degré", "Optimiser"],
    "python_listes": ["Lire une liste en compréhension", "Lire et remplir une liste", "Chercher un seuil avec une suite"],
    "recurrence": ["Écrire la propriété au rang suivant", "Majorer le terme suivant", "Initialiser, puis utiliser la formule", "Comprendre le raisonnement"],
    "fonctions_trigo": ["Dériver", "Parité, période, symétries", "Résoudre une équation", "Résoudre une inéquation"],
    "sommes_aleatoires": ["Espérance et variance de aX + b", "Somme et moyenne de variables indépendantes"],
    "algorithmes": ["Chercher un seuil", "Compter les tours d'une dichotomie", "Somme ou produit avec une boucle for", "Appliquer la méthode d'Euler"],
}
MAISON = {module: [ExerciceMaison(f"M-{module}-{i}", titre) for i, titre in enumerate(titres, 1)] for module, titres in _TITRES.items()}
PAR_REF = {e.ref: e for liste in MAISON.values() for e in liste}
