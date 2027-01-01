import { r, E, nombre, but, tri, pas, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { B, G, O, DOUX } from "./outils.js";


const fl = (p = {}) => ["libre", { w: 360, h: 90, init: { b: 0, s: 0, e: 0 }, curseurs: { b: { nom: "Limite", min: -5, max: 5 } }, boutons: [["Vers la gauche / la droite", (s) => { s.s = 1 - s.s; }], ["Limite comprise / exclue", (s) => { s.e = 1 - s.e; }]], dessine: (sc, s, x) => { const X = (v) => 180 + 27 * v; sc.seg(10, 45, 350, 45, DOUX, { "stroke-width": 2 }); for (let i = -6; i <= 6; i++) { sc.seg(X(i), 40, X(i), 50, DOUX); sc.txt(X(i), 70, i, DOUX, { "font-size": 11 }); } sc.seg(X(s.b), 45, s.s ? 350 : 10, 45, G, { "stroke-width": 7 }); sc.rond(X(s.b), 45, 8, s.e ? "#171a2e" : G, { stroke: G, "stroke-width": 3 }); x.lire(`$x ${s.s ? (s.e ? ">" : "\\geqslant") : (s.e ? "<" : "\\leqslant")} ${s.b}$`); }, ...p }];
const mult = ["libre", { w: 360, h: 120, init: { k: 1 }, curseurs: { k: { nom: "On multiplie par", min: -3, max: 3 } }, dessine: (sc, s, x) => { const X = (v) => 180 + 15 * v; [[2, 5, 30, 1], [2 * s.k, 5 * s.k, 88, 0]].forEach(([a, b, y, t]) => { sc.seg(20, y, 340, y, DOUX); for (let i = -10; i <= 10; i++) { sc.seg(X(i), y - 3, X(i), y + 3, DOUX); } for (let i = -2; i <= 2; i++) sc.txt(X(5 * i), y + 20, 5 * i, DOUX, { "font-size": 10 }); for (const [v, c] of [[a, B], [b, O]]) if (Math.abs(v) <= 10.5) sc.rond(X(v), y, 8, c); else sc.txt(v > 0 ? 345 : 15, y - 8, fr(v), c, { "font-weight": 700, "font-size": 13 }); }); x.lire(`$2 < 5$, et $${2 * s.k} ${s.k > 0 ? "<" : s.k < 0 ? ">" : "="} ${5 * s.k}$${s.k < 0 ? " : **l'ordre s'inverse !**" : ""}`); } }];

export const intro = {
  pourquoi: "Un abonnement à 20 € par mois ou des entrées à 6 € ? La question n'est pas « quand est-ce égal ? » mais « à partir de quand est-ce **moins cher** ? ». La réponse n'est pas un nombre, c'est toute une zone.",
  savoir: ["lire et représenter une inégalité ;", "résoudre une inéquation ;", "savoir quand retourner le signe."],
  avant: ["$<$ : plus petit que. $>$ : plus grand que.", "Résoudre $3x + 2 = 14$."],
};
export const etapes = [
  ...partie("1. Toute une zone", [
    { titre: "Les signes", ...E("$x < 3$ se lit « $x$ est **strictement** plus petit que 3 » : 3 ne marche pas. $x \\leqslant 3$ se lit « plus petit **ou égal** » : 3 marche.", null, tri("Ce nombre vérifie-t-il $x \\leqslant 3$ ?", ["Oui", "Non"], [["3", 0], ["$-10$", 0], ["3,01", 1], ["2,99", 0]], "Le petit trait sous le signe veut dire « ou égal ».")) },
    { titre: "Sur une droite", ...E("La zone verte montre tous les nombres qui marchent. Rond plein : la limite est comprise. Rond vide : elle est exclue.", fl(), but("Représente $x > -2$.", (s) => s.b === -2 && s.s === 1 && s.e === 1, { b: -2, s: 1, e: 1 }, "Vers la droite, les nombres plus grands. Rond vide, car $-2$ ne marche pas.")) },
  ]),
  ...partie("2. Résoudre", [
    cours("Presque comme une équation", "On peut **ajouter** ou **enlever** le même nombre des deux côtés : l'ordre ne change pas.\n\nOn peut **multiplier** ou **diviser** par un nombre **positif** : l'ordre ne change pas.\n\n$3x + 2 < 14$\n\n$3x < 12$ (on enlève 2)\n\n$x < 4$ (on divise par 3)"),
    { titre: "Le miroir", ...E("$2 < 5$. Multiplie les deux nombres et regarde les points.", mult, but("Multiplie par **$-2$**.", (s) => s.k === -2, { k: -2 }, "2 devient $-4$, et 5 devient $-10$. Or $-4 > -10$ : l'ordre s'est **inversé**, comme dans un miroir.")) },
    cours("La règle à ne pas oublier", "Quand on multiplie ou divise par un nombre **négatif**, on **retourne** le signe.\n\n$-2x < 6$\n\n$x > -3$ (on divise par $-2$, donc $<$ devient $>$)\n\nVérifie avec un nombre : $x = 0$ marche, $-2 \\times 0 = 0 < 6$. Et 0 est bien plus grand que $-3$."),
    { titre: "À toi", ...E("Résous $5 - 3x \\geqslant 11$.", null, pas("Avance.", [["On enlève 5", [["$-3x \\geqslant 6$", true], ["$3x \\geqslant 6$", false, "Le moins devant $3x$ reste là."]], "Des deux côtés."], ["On divise par $-3$", [["$x \\leqslant -2$", true], ["$x \\geqslant -2$", false, "Négatif : on retourne le signe."]], "Attention."]], "$x \\leqslant -2$", "Essai avec $-3$ : $5 + 9 = 14 \\geqslant 11$. Oui !")) },
    { titre: "Retourner ou pas ?", ...E("", null, tri("Faut-il retourner le signe ?", ["Oui", "Non"], [["Diviser par $-4$", 0], ["Enlever 7", 1], ["Diviser par 5", 1], ["Multiplier par $-1$", 0]], "Seulement pour une multiplication ou une division par un négatif.")) },
  ]),
  ...partie("3. Décider", [
    { titre: "L'abonnement", ...E("Piscine : 6 € l'entrée. Avec un abonnement à 20 €, l'entrée coûte 2 €. On note $x$ le nombre d'entrées.", null, pas("Quand l'abonnement est-il moins cher ?", [["L'inéquation", [["$20 + 2x < 6x$", true], ["$20 + 2x > 6x$", false, "Abonnement **moins** cher : plus petit."]], "Traduis."], ["On enlève $2x$", [["$20 < 4x$", true], ["$20 < 8x$", false, "$6x - 2x = 4x$."]], "Regroupe."], ["On divise par 4", [["$x > 5$", true], ["$x < 5$", false, "$5 < x$ veut dire que $x$ est plus grand que 5."]], "Lis bien."]], "À partir de 6 entrées.", "À 5 entrées, c'est pareil : 30 €.")) },
  ]),
];
export const defi = [E("**Défi.** Un rectangle a une largeur de 4 cm et une longueur de $x$ cm. Son périmètre doit rester **inférieur ou égal** à 30 cm.", null, nombre("Quelle est la plus grande longueur possible ?", 11, "$2x + 8 \\leqslant 30$, donc $2x \\leqslant 22$, donc $x \\leqslant 11$.", { u: "cm" }))];
export const fiche = {
  idee: "Une inéquation se résout comme une équation, sauf si on divise par un négatif.",
  cours: [["Ajouter, enlever", "L'ordre ne change pas."], ["Multiplier, diviser par un positif", "L'ordre ne change pas."], ["Multiplier, diviser par un négatif", "On **retourne** le signe."]],
  methodes: [["Résoudre une inéquation", ["Regroupe les $x$ d'un côté.", "Regroupe les nombres de l'autre.", "Divise, et retourne le signe si c'est par un négatif.", "Vérifie avec un nombre."], "$5 - 3x \\geqslant 11$ donne $x \\leqslant -2$"]],
  pieges: [["Oublier de retourner le signe.", "$-2x < 6$ donne $x > -3$."], ["Lire $5 < x$ comme $x < 5$.", "$x$ est plus **grand** que 5."]],
  test: [["$2x - 1 < 9$ ?", "$x < 5$"], ["$-x > 4$ ?", "$x < -4$"], ["3 vérifie-t-il $x < 3$ ?", "Non"]],
};
export const cartes = [
  formule("Quand retourne-t-on le signe d'une inégalité ?", "Quand on multiplie ou divise par un nombre négatif"),
  formule(r`Différence entre $<$ et $\leqslant$`, "$<$ : la limite ne marche pas\n" + r`$\leqslant$ : la limite marche`),
  methode("Résoudre une inéquation", ["Je regroupe les $x$", "Je regroupe les nombres", "Je divise (négatif : je retourne le signe)", "Je teste un nombre"]),
  formule("Résous $-2x < 6$", "$x > -3$"),
];
export const retenir = ["Diviser par un négatif retourne le signe.", "La réponse est une zone, pas un seul nombre.", "Teste un nombre pour vérifier."];
export const labo = fl();
