import { r, E, choix, nombre, but, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, plus, axe, crochet, surAxe, intTex } from "./outils.js";


const dist = (p = {}) => ["libre", { w: 360, h: 96, init: { x: 4, a: 0 }, dessine: (sc, s, x) => {
  const X = axe(sc, -8, 8, 58, 1), d = Math.abs(s.x - s.a);
  if (d) { sc.seg(X(s.a), 58, X(s.x), 58, G, { "stroke-width": 6 }); sc.txt((X(s.a) + X(s.x)) / 2, 82 - 38, d, G, { "font-weight": 700, "font-size": 16 }); }
  if (p.mobile) sc.poignee("a", X(s.a), 58, (u) => { x.s.a = surAxe(u, -8, 8); x.touche(); }, { c: B, pas: 310 / 16, nom: "a" }); else sc.rond(X(s.a), 58, 7, B);
  sc.poignee("x", X(s.x), 58, (u) => { x.s.x = surAxe(u, -8, 8); x.touche(); }, { pas: 310 / 16, nom: "x" });
  sc.txt(X(s.a), 22, p.mobile ? "a" : "0", B, { "font-weight": 700 }); sc.txt(X(s.x), s.x === s.a ? 8 + 26 : 22, "x", O, { "font-weight": 700 });
  const n = (v) => (v < 0 ? `(${v})` : v);
  x.lire(p.mobile ? `$|x - a| = |${s.x} - ${n(s.a)}| = ${d}$` : `$|${s.x}| = ${d}$`);
}, ...p.plus }];
const autour = ["libre", { w: 360, h: 100, init: { a: 0, r: 5 }, curseurs: { a: { nom: "Centre $a$", min: -4, max: 5 }, r: { nom: "Écart $r$", min: 1, max: 5 } }, dessine: (sc, s, x) => {
  const X = axe(sc, -10, 10, 58, 1, (v) => v % 2 ? "" : fr(v)); sc.rect(X(s.a - s.r), 53, X(s.a + s.r) - X(s.a - s.r), 10, G, { opacity: .8 });
  crochet(sc, X(s.a - s.r), 58, 1, V); crochet(sc, X(s.a + s.r), 58, -1, V); sc.rond(X(s.a), 58, 6, O);
  for (const e of [-1, 1]) sc.txt(X(s.a + e * s.r / 2), 40, s.r, G, { "font-weight": 700 }); sc.txt(X(s.a), 26, "a", O, { "font-weight": 700 });
  x.lire(`$|x ${plus(-s.a)}| \\leqslant ${s.r}$ : $x \\in ${intTex(s.a - s.r, s.a + s.r, 1, 1)}$`);
} }];

export const intro = {
  pourquoi: "Tu habites au numéro 0 d'une rue. Aller 5 maisons à droite ou 5 maisons à gauche, c'est la même distance : 5. La **valeur absolue** mesure une distance, sans s'occuper du sens.",
  savoir: ["calculer une valeur absolue ;", "mesurer la distance entre deux nombres ;", r`résoudre $|x - a| \leqslant r$ avec un dessin.`],
  avant: ["Placer un nombre négatif sur une droite graduée.", r`Un intervalle : $[2\,;8]$ veut dire $2 \leqslant x \leqslant 8$.`],
};
export const etapes = [
  ...partie("1. La distance à zéro", [
    { titre: "À combien de zéro ?", ...E("Déplace $x$ et regarde sa distance à 0, en vert.", dist(), but("Place $x$ à distance 6 de zéro, **à gauche**.", (s) => s.x === -6, { x: -6, a: 0 }, "$-6$ est à 6 pas de zéro. Une distance n'est jamais négative.")) },
    cours("Le mot et la notation", r`La distance entre $x$ et 0 s'appelle la **valeur absolue** de $x$. On l'écrit entre deux barres : $|x|$.` + "\n\n" + r`$|5| = 5$ et $|-5| = 5$.` + "\n\n" + "En pratique : on enlève le signe moins s'il y en a un, sinon on ne touche à rien."),
    { titre: "À toi", ...E("", null, paires("Associe.", [["$|-7|$", "$7$"], ["$|3|$", "$3$"], ["$|0|$", "$0$"], ["$-|2|$", "$-2$"]], "Dans $-|2|$, le moins est **dehors** : on calcule $|2| = 2$, puis on met le moins.")) },
    { titre: "Calculer d'abord l'intérieur", ...E("Les barres jouent aussi le rôle de parenthèses : on termine le calcul dedans, puis on prend la distance à zéro.", null, nombre("$|3 - 10| = {?}$", 7, "$3 - 10 = -7$, et $|-7| = 7$.")) },
    { titre: "Deux solutions", ...E("", dist(), choix("Quels sont les nombres $x$ tels que $|x| = 4$ ?", ["$4$ et $-4$", "$4$ seulement", "$-4$ seulement"], 0, "Il y a deux nombres à 4 pas de zéro, un de chaque côté.")) },
    { titre: "Aucune solution", ...E("", null, choix("Et $|x| = -3$ ?", ["Aucun nombre ne convient", "$x = -3$", "$x = 3$ et $x = -3$"], 0, "Une distance ne peut pas valoir $-3$.")) },
  ]),
  ...partie("2. La distance entre deux nombres", [
    { titre: "Deux maisons", ...E("Cette fois, on mesure la distance entre $x$ et $a$. Déplace les deux points et compare le nombre vert avec le calcul.", dist({ mobile: true, plus: { init: { x: 5, a: 2 } } }), choix("Que donne $|x - a|$ ?", ["La distance entre $x$ et $a$", "La distance entre $x$ et 0", "Le milieu de $x$ et $a$"], 0, "On soustrait, et les barres enlèvent le signe. L'ordre ne compte donc pas : $|x - a| = |a - x|$.")) },
    { titre: "À toi", ...E("Hier il faisait $-4$ degrés, aujourd'hui il fait 9 degrés.", null, nombre("Quel est l'écart de température ?", 13, "$|9 - (-4)| = |9 + 4| = 13$.", { u: "degrés", i: "De $-4$ à 0, puis de 0 à 9." })) },
    { titre: "Lire $|x + 3|$", ...E("La formule parle d'une **soustraction**. S'il y a un plus, on le transforme : $x + 3 = x - (-3)$.", null, choix("$|x + 3|$ est la distance entre $x$ et...", ["$-3$", "$3$", "$0$"], 0, "On change le signe du nombre écrit après $x$.", { 1: "Ce serait $|x - 3|$." })) },
  ]),
  ...partie("3. Rester près d'un nombre", [
    { titre: "Une marge autorisée", ...E(r`Une machine remplit des paquets. Il faut $|x - a| \leqslant r$ : la distance entre $x$ et la cible $a$ ne dépasse pas $r$. Change la cible et l'écart.`, autour, but(r`Obtiens l'intervalle $[2\,;8]$.`, (s) => s.a === 5 && s.r === 3, { a: 5, r: 3 }, "Le centre est au milieu, 5. L'écart est 3 : on recule de 3 et on avance de 3.", (s) => s.a !== 5 ? "Le centre est au milieu de 2 et 8." : "De 5 à 8, il y a combien ?")) },
    cours("La règle", r`$|x - a| \leqslant r$ veut dire : $x$ est à $r$ pas de $a$, ou moins. Donc :` + "\n\n" + r`$$x \in [a - r\,;a + r]$$` + "\n\n" + r`Avec un signe strict, $|x - a| < r$, les bornes sont exclues : $]a - r\,;a + r[$.`),
    exemple("Fait ensemble", r`Résoudre $|x + 1| \leqslant 4$.`, [["$|x + 1| = |x - (-1)|$", "C'est la distance entre $x$ et $-1$."], [r`Distance de 4 au plus`, "On part de $-1$, on fait 4 pas de chaque côté."], ["$-1 - 4 = -5$ et $-1 + 4 = 3$", "Les deux bornes."], [r`$x \in [-5\,;3]$`, r`$\leqslant$ : les bornes sont comprises.`]]),
    { titre: "À toi", ...E("", null, choix(r`Résous $|x - 3| < 5$.`, [r`$]-2\,;8[$`, r`$[-2\,;8]$`, r`$]-8\,;2[$`, r`$]3\,;5[$`], 0, "Centre 3, écart 5 : de $3 - 5 = -2$ à $3 + 5 = 8$. Le signe est strict, donc les bornes sont exclues.", { 1: "Le signe est strict.", 2: "Le centre est 3, pas $-3$." })) },
  ]),
];
export const defi = [E(r`**Défi.** Dans l'autre sens : « plus loin que ».`, null, choix(r`Résous $|x - 2| > 3$.`, [r`$]-\infty\,;-1[\ \cup\ ]5\,;+\infty[$`, r`$]-1\,;5[$`, r`$]5\,;+\infty[$`], 0, "On veut être à plus de 3 pas de 2. À gauche, avant $-1$. À droite, après 5.", { 2: "Et du côté gauche ?" }))];
export const fiche = {
  idee: "La valeur absolue est une distance : elle est toujours positive ou nulle.",
  cours: [["Définition", r`$|x|$ est la distance entre $x$ et 0. Si $x \geqslant 0$, $|x| = x$. Si $x < 0$, $|x| = -x$ (on change son signe).`], ["Distance", "La distance entre $a$ et $b$ est $|a - b| = |b - a|$."], ["Intervalle", r`$|x - a| \leqslant r$ revient à $x \in [a - r\,;a + r]$.`]],
  methodes: [[r`Résoudre $|x - a| \leqslant r$`, ["Repère le centre $a$ (attention : $x + 1 = x - (-1)$).", "Recule de $r$, avance de $r$.", r`$\leqslant$ : bornes comprises. $<$ : exclues.`], r`$|x + 1| \leqslant 4$ : $x \in [-5\,;3]$`], ["Résoudre $|x - a| = r$", ["Si $r$ est négatif : aucune solution.", "Sinon, deux solutions : $a - r$ et $a + r$."], "$|x - 3| = 2$ : $x = 1$ ou $x = 5$."]],
  pieges: [["$|3 - 10| = 3 + 10$", "On calcule d'abord dedans : $|-7| = 7$."], ["Oublier une solution de $|x| = 4$.", "Il y a $4$ et $-4$."], ["Prendre 1 comme centre de $|x + 1|$.", "Le centre est $-1$."]],
  test: [["$|2 - 9|$ ?", "7"], ["Distance entre $-3$ et $5$ ?", "$|-3 - 5| = 8$"], [r`$|x - 10| \leqslant 1$ ?`, r`$[9\,;11]$`]],
};
export const cartes = [
  formule("Que mesure $|x|$ ?", "La distance entre $x$ et 0, toujours positive ou nulle"),
  formule("Distance entre $a$ et $b$", "$|a - b|$"),
  formule(r`Traduis $|x - a| \leqslant r$ par un intervalle`, r`$[a - r\,;a + r]$`),
  formule("$|x + 3|$ est la distance entre $x$ et quel nombre ?", "$-3$"),
  methode(r`Résoudre $|x + 1| \leqslant 4$`, ["Je repère le centre : $-1$", "Je recule de 4 : $-5$. J'avance de 4 : $3$", r`J'écris $[-5\,;3]$`]),
];
export const retenir = ["$|x|$ est la distance entre $x$ et 0.", "$|a - b|$ est la distance entre $a$ et $b$.", r`$|x - a| \leqslant r$ veut dire $x \in [a - r\,;a + r]$.`];
export const labo = autour;
