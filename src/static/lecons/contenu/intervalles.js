import { r, E, choix, nombre, but, tri, paires, ordre, pas, partie, cours, formule, methode } from "../dsl.js";
import { V, B, G, O, axe, crochet, surAxe, intTex } from "./outils.js";


const inter = (p = {}) => ["libre", { w: 360, h: 88, init: { a: -2, b: 3, g: 1, d: 1 }, boutons: [["Crochet de gauche", (s) => { s.g = 1 - s.g; }], ["Crochet de droite", (s) => { s.d = 1 - s.d; }]], dessine: (sc, s, x) => {
  const X = axe(sc, -6, 6, 50); sc.rect(X(s.a), 46, X(s.b) - X(s.a), 8, G, { opacity: .8 });
  crochet(sc, X(s.a), 50, s.g ? 1 : -1, V); crochet(sc, X(s.b), 50, s.d ? -1 : 1, V);
  sc.poignee("a", X(s.a), 22, (u) => { x.s.a = Math.min(s.b - 1, surAxe(u, -6, 6)); x.touche(); }, { pas: 310 / 12, nom: "Borne de gauche" });
  sc.poignee("b", X(s.b), 22, (u) => { x.s.b = Math.max(s.a + 1, surAxe(u, -6, 6)); x.touche(); }, { pas: 310 / 12, nom: "Borne de droite" });
  x.lire(`$x \\in ${intTex(s.a, s.b, s.g, s.d)}$, c'est-à-dire $${s.a} ${s.g ? "\\leqslant" : "<"} x ${s.d ? "\\leqslant" : "<"} ${s.b}$`);
}, ...p }];
const deux = (mode) => ["libre", { w: 360, h: 128, init: { a: -4, b: 2 }, dessine: (sc, s, x) => {
  const c = 0, d = 5, X = axe(sc, -6, 6, 92);
  for (const [y, u, v, col, n] of [[24, s.a, s.b, B, "I"], [54, c, d, O, "J"]]) { sc.seg(X(u), y, X(v), y, col, { "stroke-width": 7 }); sc.txt(X(u) - 14, y + 5, n, col, { "font-weight": 700 }); }
  const lo = Math.max(s.a, c), hi = Math.min(s.b, d), vide = lo > hi;
  const zones = mode === "inter" ? (vide ? [] : [[lo, hi]]) : vide ? [[s.a, s.b], [c, d]] : [[Math.min(s.a, c), Math.max(s.b, d)]];
  for (const [u, v] of zones) { sc.rect(X(u) - (u === v ? 4 : 0), 87, Math.max(8, X(v) - X(u)), 10, G); }
  sc.poignee("b", X(s.b), 24, (u) => { x.s.b = Math.max(s.a + 1, surAxe(u, -6, 6)); x.touche(); }, { pas: 310 / 12, nom: "Fin de I" });
  const I = intTex(s.a, s.b, 1, 1), J = intTex(c, d, 1, 1);
  x.lire(mode === "inter" ? `$${I} \\cap ${J} = ${vide ? "\\varnothing" : lo === hi ? `\\{${lo}\\}` : intTex(lo, hi, 1, 1)}$` : `$${I} \\cup ${J}${vide ? "" : ` = ${intTex(Math.min(s.a, c), Math.max(s.b, d), 1, 1)}`}$${vide ? " : deux morceaux séparés" : ""}`);
} }];

export const intro = {
  pourquoi: "« Entre 12 et 25 ans », « au moins 18 ans », « moins de 3,5 tonnes » : ces phrases parlent de tous les nombres d'une zone. Un intervalle, c'est la façon courte et précise d'écrire une telle zone.",
  savoir: ["traduire une inégalité en intervalle, et l'inverse ;", "choisir le sens des crochets ;", "trouver une intersection et une réunion."],
  avant: [r`$x \leqslant 3$ : $x$ est plus petit **ou égal** à 3. $x < 3$ : strictement plus petit, 3 est exclu.`, r`$\mathbb R$ est l'ensemble de tous les nombres.`],
};
export const etapes = [
  ...partie("1. Une zone de la droite", [
    { titre: "Le tarif jeune", ...E("Un billet coûte moins cher **de 12 à 25 ans compris**.", null, tri("Qui a droit au tarif jeune ?", ["Oui", "Non"], [["12 ans", 0], ["18 ans et demi", 0], ["25 ans", 0], ["11 ans", 1], ["26 ans", 1]], "Tous les nombres de la zone conviennent, même 18,5. Et les deux bords, 12 et 25, sont compris.")) },
    cours("L'écrire avec des crochets", r`Tous les nombres de 12 à 25, bords compris, forment l'**intervalle** $[12\,;25]$. On lit « l'intervalle 12, 25 ».` + "\n\n" + r`12 et 25 s'appellent les **bornes**.` + "\n\n" + r`« $x$ est dans la zone » s'écrit de deux façons : $12 \leqslant x \leqslant 25$, ou $x \in [12\,;25]$.`),
    { titre: "Le sens des crochets", ...E("Un crochet, c'est comme une main. Il **attrape** le nombre s'il est tourné vers lui. S'il lui tourne le dos, le nombre est exclu. Change les crochets et regarde les signes.", inter(), choix(r`Que veut dire $]-2\,;3]$ ?`, ["$-2$ est exclu, $3$ est compris", "$-2$ est compris, $3$ est exclu", "Les deux sont exclus"], 0, r`$-2 < x \leqslant 3$. Le crochet tourne le dos à $-2$.`)) },
    { titre: "À toi", ...E("", inter(), but(r`Fabrique l'intervalle $-1 \leqslant x < 4$.`, (s) => s.a === -1 && s.b === 4 && s.g === 1 && s.d === 0, { a: -1, b: 4, g: 1, d: 0 }, r`C'est $[-1\,;4[$ : $-1$ est attrapé, $4$ est exclu.`, (s) => s.a !== -1 || s.b !== 4 ? "Place d'abord les bornes sur $-1$ et $4$." : r`$\leqslant$ : le nombre est compris. $<$ : il est exclu.`)) },
  ]),
  ...partie("2. Des zones sans fin", [
    cours("Aussi loin qu'on veut", r`« Au moins 18 ans » n'a pas de fin à droite : $x \geqslant 18$. On écrit $[18\,;+\infty[$ et on lit « de 18 à plus l'infini ».` + "\n\n" + r`$\infty$ n'est pas un nombre : on ne peut pas l'attraper. Le crochet lui tourne **toujours** le dos.` + "\n\n" + r`De l'autre côté, $x < 5$ s'écrit $]-\infty\,;5[$.`),
    { titre: "Associer", ...E("", null, paires("Associe chaque inégalité à son intervalle.", [[r`$x \geqslant 2$`, r`$[2\,;+\infty[$`], ["$x > 2$", r`$]2\,;+\infty[$`], [r`$x \leqslant 2$`, r`$]-\infty\,;2]$`], ["$x < 2$", r`$]-\infty\,;2[$`]], "Le petit trait sous le signe veut dire « ou égal » : 2 est attrapé.")) },
    { titre: "Est-il dedans ?", ...E("", null, choix(r`Lequel de ces nombres appartient à $]3\,;7]$ ?`, ["$3,01$", "$3$", "$7,5$"], 0, "3 est exclu, mais 3,01 est juste après. Un intervalle contient tous les nombres à virgule entre ses bornes.")) },
  ]),
  ...partie("3. Intersection : dans les deux", [
    { titre: "En même temps", ...E(r`Léa est libre pendant $I$, Tom pendant $J$. Quand peuvent-ils se voir ? Quand ils sont libres **tous les deux**. C'est l'**intersection**, notée $I \cap J$. Elle est en vert.`, deux("inter"), but(r`Déplace la fin de $I$ pour que l'intersection soit $[0\,;4]$.`, (s) => s.b === 4, { a: -4, b: 4 }, r`On garde ce qui est couvert par **les deux** traits.`)) },
    { titre: "Rien en commun", ...E(r`S'ils n'ont aucun moment en commun, l'intersection ne contient rien. C'est l'**ensemble vide**, noté $\varnothing$.`, deux("inter"), choix(r`Combien vaut $[1\,;3] \cap [5\,;8]$ ?`, [r`$\varnothing$`, r`$[3\,;5]$`, r`$[1\,;8]$`], 0, "Aucun nombre n'est dans les deux zones.", { 1: "Entre 3 et 5, on n'est dans aucune des deux zones." })) },
    { titre: "À toi", ...E("Dessine les deux zones l'une au-dessus de l'autre sur ton brouillon.", null, choix(r`$[-2\,;5] \cap\, ]1\,;9] = {?}$`, [r`$]1\,;5]$`, r`$[-2\,;9]$`, r`$[1\,;5]$`], 0, "Les deux traits se superposent de 1 à 5. Le 1 est exclu du second intervalle, donc il n'est pas dans les deux.", { 2: "1 est-il vraiment dans le second intervalle ?" })) },
  ]),
  ...partie("4. Réunion : dans l'un ou l'autre", [
    { titre: "Au moins un des deux", ...E(r`Quand peut-on joindre **au moins une** personne ? Pendant $I$ **ou** pendant $J$, ou pendant les deux. C'est la **réunion**, notée $I \cup J$.`, deux("union"), but(r`Fais en sorte que la réunion soit en deux morceaux séparés.`, (s) => s.b < 0, { a: -4, b: -2 }, r`On ne peut pas simplifier : on écrit les deux intervalles avec le signe $\cup$ entre eux.`)) },
    { titre: "∩ ou ∪ ?", ...E(r`Une astuce : $\cup$ ressemble à un bol qui ramasse tout. $\cap$ ne garde que le commun.`, null, tri("Associe chaque phrase au bon signe.", [r`$\cap$`, r`$\cup$`], [["dans les deux à la fois", 0], ["dans l'un ou dans l'autre", 1], [r`$x \geqslant 2$ **et** $x \leqslant 5$`, 0], [r`$x < 1$ **ou** $x > 4$`, 1]], "« Et » donne l'intersection, « ou » donne la réunion.")) },
    { titre: "À toi", ...E("", null, choix(r`$[0\,;4] \cup [2\,;7] = {?}$`, [r`$[0\,;7]$`, r`$[2\,;4]$`, r`$[0\,;2]$`], 0, "Les deux zones se touchent : elles n'en forment plus qu'une, de 0 à 7.", { 1: "Ça, c'est l'intersection." })) },
  ]),
];
export const defi = [E("**Défi.** Un ascenseur accepte au plus 300 kg. Il ne démarre que s'il y a plus de 20 kg.", null, choix("À quel intervalle doit appartenir la charge $m$, en kg ?", [r`$]20\,;300]$`, r`$[20\,;300]$`, r`$]20\,;300[$`, r`$[20\,;300[$`], 0, "« Plus de 20 » : 20 est exclu. « Au plus 300 » : 300 est accepté."))];
export const fiche = {
  idee: "Un intervalle est une zone sans trou de la droite des nombres. Le crochet attrape la borne ou lui tourne le dos.",
  cours: [["Intervalles bornés", r`$[a\,;b]$ : $a \leqslant x \leqslant b$` + "\n\n" + r`$]a\,;b[$ : $a < x < b$` + "\n\n" + r`$[a\,;b[$ : $a \leqslant x < b$`], ["Avec l'infini", r`$[a\,;+\infty[$ : $x \geqslant a$` + "\n\n" + r`$]-\infty\,;a[$ : $x < a$`], ["Intersection", r`$I \cap J$ : les nombres dans $I$ **et** dans $J$.`], ["Réunion", r`$I \cup J$ : les nombres dans $I$ **ou** dans $J$.`], ["Ensemble vide", r`$\varnothing$ ne contient aucun nombre.`]],
  methodes: [["Traduire une inégalité", ["Place les bornes dans l'ordre, la plus petite à gauche.", r`$\leqslant$ : crochet tourné vers le nombre. $<$ : dos au nombre.`, r`Côté $\infty$ : toujours dos tourné.`], r`$x > 2$ : $]2\,;+\infty[$`], ["Trouver une intersection ou une réunion", ["Dessine les deux intervalles l'un sous l'autre.", "Intersection : la partie couverte deux fois.", "Réunion : tout ce qui est couvert."], r`$[0\,;4] \cap [2\,;7] = [2\,;4]$ et $[0\,;4] \cup [2\,;7] = [0\,;7]$`]],
  pieges: [[r`Écrire $[2\,;+\infty]$.`, r`$[2\,;+\infty[$ : l'infini n'est jamais compris.`], [r`Écrire $[5\,;2]$.`, "La plus petite borne est toujours à gauche."], [r`Croire que $[1\,;4]$ ne contient que 1, 2, 3, 4.`, "Il contient aussi 1,5 ou 3,99."]],
  test: [[r`Traduis $-1 < x \leqslant 6$.`, r`$]-1\,;6]$`], [r`$[0\,;3] \cap [3\,;5]$ ?`, r`$\{3\}$ : seulement le nombre 3.`], [r`$]-\infty\,;2] \cup [0\,;4]$ ?`, r`$]-\infty\,;4]$`]],
};
export const cartes = [
  formule(r`Traduis $x \in [a\,;b[$ avec des inégalités`, r`$a \leqslant x < b$`),
  formule(r`Traduis $x \geqslant 5$ avec un intervalle`, r`$[5\,;+\infty[$`),
  formule(r`Que veulent dire $I \cap J$ et $I \cup J$ ?`, r`$I \cap J$ : dans les deux` + "\n" + r`$I \cup J$ : dans l'un ou dans l'autre`),
  formule(r`De quel côté est le crochet près de $\infty$ ?`, r`Toujours dos à l'infini : $[2\,;+\infty[$`),
  methode("Trouver une intersection d'intervalles", ["Je dessine les deux intervalles l'un sous l'autre", "Je garde la partie couverte deux fois", "Je vérifie si chaque borne est dans les deux"]),
];
export const retenir = [r`$[a\,;b[$ veut dire $a \leqslant x < b$ : le crochet attrape $a$ et tourne le dos à $b$.`, r`$\cap$ : dans les deux. $\cup$ : dans l'un ou l'autre.`, r`Du côté de l'infini, le crochet tourne toujours le dos.`];
export const labo = inter();
