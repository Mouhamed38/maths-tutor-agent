"""Leçons du programme de spécialité de Première générale (BO n° 14 du 2 avril 2026, rentrée 2026).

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
    refs: str = ""  # expression régulière : ne garder que ces exercices
    niveau: str = "1e"

    def garde(self, ref):
        return not self.refs or re.fullmatch(self.refs, ref) is not None


_LECONS = [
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

PROGRAMME = {}
for _partie, _liste in _LECONS:
    for _titre, _module, _codes, _refs in _liste:
        _n = len(PROGRAMME) + 1
        PROGRAMME[f"1s-{_n:02d}"] = LeconProgramme(f"1s-{_n:02d}", _n, _titre, _module, _partie, _codes, _refs)

# Exercices de Première qui complètent les automatismes : chapitre du cahier -> capacités en plus
COMPLEMENTS = {
    "Fonctions affines": ["1Gen-E11", "1Tec-P12"],
    "Évolution réciproque": ["1Gen-E21"],
    "Fonctions images antécédents": ["1Tec-F10"],
    "Repérage": ["1Tec-P10"],
}
