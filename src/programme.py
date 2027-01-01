"""Leçons des programmes de mathématiques, du collège à la spécialité de la voie générale :
- 6e : BO n° 16 du 17 avril 2025 ; 5e : BO n° 10 du 5 mars 2026 ;
- 4e et 3e : programme de cycle 4 de 2020, remplacé en 4e à la rentrée 2027 et en 3e à la rentrée 2028 ;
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


_SIXIEME = [
    ("Nombres et calculs", [
        ("Les grands nombres entiers", "entiers_6", "6N0B,6N1A,6N1C", r"6N0B.*|6N1C.*|6N1A-(2|5|flash).*"),
        ("Les nombres décimaux", "decimaux_6", "6N1A,6N1B,6N1D,6N1F,6N2autoB,6AutoN1,6AutoN2,6AutoN3", r"6AutoN.*|6N1A|6N1A-[13467]|6N1[BDF].*|6N2autoB.*"),
        ("Repérer, comparer et arrondir", "comparer_6", "6N1G,6N1H,6N1I,6N1J,6N1K,6N1L,6N1M", ""),
        ("Additionner et soustraire des décimaux", "additions_6", "6N2A", ""),
        ("Multiplier et diviser par 10, 100, 1 000", "dix_6", "6N2autoC,6N2autoD,6N2B,6N2C,6AutoN4", ""),
        ("Multiplier des décimaux", "produits_6", "6N0A,6N2D,6N2E,6N2F,6N2G", ""),
        ("Division euclidienne et multiples", "euclidienne_6", "6N2J,6N2K,6N3autoD", ""),
        ("Division décimale", "divisions_6", "6N2H,6N2I", ""),
        ("Résoudre des problèmes", "problemes_6", "6N5", ""),
        ("Motifs et nombres cachés", "motifs_6", "6N4A,6N4B", ""),
    ]),
    ("Fractions", [
        ("Comprendre les fractions", "fractions_6", "6N3autoA,6N3A,6N3B,6N3C,6N3D,6N3F,6AutoF1", ""),
        ("Fractions égales, comparer", "fractions_egales_6", "6N3autoB,6N3autoC,6N3H,6N3I,6N3J,6AutoF2", ""),
        ("Calculer avec des fractions", "calcul_fractions_6", "6N3K,6N3L,6N3M,6N3N,6AutoF3", ""),
        ("Fraction d'un nombre et pourcentages", "pourcentages_6", "6N3autoE,6N3G,6N1E,6N3O,6N3P,6N3Q", ""),
    ]),
    ("Grandeurs et mesures", [
        ("Longueurs et périmètres", "perimetres_6", "6M1autoA,6M1autoC,6M1autoE,6M1C,6M1D,6M1E,6AutoL1,6AutoL2,6AutoL3", ""),
        ("Aires", "aires_6", "6M2autoA,6M2autoB,6M2autoC,6M2autoD,6M2autoE,6M2A,6M2B,6M2C,6AutoA1,6AutoA2", ""),
        ("Solides et volumes", "volumes_6", "6G8autoA,6G8A,6M3A,6M3B,6M3C,6AutoE1", ""),
        ("Durées et horaires", "durees_6", "6M4autoA,6M4autoB,6M4autoC,6M4autoD,6M4autoE,6M4A,6M4B,6M4C,6AutoT1", ""),
    ]),
    ("Géométrie", [
        ("Points, droites et cercles", "cercles_6", "6G0,6G1autoA,6G1autoB,6G1A,6G2A,6G2B,6G2C,6AutoG1,6AutoG2", ""),
        ("Angles et bissectrice", "angles_6", "6G4A,6G4B,6G5A", ""),
        ("Symétrie axiale et médiatrice", "symetrie_6", "6G1autoC,6G7A,6G7B,6G3B,6G3C,6AutoG3", ""),
        ("Triangles", "triangles_6", "6G6A,6G6C,6G6D", ""),
    ]),
    ("Proportions et données", [
        ("Proportionnalité", "proportions_6", "6P3autoA,6P3autoB,6P3B,6P3C,6P3D,6P3E,6AutoP1,6AutoP2", ""),
        ("Tableaux et diagrammes", "donnees_6", "6P1autoA,6AutoS1", ""),
        ("Probabilités", "hasard_6", "6P2A,6P2B", ""),
    ]),
    ("Programmer", [
        ("Premiers programmes", "scratch_6", "6I1B,6I1D", ""),
    ]),
]

_CINQUIEME = [
    ("Nombres et calculs", [
        ("Enchaîner des opérations", "priorites_5", "5N1A,5N1B,5N1C,5N1D,5N1E,5N1F,5N1G,5N1autoF,5N1autoD,5N1autoE,5N2autoA", ""),
        ("Multiples, diviseurs et nombres premiers", "premiers_5", "5N1autoA,5N1autoB,5N1autoC,5N1I,5N1J,5N1L,5N3autoA", ""),
        ("Découvrir les nombres relatifs", "relatifs_5", "5N2A,5N2B,5N2C,5N2E,5N2F", ""),
        ("Additionner et soustraire des relatifs", "somme_relatifs_5", "5N2G,5N2H,5N2I,5N2K,5N2L", ""),
        ("Comparer et additionner des fractions", "fractions_5", "5N3autoE,5N3autoF,5N3autoG,5N3autoH,5N3autoK,5N3A,5N3B,5N3C,5N3autoB,5N3autoD,5N3autoI", ""),
        ("Carrés, cubes et puissances", "carres_5", "5N4B,5N4C,5N4E,5N4autoB,5N4autoA", ""),
    ]),
    ("Calcul littéral", [
        ("Écrire et calculer avec des lettres", "lettres_5", "5N5autoA,5N5autoB,5N5autoC,5N5A,5N5B,5N5C,5N5D,5N5I", ""),
        ("Distributivité : développer, réduire", "distributivite_5", "5N1H,5N5F", ""),
        ("Premières équations", "equations_5", "5N2autoB,5N3autoC,5N5autoD", ""),
    ]),
    ("Géométrie", [
        ("Se repérer sur une droite et dans le plan", "reperage_5", "5G1autoA,5G1autoB,5G1A,5G1B", ""),
        ("Solides, patrons et volumes", "solides_5", "5G2autoB,5G2autoC,5G2autoD,5G2B,5G2C,5G2D,5G2E", ""),
        ("Symétrie centrale", "centrale_5", "5G3autoA,5G3A,5G3B", ""),
        ("Angles et droites parallèles", "angles_5", "5G4autoA,5G4autoB,5G4A", ""),
        ("Triangles : angles et construction", "triangles_5", "5G5autoA,5G5autoB,5G5B", ""),
        ("Hauteurs, médianes et aire du triangle", "hauteurs_5", "5G5D,5G5E,5G5G", ""),
        ("Parallélogrammes", "parallelogrammes_5", "5G6B,5G6C,5G6D,5G6F,5G6G", ""),
    ]),
    ("Données et probabilités", [
        ("Effectifs, fréquences et moyenne", "statistiques_5", "5D1A,5D1B,5D1C,5D1D,5D1F", ""),
        ("Probabilités", "probabilites_5", "5D2A,5D2autoB,5D2autoC", ""),
    ]),
    ("Proportionnalité et fonctions", [
        ("Proportionnalité et pourcentages", "proportions_5", "5P1autoB,5N3autoJ,5P1A,5P1B,5P1C,5P1D,5P1E,5P1F", ""),
        ("Une grandeur en fonction d'une autre", "dependance_5", "", ""),
    ]),
    ("Programmer", [
        ("Programmes et boucles", "scratch_5", "5I1C,5I1D,5I1E,5I1F,5I1G", ""),
    ]),
]

_QUATRIEME = [
    ("Nombres et calculs", [
        ("Multiplier et diviser des relatifs", "produit_relatifs_4", "4C10,4C11", ""),
        ("Nombres premiers et fractions irréductibles", "premiers_4", "4A10,4A11,4A12,4C24", ""),
        ("Additionner et comparer des fractions", "somme_fractions_4", "4C20,4C21,4C2Q", r"4C2[01].*|4C2QCM-0[146]"),
        ("Multiplier et diviser des fractions", "produit_fractions_4", "4C22,4C23,4C25", ""),
        ("Puissances d'un nombre", "puissances_4", "4C33,4C34,4C35,4C37", ""),
        ("Puissances de 10 et notation scientifique", "scientifique_4", "4C30,4C32,4C36", ""),
    ]),
    ("Calcul littéral", [
        ("Développer, factoriser, réduire", "litteral_4", "4L10,4L11,4L16,4L2", r"4L1.*|4L2[123].*"),
        ("Résoudre une équation", "equations_4", "4L15,4L2,4L13", r"4L1.*|4L2[04].*"),
    ]),
    ("Géométrie", [
        ("Théorème de Pythagore", "pythagore_4", "4G20,4G22", ""),
        ("Réciproque de Pythagore", "reciproque_pythagore_4", "4G21", ""),
        ("Théorème de Thalès dans le triangle", "thales_4", "4G30,4G31", ""),
        ("Cosinus d'un angle", "cosinus_4", "4G40,4G41", ""),
        ("Translation", "translation_4", "4G10,4G11,4G12,4G1Q", ""),
        ("Pyramides et cônes", "pyramides_4", "4G53", ""),
    ]),
    ("Proportionnalité et fonctions", [
        ("Proportionnalité, vitesse et ratios", "proportions_4", "4P10,4P12,4P16,4P1Q,4C2Q", r"4P.*|4C2QCM-0[35]"),
        ("Une grandeur dépend d'une autre", "dependance_4", "4F11,4F12", ""),
    ]),
    ("Données et probabilités", [
        ("Moyenne, médiane et étendue", "mediane_4", "4S11", ""),
        ("Probabilités", "probabilites_4", "4S20", ""),
    ]),
    ("Programmer", [
        ("Conditions et variables", "scratch_4", "4I1", ""),
    ]),
]

_TROISIEME = [
    ("Nombres et calculs", [
        ("Arithmétique", "arithmetique_3", "3A10,3A11,3A12,3A13,3A1Q", ""),
        ("Puissances", "puissances", "3C1,QCM", r"3C1.*"),
    ]),
    ("Calcul littéral", [
        ("Développer et réduire", "developper_3", "3L1,QCM", r"3L10.*|3L11(-(0|1|1b|2|3|3b|5|7|10|16|17))?|3L12-1|3L1QCM-(03|07|10)"),
        ("Factoriser", "factoriser_3", "3L1,QCM", r"3L11-[46]|3L12|3L12-[234]|3L1QCM-0[456]"),
        ("Équations et produit nul", "equations_3", "3L1,QCM", r"3L1[345].*|3L1QCM-0[1289]"),
        ("Inéquations", "inequations_3", "", ""),
    ]),
    ("Fonctions et proportionnalité", [
        ("Découvrir les fonctions", "fonctions_3", "3F10,3F12,3F13,3F14,3F1Q", ""),
        ("Fonctions linéaires et affines", "affines_3", "3F20,3F21,3F23,3F2Q", ""),
        ("Pourcentages d'évolution", "evolutions", "3P10,3P1Q", r"3P10.*|3P1QCM-1"),
        ("Vitesse et grandeurs composées", "grandeurs_3", "3P11,3P1Q", r"3P11.*|3P1QCM-2"),
    ]),
    ("Géométrie", [
        ("Théorème de Thalès et réciproque", "thales_3", "3G20,3G21,3G2Q", ""),
        ("Triangles égaux et semblables", "semblables_3", "3G22,3G23,3G24", ""),
        ("Trigonométrie", "trigonometrie_3", "3G30,3G31,3G32,3G3Q", ""),
        ("Rotations et homothéties", "homotheties_3", "3G10,3G12,3G13,3G1Q", ""),
        ("Sphères, boules et sections", "espace_3", "3G40,3G42,3G43,3G44,3G4Q", ""),
    ]),
    ("Données et probabilités", [
        ("Comparer des séries statistiques", "statistiques_3", "3S12,3S14,3S1Q", ""),
        ("Probabilités", "probabilites_3", "3S20,3S2Q", ""),
    ]),
    ("Programmer", [
        ("Programmes et conditions", "scratch_3", "3I1", ""),
    ]),
    ("Brevet", [
        ("Réussir les automatismes du brevet", "brevet_3", "3Auto,3AutoDNB,3AutoF01,3AutoG01,3AutoG02,3AutoG03,3AutoG04,3AutoG05,3AutoG07,3AutoG08,3AutoG11,3AutoG12,3AutoG13,3AutoI01,3AutoL01,3AutoL02,3AutoL03,3AutoL04,3AutoM01,3AutoM02,3AutoM03,3AutoM04,3AutoM05,3AutoM06,3AutoM07,3AutoN01,3AutoN02,3AutoN03,3AutoN04,3AutoN05,3AutoN06,3AutoN07,3AutoN08,3AutoN09,3AutoN10,3AutoN14,3AutoN15,3AutoP01,3AutoP02,3AutoP03,3AutoP04,3AutoS01,3AutoS02,3AutoS03", ""),
    ]),
]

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
for _prefixe, _niveau, _parties in (("6s", "6e", _SIXIEME), ("5s", "5e", _CINQUIEME), ("4s", "4e", _QUATRIEME),
                                     ("3s", "3e", _TROISIEME), ("2s", "2e", _SECONDE), ("1s", "1e", _PREMIERE), ("ts", "Terminale", _TERMINALE)):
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
