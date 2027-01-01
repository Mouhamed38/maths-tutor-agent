import { E, choix, nombre, but, tri, paires, pas, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, O, DOUX, ENCRE, plus, axe } from "./outils.js";


const mach = ["libre", { w: 360, h: 120, init: { x: 2 }, curseurs: { x: { nom: "$x$", min: -4, max: 6 } }, dessine: (sc, s, x) => { sc.rect(110, 20, 140, 76, V, { rx: 12, opacity: .35, stroke: V, "stroke-width": 2 }); sc.txt(180, 50, "fonction f", ENCRE, { "font-weight": 700 }); sc.txt(180, 76, "x² − 3", O, { "font-weight": 700, "font-size": 18 }); sc.txt(50, 68, fr(s.x), B, { "font-weight": 700, "font-size": 26 }); sc.txt(90, 66, "→", DOUX, { "font-size": 20 }); sc.txt(270, 66, "→", DOUX, { "font-size": 20 }); sc.txt(315, 68, fr(s.x * s.x - 3), O, { "font-weight": 700, "font-size": 26 }); sc.txt(50, 105, "antécédent", B, { "font-size": 12 }); sc.txt(315, 105, "image", O, { "font-size": 12 }); x.lire(`$f(${s.x}) = ${s.x < 0 ? `(${s.x})` : s.x}^2 - 3 = ${s.x * s.x - 3}$`); } }];
const g = (x) => x * x / 2 - 2;
const courbe = (p = {}) => ["repere", { x: [-5, 5], y: [-4, 8], h: 300, courbes: [{ f: g, dom: [-4, 4] }], points: [{ nom: "M", x: 0, sur: g, axe: "x", dom: [-4, 4] }], plus: (d, s) => { const a = s.M.x, b = g(a); d.seg(a, 0, a, b, B, { "stroke-dasharray": "4 4", "stroke-width": 2 }); d.seg(0, b, a, b, O, { "stroke-dasharray": "4 4", "stroke-width": 2 }); }, lecture: (s) => `$f(${fr(s.M.x)}) = ${fr(g(s.M.x))}$ : l'image de ${fr(s.M.x)} est ${fr(g(s.M.x))}`, ...p }];

export const intro = {
  pourquoi: "Tu as déjà utilisé des fonctions sans le savoir : un programme de calcul, une courbe de température, le prix de l'essence. Une fonction, c'est juste une machine : un nombre entre, un nombre sort. Il reste à apprendre son langage.",
  savoir: ["lire et écrire $f(x)$ ;", "calculer une image ;", "trouver un antécédent ;", "lire images et antécédents sur une courbe."],
  avant: ["Remplacer $x$ par un nombre, même négatif : $(-3)^2 = 9$.", "Lire des coordonnées : $x$ d'abord, $y$ ensuite."],
};
export const etapes = [
  ...partie("1. La machine et son langage", [
    { titre: "Un nombre entre, un nombre sort", ...E("Cette machine s'appelle $f$. Elle met au carré, puis enlève 3.", mach, but("Fais sortir le nombre **13**.", (s) => s.x === 4, { x: 4 }, "$4^2 - 3 = 13$. On dit : l'**image** de 4 est 13, et 4 est un **antécédent** de 13.")) },
    cours("Le vocabulaire", "$f(4) = 13$ se lit « **f de 4 égale 13** ».\n\nEntre parenthèses : ce qui **entre**, l'**antécédent**.\n\nAprès le signe égal : ce qui **sort**, l'**image**.\n\nLa machine s'écrit $f(x) = x^2 - 3$, ou $f : x \\mapsto x^2 - 3$ (« f est la fonction qui à x associe x au carré moins 3 »).\n\nAttention, $f(4)$ n'est **pas** une multiplication."),
    { titre: "Qui est qui ?", ...E("On sait que $g(2) = 7$.", null, tri("Vrai ou faux ?", ["Vrai", "Faux"], [["L'image de 2 est 7", 0], ["L'image de 7 est 2", 1], ["2 est un antécédent de 7", 0], ["Le point (2 ; 7) est sur la courbe de g", 0]], "Le mot **anté**cédent veut dire « avant » : il entre dans la machine.")) },
  ]),
  ...partie("2. Calculer", [
    { titre: "Une image", ...E("$f(x) = 2x^2 - 5x + 1$. On cherche l'image de $-3$.", null, pas("Calcule $f(-3)$.", [["Remplacer", [["$2 \\times (-3)^2 - 5 \\times (-3) + 1$", true], ["$2 \\times -3^2 - 5 - 3 + 1$", false, "Mets $-3$ entre parenthèses, et n'oublie pas les ×."]], "Chaque $x$ devient $-3$."], ["Le carré", [["$2 \\times 9 + 15 + 1$", true], ["$2 \\times (-9) - 15 + 1$", false, "$(-3)^2 = 9$ et $-5 \\times (-3) = +15$."]], "Calcule les morceaux."], ["Terminer", [["34", true], ["33", false, "$18 + 15 + 1$."]], "Additionne."]], "$f(-3) = 34$", "")) },
    { titre: "Un antécédent", ...E("$h(x) = 4x - 7$. On cherche l'antécédent de 21 : quel nombre faut-il faire entrer pour que 21 sorte ?", null, nombre("Quel est l'antécédent de 21 ?", 7, "On résout $4x - 7 = 21$ : $4x = 28$, donc $x = 7$.", { i: "Écris l'équation $4x - 7 = 21$." })) },
    cours("Une image, mais parfois plusieurs antécédents", "Un nombre a **une seule** image : la machine donne toujours le même résultat.\n\nMais un nombre peut avoir plusieurs antécédents, un seul, ou aucun.\n\nAvec $f(x) = x^2$ : 9 a deux antécédents, 3 et $-3$. Et $-4$ n'en a aucun."),
  ]),
  ...partie("3. Sur une courbe", [
    { titre: "Lire une image", ...E("Tous les points de la courbe ont pour coordonnées $(x\\ ;\\ f(x))$. Déplace M.", courbe(), but("Montre l'image de **4**.", (s) => s.M.x === 4, { M: { x: 4, y: 6 } }, "On part de 4 sur l'axe horizontal, on monte jusqu'à la courbe, on lit 6 sur l'axe vertical. $f(4) = 6$.")) },
    { titre: "Lire des antécédents", ...E("Même courbe. Cette fois, on part de l'axe **vertical**.", courbe(), choix("Quels sont les antécédents de 0 ?", ["$-2$ et $2$", "$-2$ seulement", "0", "Aucun"], 0, "La courbe coupe la hauteur 0 en deux points.", { 3: "Cherche où la courbe traverse l'axe horizontal.", 2: "$-2$ est l'image de 0. Ce n'est pas la question." })) },
    { titre: "Dans un tableau", ...E("$x$ : $-1$, 0, 2, 5\n\n$f(x)$ : 3, 1, 3, 8", null, paires("Associe.", [["L'image de 0", "1"], ["Un antécédent de 8", "5"], ["Les antécédents de 3", "$-1$ et 2"], ["$f(5)$", "8"]], "Ligne du haut : ce qui entre. Ligne du bas : ce qui sort.")) },
  ]),
];
export const defi = [E("**Défi.** $f(x) = (x - 3)(x + 5)$.", null, choix("Quels sont les antécédents de 0 ?", ["3 et $-5$", "$-3$ et 5", "$-15$", "Aucun"], 0, "On résout $(x - 3)(x + 5) = 0$ : un produit nul. $x = 3$ ou $x = -5$.", { 2: "$-15$ est l'**image** de 0." }))];
export const fiche = {
  idee: "Une fonction est une machine : à chaque nombre qui entre, elle associe un seul nombre qui sort.",
  cours: [["Notation", "$f(2) = 7$ : l'image de 2 est 7, et 2 est un antécédent de 7."], ["Courbe", "L'ensemble des points $(x\\ ;\\ f(x))$."], ["Nombre de réponses", "Une seule image. Zéro, un ou plusieurs antécédents."]],
  methodes: [["Calculer une image", ["Remplace chaque $x$ par le nombre, entre parenthèses.", "Calcule en respectant les priorités."], "$f(-3) = 2 \\times (-3)^2 - 5 \\times (-3) + 1 = 34$"], ["Trouver un antécédent de $k$", ["Écris l'équation $f(x) = k$.", "Résous."], "$4x - 7 = 21$ : $x = 7$"], ["Lire sur une courbe", ["Image : pars de l'axe horizontal.", "Antécédents : pars de l'axe vertical."], ""]],
  pieges: [["Lire $f(4)$ comme $f \\times 4$.", "C'est « f de 4 »."], ["Échanger image et antécédent.", "L'antécédent entre, l'image sort."], ["Oublier des parenthèses.", "$(-3)^2 = 9$"]],
  test: [["$f(x) = 3x + 1$ : $f(2)$ ?", "7"], ["Antécédent de 10 par cette fonction ?", "3"], ["$f(0) = 4$ : quel point sur la courbe ?", "(0 ; 4)"]],
};
export const cartes = [
  formule("$f(2) = 7$ : deux phrases avec « image » et « antécédent »", "L'image de 2 est 7\n2 est un antécédent de 7"),
  methode("Calculer l'image d'un nombre", ["Je remplace $x$ par le nombre entre parenthèses", "Je calcule"]),
  methode("Trouver un antécédent de 21", ["J'écris $f(x) = 21$", "Je résous l'équation"]),
  methode("Lire sur une courbe", ["Image : je pars de l'axe horizontal", "Antécédent : je pars de l'axe vertical, et je cherche tous les points"]),
  formule("Combien d'images ? combien d'antécédents ?", "Une seule image\nZéro, un ou plusieurs antécédents"),
];
export const retenir = ["L'antécédent entre, l'image sort.", "Image : je calcule. Antécédent : je résous.", "Une seule image, parfois plusieurs antécédents."];
export const labo = courbe();
