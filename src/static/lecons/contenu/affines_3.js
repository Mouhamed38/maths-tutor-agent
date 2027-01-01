import { r, E, choix, nombre, but, tri, ordre, pas, partie, cours, formule, methode } from "../dsl.js";
import { V, B, G, O, DOUX, TRAIT, lin, plus } from "./outils.js";


const dr = (p = {}) => ["repere", { x: [-5, 6], y: [-6, 8], h: 310, init: { a: 1, b: 2 }, curseurs: { a: { nom: "$a$", min: -3, max: 3 }, b: { nom: "$b$", min: -4, max: 5 } }, courbes: [{ f: (x, s) => s.a * x + s.b }], plus: (d, s) => { d.pt(0, s.b, "b", G); d.seg(0, s.b, 1, s.b, B, { "stroke-width": 3 }); d.seg(1, s.b, 1, s.b + s.a, O, { "stroke-width": 3 }); }, lecture: (s) => `$f(x) = ${lin(s.a, s.b) || 0}$`, ...p }];
const taxi = ["libre", { w: 360, h: 210, init: { x: 0 }, curseurs: { x: { nom: "Kilomètres", min: 0, max: 10 } }, dessine: (sc, s, x) => { const X = (v) => 40 + 30 * v, Y = (v) => 185 - 6.5 * v; for (let v = 0; v <= 25; v += 5) { sc.seg(40, Y(v), 340, Y(v), TRAIT); sc.txt(25, Y(v) + 4, v, DOUX, { "font-size": 11 }); } for (let i = 0; i <= 10; i++) sc.txt(X(i), 203, i, DOUX, { "font-size": 11 }); sc.seg(X(0), Y(0), X(10), Y(20), B, { "stroke-width": 2.5 }); sc.seg(X(0), Y(5), X(10), Y(25), V, { "stroke-width": 2.5 }); sc.rond(X(s.x), Y(2 * s.x), 6, B); sc.rond(X(s.x), Y(2 * s.x + 5), 6, O); sc.seg(X(s.x), Y(2 * s.x), X(s.x), Y(2 * s.x + 5), G, { "stroke-dasharray": "4 3", "stroke-width": 2 }); x.lire(`Bus (bleu) : $2 \\times ${s.x} = ${2 * s.x}$ €<br>Taxi (violet) : $2 \\times ${s.x} + 5 = ${2 * s.x + 5}$ €`); } }];

export const intro = {
  pourquoi: "Un taxi : 5 € au départ, puis 2 € par kilomètre. Un forfait, une facture, une bougie qui fond : ces situations avancent toujours **au même rythme**. Leur courbe est une droite, et deux nombres suffisent à tout dire.",
  savoir: ["reconnaître une fonction linéaire ou affine ;", "comprendre $a$ et $b$ ;", "tracer la droite ;", "retrouver l'expression."],
  avant: ["$f(4)$ : l'image de 4.", "Proportionnalité."],
};
export const etapes = [
  ...partie("1. Deux sortes de prix", [
    { titre: "Le bus et le taxi", ...E("Bus : 2 € par kilomètre. Taxi : 5 € de prise en charge, puis 2 € par kilomètre.", taxi, but("Va jusqu'au trajet où le taxi coûte **19 €**.", (s) => s.x === 7, { x: 7 }, "$2 \\times 7 + 5 = 19$. Les deux droites montent pareil, mais le taxi part de plus haut : 5 € tout le temps en plus.")) },
    cours("Linéaire ou affine", "**Linéaire** : $f(x) = ax$. Exemple : le bus, $f(x) = 2x$. C'est la proportionnalité. La droite passe par l'**origine**.\n\n**Affine** : $f(x) = ax + b$. Exemple : le taxi, $f(x) = 2x + 5$.\n\n$b$ est la valeur **au départ**, quand $x = 0$."),
    { titre: "Reconnaître", ...E("", null, tri("Range ces fonctions.", ["Linéaire", "Affine, pas linéaire", "Ni l'une ni l'autre"], [["$f(x) = -4x$", 0], ["$f(x) = 3x - 1$", 1], ["$f(x) = x^2 + 2$", 2], ["$f(x) = 7 - x$", 1]], "$7 - x$, c'est $-1 \\times x + 7$. Avec un $x^2$, ce n'est plus une droite.")) },
  ]),
  ...partie("2. La droite", [
    { titre: "À quoi servent $a$ et $b$ ?", ...E("La droite coupe l'axe vertical en $b$ (point vert). Quand on avance de **1**, on monte de $a$ (trait orange).", dr(), but("Affiche la droite de $f(x) = -2x + 3$.", (s) => s.a === -2 && s.b === 3, { a: -2, b: 3 }, "$a$ est négatif : la droite **descend** de 2 à chaque pas.")) },
    cours("Les deux noms", "$a$ s'appelle le **coefficient directeur** : la pente. Positif, la droite monte. Négatif, elle descend. Zéro, elle est horizontale.\n\n$b$ s'appelle l'**ordonnée à l'origine** : la hauteur à laquelle la droite coupe l'axe vertical."),
    { titre: "Tracer", ...E("Pour tracer une droite, deux points suffisent.", null, ordre("Comment tracer la droite de $f(x) = 2x - 1$ ?", ["Choisir deux valeurs de $x$, par exemple 0 et 3", "Calculer $f(0) = -1$ et $f(3) = 5$", "Placer les points (0 ; -1) et (3 ; 5)", "Tracer la droite à la règle"], ["Placer les points (-1 ; 0) et (5 ; 3)"], "$x$ d'abord, image ensuite. Un troisième point permet de vérifier.")) },
  ]),
  ...partie("3. Retrouver l'expression", [
    { titre: "Sur un graphique", ...E("Une droite coupe l'axe vertical à la hauteur 1. Quand on avance de 1, elle monte de 3.", dr({ init: { a: 1, b: 0 } }), but("Affiche cette droite.", (s) => s.a === 3 && s.b === 1, { a: 3, b: 1 }, "$b = 1$ et $a = 3$ : $f(x) = 3x + 1$.")) },
    { titre: "Avec deux points", ...E("Une droite passe par $(1\\ ;\\ 4)$ et $(3\\ ;\\ 10)$.", null, pas("Trouve son expression.", [["Calculer $a$", [["$\\dfrac{10 - 4}{3 - 1} = 3$", true], ["$\\dfrac{3 - 1}{10 - 4} = \\dfrac{1}{3}$", false, "De combien monte-t-on **quand on avance** ? Vertical sur horizontal."]], "On avance de 2, on monte de 6."], ["Calculer $b$", [["$4 = 3 \\times 1 + b$, donc $b = 1$", true], ["$b = 4$", false, "4 est la hauteur en $x = 1$, pas en 0."]], "Utilise le premier point."]], "$f(x) = 3x + 1$", "Vérifie avec l'autre point : $3 \\times 3 + 1 = 10$.")) },
    { titre: "Pourcentages", ...E("Baisser un prix de 20 %, c'est garder 80 % : on multiplie par 0,8.", null, choix("Quelle fonction donne le nouveau prix ?", ["$f(x) = 0,8x$", "$f(x) = x - 20$", "$f(x) = 1,2x$"], 0, "C'est une fonction **linéaire**.", { 1: "20 %, ce n'est pas 20 €." })) },
  ]),
];
export const defi = [E("**Défi.** Une bougie de 20 cm fond de 2 cm par heure. Une autre, de 14 cm, fond de 1 cm par heure.", null, nombre("Au bout de combien d'heures ont-elles la même hauteur ?", 6, "$20 - 2x = 14 - x$, donc $6 = x$. Elles mesurent alors 8 cm.", { u: "h" }))];
export const fiche = {
  idee: "Une fonction affine avance toujours au même rythme : sa courbe est une droite.",
  cours: [["Linéaire", "$f(x) = ax$ : proportionnalité, droite par l'origine."], ["Affine", "$f(x) = ax + b$"], ["Coefficient directeur $a$", "De combien on monte quand $x$ augmente de 1."], ["Ordonnée à l'origine $b$", "$b = f(0)$"]],
  methodes: [["Tracer la droite", ["Calcule deux images.", "Place les deux points.", "Trace, puis vérifie avec un troisième."], "$f(x) = 2x - 1$ : (0 ; -1) et (3 ; 5)"], ["Retrouver $f(x)$", [r`$a = \dfrac{\text{ce qu'on monte}}{\text{ce qu'on avance}}$`, "$b$ : avec un des points."], "(1 ; 4) et (3 ; 10) : $3x + 1$"]],
  pieges: [["Calculer $a$ à l'envers.", "Vertical sur horizontal."], ["Dire qu'une fonction affine est toujours proportionnelle.", "Seulement si $b = 0$."]],
  test: [["$f(x) = 5x - 2$ : $b$ ?", "$-2$"], ["Droite qui descend : signe de $a$ ?", "Négatif"], ["+ 15 % : quelle fonction ?", "$f(x) = 1,15x$"]],
};
export const cartes = [
  formule("Fonction linéaire et fonction affine", "Linéaire : $f(x) = ax$\nAffine : $f(x) = ax + b$"),
  formule("Que représentent $a$ et $b$ sur la droite ?", "$a$ : la pente (coefficient directeur)\n$b$ : la hauteur en $x = 0$ (ordonnée à l'origine)"),
  formule("Coefficient directeur avec deux points", r`$a = \dfrac{f(x_2) - f(x_1)}{x_2 - x_1}$`),
  methode("Tracer une fonction affine", ["Je calcule deux images", "Je place les deux points", "Je trace la droite"]),
  methode("Retrouver $f(x) = ax + b$ avec deux points", ["Je calcule $a$", "Je remplace avec un point pour trouver $b$", "Je vérifie avec l'autre point"]),
];
export const retenir = ["$b$ : le départ. $a$ : le rythme.", "Linéaire = proportionnel = passe par l'origine.", "Deux points suffisent pour tracer."];
export const labo = dr();
