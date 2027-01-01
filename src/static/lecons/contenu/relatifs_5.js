import { E, choix, nombre, but, tri, paires, ordre, pas, partie, cours, formule } from "../dsl.js";
import { fr } from "../base.js";
import { B, O, R, DOUX, TRAIT, ENCRE, plus } from "./outils.js";


const th = (p = {}) => ["libre", { w: 360, h: 210, init: { t: 4 }, curseurs: { t: { nom: "Température", min: -10, max: 10, fmt: (v) => fr(v) + " °C" } }, dessine: (sc, s, x) => { const Y = (v) => 100 - 8.6 * v; sc.rect(168, 6, 24, 190, "#171a2e", { rx: 12, stroke: TRAIT }); sc.rect(172, Y(s.t), 16, 196 - Y(s.t), s.t < 0 ? B : R, { rx: 6 }); for (let v = -10; v <= 10; v++) { sc.seg(196, Y(v), v % 5 ? 202 : 210, Y(v), v ? DOUX : O, { "stroke-width": v ? 1 : 3 }); if (v % 5 === 0) sc.txt(228, Y(v) + 4, fr(v), v ? ENCRE : O, { "font-size": 13 }); } sc.txt(90, 50, "il fait chaud", R, { "font-size": 13 }); sc.txt(90, 165, "il gèle", B, { "font-size": 13 }); x.lire(`**${fr(s.t)} °C**` + (s.t < 0 ? `, soit ${-s.t} degrés **en dessous** de zéro` : s.t ? `, soit ${s.t} degrés au-dessus de zéro` : "")); }, ...p }];
const dr = ["droite", { min: -6, max: 6, grad: 1, pas: 1, etiq: (v) => fr(v), points: [{ nom: "A", x: 2 }], lecture: (s) => `A est à **${fr(s.A)}**. Son opposé : **${fr(-s.A || 0)}**. Distance à zéro : **${Math.abs(s.A)}**` }];

export const intro = {
  pourquoi: "Il fait 3 degrés **en dessous** de zéro. Le parking est au deuxième **sous-sol**. Ton compte a 10 € de **dette**. Les nombres habituels ne suffisent plus : il faut des nombres plus petits que zéro.",
  savoir: ["utiliser des nombres négatifs ;", "trouver l'opposé d'un nombre et sa distance à zéro ;", "comparer et ranger des nombres relatifs."],
  avant: ["Se repérer sur une droite graduée."],
};
export const etapes = [
  ...partie("1. En dessous de zéro", [
    { titre: "Le thermomètre", ...E("Fais descendre la température sous le trait orange, le zéro.", th(), but("Règle sur **7 degrés en dessous de zéro**.", (s) => s.t === -7, { t: -7 }, "On écrit $-7$ et on lit « **moins sept** ».")) },
    cours("Les mots", "Un nombre **négatif** est plus petit que 0. Il s'écrit avec le signe $-$ : $-7$.\n\nUn nombre **positif** est plus grand que 0. On peut écrire $+4$ ou simplement $4$.\n\nEnsemble, on les appelle les nombres **relatifs**.\n\nOn met parfois des parenthèses pour éviter deux signes collés : $(-7)$."),
    { titre: "Dans la vie", ...E("", null, paires("Associe.", [["Le deuxième sous-sol", "$-2$"], ["3 degrés sous zéro", "$-3$"], ["Gagner 5 points", "$+5$"], ["Une plongée à 12 mètres", "$-12$"]], "Il faut toujours dire où est le zéro : le rez-de-chaussée, la mer...")) },
  ]),
  ...partie("2. Sur la droite", [
    { titre: "De chaque côté", ...E("La droite continue à gauche du zéro. Déplace A.", dr, but("Place A à **l'opposé de 5**.", (s) => s.A === -5, { A: -5 }, "$-5$. Deux nombres **opposés** sont à la même distance de 0, de chaque côté.")) },
    cours("Opposé et distance à zéro", "L'**opposé** de 5 est $-5$. L'opposé de $-3$ est $3$. On change le signe.\n\nLa **distance à zéro** d'un nombre est toujours positive. On l'appelle aussi sa **valeur absolue**, notée avec deux barres :\n\n$$|-5| = 5 \\qquad |5| = 5$$"),
    { titre: "À toi", ...E("", null, nombre("Quel est l'opposé de $-8$ ?", 8, "L'opposé d'un nombre négatif est positif.")) },
  ]),
  ...partie("3. Comparer", [
    { titre: "Le plus froid", ...E("À Lille il fait $-2$ °C, à Chamonix $-9$ °C.", th({ init: { t: -2 } }), choix("Où fait-il le plus froid ?", ["À Chamonix", "À Lille"], 0, "$-9$ est plus bas sur le thermomètre : $-9 < -2$. C'est le piège : 9 est plus grand que 2, mais $-9$ est **plus petit** que $-2$.")) },
    cours("La règle", "Sur la droite, le plus petit est toujours le plus **à gauche**.\n\nUn négatif est plus petit qu'un positif : $-100 < 1$.\n\nEntre deux négatifs, le plus petit est celui qui est **le plus loin de zéro** : $-9 < -2$."),
    { titre: "Vrai ou faux ?", ...E("", null, tri("Range.", ["Vrai", "Faux"], [["$-4 < 2$", 0], ["$-6 > -3$", 1], ["$0 > -1$", 0], ["$-2,5 < -2$", 0], ["$-10 > 1$", 1]], "$-2,5$ est un peu plus à gauche que $-2$.")) },
    { titre: "Ranger", ...E("", null, ordre("Range du plus petit au plus grand.", ["$-7$", "$-4$", "$-1,5$", "$0$", "$3$"], [], "De gauche à droite sur la droite graduée.")) },
  ]),
];
export const defi = [E("**Défi.** Un nombre relatif entier est plus petit que $-3$ et plus grand que $-6$. Sa distance à zéro est paire.", null, nombre("Quel est ce nombre ?", -4, "Entre $-6$ et $-3$, il y a $-5$ et $-4$."))];
export const fiche = {
  idee: "Les nombres négatifs sont à gauche de zéro. Le plus petit est toujours le plus à gauche.",
  cours: [["Vocabulaire", "Positif : plus grand que 0. Négatif : plus petit que 0. Relatif : positif ou négatif."], ["Opposé", "On change le signe : 5 et $-5$."], ["Valeur absolue", "La distance à zéro : $|-5| = 5$."]],
  methodes: [["Comparer deux relatifs", ["Signes différents : le négatif est le plus petit.", "Deux positifs : comme d'habitude.", "Deux négatifs : le plus loin de zéro est le plus petit."], "$-9 < -2$"]],
  pieges: [["$-9 > -2$ car 9 > 2", "C'est l'inverse : $-9$ est plus froid."], ["Une distance à zéro négative.", "Une distance est toujours positive."]],
  test: [["Opposé de 3,5 ?", "$-3,5$"], ["$|-12|$ ?", "12"], ["Plus petit : $-1$ ou $-1,2$ ?", "$-1,2$"]],
};
export const cartes = [
  formule("Comment comparer deux nombres négatifs ?", "Le plus petit est le plus loin de zéro : $-9 < -2$"),
  formule("Qu'est-ce que l'opposé d'un nombre ?", "Le nombre à la même distance de 0, de l'autre côté : on change le signe"),
  formule("Que veut dire $|-5|$ ?", "La distance de $-5$ à zéro : 5"),
  formule("Que sont les nombres relatifs ?", "Les nombres positifs et négatifs ensemble"),
];
export const retenir = ["Négatif : plus petit que zéro.", "Opposés : même distance à zéro, signes contraires.", "$-9$ est plus petit que $-2$."];
export const labo = dr;
