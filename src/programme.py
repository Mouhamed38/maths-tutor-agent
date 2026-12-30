"""Leçons des programmes de mathématiques, Seconde puis spécialité de la voie générale :
- Seconde : BO n° 14 du 2 avril 2026, en vigueur depuis la rentrée 2026 (avec les automatismes, tirés du cahier) ;
- Première : BO n° 14 du 2 avril 2026, en vigueur depuis la rentrée 2026 ;
- Terminale : BO spécial n° 8 du 25 juillet 2019, en vigueur jusqu'à l'été 2027 (le nouveau arrive à la rentrée 2027).

Contrairement aux leçons tirées des cahiers d'automatismes, elles n'ont pas de fiche Coopmaths :
leur contenu est écrit pour ce site, dans src/static/lecons/contenu/<module>.js.
Les exercices viennent de MathALÉA (codes de capacités, voies générale et technologique).
"""
import re
from dataclasses import dataclass


@dataclass(frozen=True)
class LeconProgramme:
    slug: str
    numero: int
    titre: str
    module: str
    partie: str
    capacites: str  # codes MathALÉA séparés par des virgules, dans l'ordre d'affichage
    refs: str  # expression régulière : ne garder que ces exercices
    niveau: str  # niveau MathALÉA : 2e, 1e, Terminale

    def garde(self, ref):
        return not self.refs or re.fullmatch(self.refs, ref) is not None


_SECONDE = [
    ("Nombres et calculs", [
        ("Les ensembles de nombres", "ensembles_nombres", "2N10,2N14", ""),
        ("Intervalles", "intervalles", "2N11,2N12", ""),
        ("Valeur absolue et distance", "valeur_absolue", "2N13", ""),
        ("Multiples, diviseurs et nombres premiers", "multiples", "2N20,2N21", ""),
        ("Racines carrées", "racines_carrees", "2N50,2N51", ""),
        ("Calculer avec des inégalités", "inegalites", "2L30", ""),
        ("Équations produit et quotient", "produit_nul", "2L22", ""),
    ]),
    ("Fonctions", [
        ("Fonctions et ensemble de définition", "domaine", "2F10,2F11,2F14,2F15,2F16,2F31", ""),
        ("Résoudre avec une courbe", "graphique", "2F32", ""),
        ("Fonctions carré, cube et valeur absolue", "carre_cube", "2F22", r"2F22-(?!5|flash[24]).*"),
        ("Fonctions inverse et racine carrée", "inverse_racine", "2F22", r"2F22-(?!2|flash[13]).*"),
        ("Fonctions paires et impaires", "parite", "", ""),
        ("Résoudre avec les fonctions de référence", "equations_reference", "2F23", ""),
        ("Variations et extremums", "variations_extremums", "2F40,2F41,2F42", ""),
        ("Variations et signe d'une fonction affine", "variations_affines", "2F21", ""),
        ("Tableaux de signes", "tableaux_signes", "2L31,2F33", ""),
    ]),
    ("Vecteurs et géométrie", [
        ("Découvrir les vecteurs", "vecteurs", "2G20,2G23", r"2G20.*|2G23-3"),
        ("Multiplier un vecteur, colinéarité", "colinearite", "2G21,2G23,2G24", r"2G21.*|2G23-2|2G24.*"),
        ("Coordonnées d'un vecteur", "coordonnees_vecteurs", "2G25,2G26", ""),
        ("Déterminant, alignement et parallélisme", "determinant", "2G27,2G33", ""),
        ("Distance et milieu dans un repère", "distance_milieu", "2G12", ""),
        ("Projeté orthogonal et triangle rectangle", "projete", "2G10,2G11", ""),
    ]),
    ("Droites du plan", [
        ("Équation réduite d'une droite", "droites_reduites", "2G31", ""),
        ("Vecteur directeur et équation cartésienne", "droites_cartesiennes", "2G32", ""),
        ("Systèmes et intersection de droites", "systemes", "2G34", ""),
    ]),
    ("Information chiffrée et statistiques", [
        ("Évolutions successives", "successives", "2I21", r"2I21-(?!2).*"),
        ("Évolution réciproque", "reciproque", "2I21", r"2I21-2"),
        ("Moyenne et écart-type", "ecart_type", "2S20", r"2S20-(10|12|flash2)"),
        ("Séries regroupées en classes", "classes", "2S20", r"2S20-[19]"),
        ("Tableaux croisés et fréquences", "tableaux_croises", "2S10,2S11", ""),
    ]),
    ("Probabilités", [
        ("Événements, réunion et intersection", "evenements", "2P10", ""),
        ("Probabilités conditionnelles et arbres", "conditionnelles", "2P20", ""),
        ("Échantillons et simulation", "echantillonnage", "", ""),
    ]),
    ("Logique et Python", [
        ("Ensembles et logique", "logique", "", ""),
        ("Débuter en Python", "python_bases", "", ""),
        ("Algorithmes de Seconde", "python_algos", "", ""),
    ]),
]

_PREMIERE = [
    ("Algèbre", [
        ("Découvrir les suites", "suites", "1AL10,1Tec-S10,1Tec-S11", r"(?!1Tec-S11-2).*"),
        ("Suites arithmétiques", "arithmetiques", "1Gen-E10,1Tec-S20,1Tec-S21", r"1Gen-E10.*|1Tec-S20-[1236]|1Tec-S21-[28]"),
        ("Suites géométriques", "geometriques", "1Gen-E20,1Tec-S20,1Tec-S21,1AL11", r"1Gen-E20-(?!5).*|1Tec-S20-[45]|1Tec-S21-([5679]|1[01])|1AL11-6"),
        ("Additionner les termes d'une suite", "sommes", "1AL11", r"1AL11-[789]"),
        ("Variations, limites et seuils d'une suite", "variations_suites", "1AL12,1AL13,1Tec-S22,1Gen-E12", ""),
        ("Paraboles et formes du second degré", "paraboles", "1AL20,1AL24,1Tec-F20", ""),
        ("Résoudre une équation du second degré", "racines", "1AL21,1AL22,1Tec-F21", ""),
        ("Signe d'un trinôme et inéquations", "signe_trinome", "1AL23,1Tec-F22", ""),
    ]),
    ("Analyse", [
        ("Nombre dérivé et tangente", "nombre_derive", "1AN10,1Tec-D10,1Tec-D11,1Tec-D12,1Gen-E30", ""),
        ("Calculer une dérivée", "derivees", "1AN11,1Tec-D20,1Gen-E31", ""),
        ("Dérivée, variations et optimisation", "variations", "1Tec-D21,1Gen-E32", ""),
        ("Fonction exponentielle", "exponentielle", "1AN30,1AN31,1AN32", ""),
        ("Cercle trigonométrique et radians", "cercle_trigo", "1AN40", ""),
        ("Cosinus et sinus d'un réel", "cosinus_sinus", "1AN41", ""),
    ]),
    ("Géométrie", [
        ("Produit scalaire", "produit_scalaire", "1G10", ""),
        ("Al-Kashi, angles et orthogonalité", "al_kashi", "1G11,1G12", ""),
        ("Droites, vecteur normal et projeté", "droites_normales", "1G20", ""),
        ("Équations de cercles et de paraboles", "cercles", "1G21", ""),
    ]),
    ("Probabilités", [
        ("Arbres et probabilités totales", "totales", "1P10,1P11,1P12,1Tec-P20,1Tec-P22,1Gen-P11,1Gen-I10", ""),
        ("Indépendance et épreuves répétées", "independance", "1P13,1Tec-P21,1Gen-P12", ""),
        ("Variables aléatoires", "variables_aleatoires", "1P20,1P21,1Tec-P40,1Tec-P41", ""),
    ]),
    ("Python", [
        ("Boucles, seuils et listes en Python", "python_listes", "1Tec-S11", r"1Tec-S11-2"),
    ]),
]

_TERMINALE = [
    ("Algèbre et géométrie", [
        ("Dénombrement", "denombrement", "TSG1", ""),
        ("Vecteurs et positions dans l'espace", "espace_vecteurs", "TSG2-1", ""),
        ("Orthogonalité et distances dans l'espace", "espace_scalaire", "TSG2-2", ""),
        ("Équations de droites et de plans", "espace_equations", "TSG2-3,TSG2-4", ""),
    ]),
    ("Suites", [
        ("Raisonnement par récurrence", "recurrence", "", ""),
        ("Limites de suites", "limites_suites", "TSA1-2", ""),
        ("Suites arithmético-géométriques et convergence", "arithmetico_geometriques", "TSA1-3,TSA1-4", ""),
    ]),
    ("Fonctions", [
        ("Limites de fonctions et asymptotes", "limites_fonctions", "TSA2-1,TSA2-2,TSA2-3", ""),
        ("Comparaisons et croissances comparées", "croissances", "TSA2-4", ""),
        ("Dériver une fonction composée", "composees", "TSA3-1,TSA3-2,TSA3-3", ""),
        ("Convexité et points d'inflexion", "convexite", "TSA3-4", ""),
        ("Continuité et valeurs intermédiaires", "continuite", "TSA4-3", ""),
        ("Logarithme : calculs et équations", "logarithme", "TSA5-1,TSA5-2", ""),
        ("Étudier la fonction logarithme", "etude_ln", "TSA5-3,TSA5-4", ""),
        ("Fonctions sinus et cosinus", "fonctions_trigo", "", ""),
    ]),
    ("Primitives et intégrales", [
        ("Primitives", "primitives", "TSA7-1", ""),
        ("Équations différentielles", "equations_differentielles", "TSA7-2", ""),
        ("Intégrales et aires", "integrales", "TSA8-1,TSA8-2", ""),
        ("Valeur moyenne et intégration par parties", "integration_parties", "TSA8-3,TSA8-4,TSA7-3", ""),
    ]),
    ("Probabilités", [
        ("Loi binomiale", "binomiale", "TSP1,TSP2-4", ""),
        ("Sommes de variables aléatoires", "sommes_aleatoires", "TSP3-1", ""),
        ("Concentration et loi des grands nombres", "concentration", "TSP4-1,TSP4-2", ""),
    ]),
    ("Python", [
        ("Algorithmes du programme", "algorithmes", "", ""),
    ]),
]

PROGRAMME = {}
for _prefixe, _niveau, _parties in (("2s", "2e", _SECONDE), ("1s", "1e", _PREMIERE), ("ts", "Terminale", _TERMINALE)):
    _n = 0
    for _partie, _liste in _parties:
        for _titre, _module, _codes, _refs in _liste:
            _n += 1
            _slug = f"{_prefixe}-{_n:02d}"
            PROGRAMME[_slug] = LeconProgramme(_slug, _n, _titre, _module, _partie, _codes, _refs, _niveau)

# Exercices du programme qui complètent les automatismes : niveau -> chapitre du cahier -> capacités en plus
COMPLEMENTS = {
    "1e": {
        "Fonctions affines": ["1Gen-E11", "1Tec-P12"],
        "Évolution réciproque": ["1Gen-E21"],
        "Fonctions images antécédents": ["1Tec-F10"],
        "Repérage": ["1Tec-P10"],
    },
    "2e": {
        "Proportions": ["2I10"],
        "Pourcentages": ["2I11", "2I12"],
        "Évolutions": ["2I20"],
        "Fractions": ["2N30", "2N31", "2N32", "2N33"],
        "Puissances": ["2N40", "2N41", "2N43", "2N44"],
        "Différentes écritures": ["2N42"],
        "Littéral élémentaire": ["2L10", "2L14"],
        "Développer, factoriser": ["2L11", "2L12", "2L13"],
        "Equations": ["2L20", "2L21"],
        "Fonctions images antécédents": ["2F12", "2F13"],
        "Courbe": ["2F30"],
        "Statistiques Calculer": ["2S20"],
    },
}
