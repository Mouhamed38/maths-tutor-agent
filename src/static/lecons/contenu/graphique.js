import { r, E, choix, but, tri, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { plus } from "./outils.js";
const O = "#ffb648", V = "#35d399", B = "#4ea1ff";
const f = (x) => x * x / 2 - x + .5; // f(-1) = f(3) = 2, minimum 0 en 1
const niveau = (plus = {}) => ["repere", { x: [-4, 6], y: [-2, 8], gradY: 2, pas: .5, h: 270, courbes: [{ f }], points: [{ nom: "k", x: 0, y: 5, axe: "y" }], plus: (d, s) => { const k = s.k.y; d.seg(-4, k, 6, k, O, { "stroke-dasharray": "5 4" }); if (k < 0) return; const e = Math.sqrt(2 * k); d.courbe(f, V, [1 - e, 1 + e], 5); d.bande(1 - e, 1 + e); for (const x of [1 - e, 1 + e]) { d.pt(x, k, "", V, false); d.seg(x, k, x, 0, V, { "stroke-dasharray": "3 4" }); } }, lecture: (s) => { const k = s.k.y, e = Math.sqrt(2 * k), sg = Number.isInteger(e) ? "=" : "\\approx"; return k > 0 ? `$f(x) = ${fr(k)}$ pour $x ${sg} ${fr(1 - e)}$ et $x ${sg} ${fr(1 + e)}$. En vert : $f(x) < ${fr(k)}$.` : k === 0 ? "La droite touche la courbe en un seul point." : "La droite passe sous la courbe : aucun point commun."; }, ...plus }];
const g = (x) => x / 2 + 2, p2 = (x) => x * x / 2 - 1; // se coupent en -2 et 3
const cub = (x) => (x ** 3 - 12 * x) / 6; // croissante, max en -2, min en 2

export const intro = {
  pourquoi: "Quand le prix dépasse-t-il 100 € ? Quand la température est-elle négative ? Une courbe répond d'un coup d'œil, sans aucun calcul, à condition de savoir où regarder.",
  savoir: ["résoudre $f(x) = k$ et $f(x) < k$ sur un graphique ;", "comparer deux courbes ;", "lire un signe et des variations."],
  avant: ["Lire des antécédents : on part de l'axe vertical.", r`Les intervalles : $\left]-1\,;3\right[$, ce sont les nombres entre $-1$ et 3, sans les bornes.`],
};
export const etapes = [
  ...partie("1. Résoudre une équation avec les yeux", [
    { titre: "Une ligne horizontale", ...E("Résoudre $f(x) = 2$, c'est chercher les endroits où la courbe est à la **hauteur 2**. On trace une ligne horizontale, on repère les points de rencontre, et on lit en bas.", niveau({ lecture: () => "Les solutions se lisent sur l'axe **horizontal**." }), but("Place la ligne à la hauteur 2.", (s) => s.k.y === 2, { k: { x: 0, y: 2 } }, "Deux points de rencontre, au-dessus de $-1$ et de 3. Les solutions sont $-1$ et 3.")) },
    E("Déplace la ligne.", niveau(), but("Trouve un $k$ pour lequel $f(x) = k$ n'a **aucune** solution.", (s) => s.k.y < 0, { k: { x: 0, y: -1 } }, "La courbe ne descend jamais sous 0 : une ligne plus basse ne la rencontre pas.")),
  ]),
  ...partie("2. Résoudre une inéquation", [
    { titre: "Au-dessus ou en dessous ?", ...E("$f(x) < 2$ veut dire : la courbe est **en dessous** de la hauteur 2. C'est la partie verte. On lit ensuite, sur l'axe horizontal, de où à où elle va.", niveau({ init: { k: { x: 0, y: 2 } } }), choix("Quelles sont les solutions de $f(x) < 2$ ?", ["Les nombres entre $-1$ et 3", "Les nombres plus petits que 2", "Les nombres avant $-1$ et après 3"], 0, r`On note $\left]-1\,;3\right[$. Les bornes sont exclues, car en $-1$ et en 3, $f(x)$ vaut 2 : ce n'est pas plus petit que 2.`, { 1: "2 est une **hauteur**. Les solutions se lisent en bas.", 2: "Là, la courbe est au-dessus de 2." })) },
    { titre: "À toi", ...E(r`On garde la même courbe et la même hauteur. $f(x) \geqslant 2$ : au-dessus de la ligne, ou dessus.`, niveau({ init: { k: { x: 0, y: 2 } } }), choix(r`Quelles sont les solutions de $f(x) \geqslant 2$ ?`, [r`Avant $-1$ et après 3, bornes comprises`, r`Entre $-1$ et 3`, r`Avant $-1$ seulement`], 0, r`On écrit $\left]-\infty\,;-1\right] \cup \left[3\,;+\infty\right[$. Le symbole $\cup$ se lit « ou » : dans l'un ou dans l'autre morceau.`, { 2: "La courbe repasse au-dessus à droite aussi." })) },
    { titre: "Deux courbes", ...E("$f$ est en violet, $g$ en bleu. Où se croisent-elles ? Là, $f(x) = g(x)$. Le trait est vert quand $f$ est **en dessous** de $g$.", ["repere", { x: [-4, 5], y: [-2, 7], pas: .5, h: 280, courbes: [{ f: p2 }, { f: g, c: B }], points: [{ nom: "x", x: 0, y: 0, axe: "x" }], plus: (d, s) => { const x = s.x.x; d.seg(x, p2(x), x, g(x), p2(x) < g(x) ? V : "#ff6b70", { "stroke-width": 4 }); }, lecture: (s) => `$f(${fr(s.x.x)}) = ${fr(p2(s.x.x), 3)}$ ${p2(s.x.x) < g(s.x.x) ? "$<$" : p2(s.x.x) > g(s.x.x) ? "$>$" : "$=$"} $g(${fr(s.x.x)}) = ${fr(g(s.x.x))}$` }], but("Trouve la solution **positive** de $f(x) = g(x)$.", (s) => s.x.x === 3, { x: { x: 3, y: 0 } }, "Elles se croisent en $-2$ et en 3. Entre les deux, $f(x) < g(x)$.")) },
  ]),
  ...partie("3. Le signe", [
    { titre: "Positif ou négatif ?", ...E("Une fonction est **positive** quand sa courbe est au-dessus de l'axe horizontal, **négative** quand elle est en dessous. Promène $x$.", ["repere", { x: [-4, 5], y: [-4, 6], pas: .5, h: 270, courbes: [{ f: (x) => (x + 2) * (x - 3) / 2 }], points: [{ nom: "x", x: 0, y: 0, axe: "x" }], plus: (d, s) => { const x = s.x.x, y = (x + 2) * (x - 3) / 2; d.seg(x, 0, x, y, y > 0 ? V : "#ff6b70", { "stroke-width": 4 }); }, lecture: (s) => { const y = (s.x.x + 2) * (s.x.x - 3) / 2; return `$f(${fr(s.x.x)})$ est ${y > 0 ? "**positif**" : y < 0 ? "**négatif**" : "**nul**"}`; } }], choix("Quels sont les signes de $f$, de gauche à droite ?", ["Positif, négatif, positif", "Négatif, positif, négatif", "Négatif, puis positif"], 0, "Elle traverse l'axe en $-2$ et en 3, et passe dessous entre les deux.", { 2: "Tu décris si elle descend ou monte. Ici on demande si elle est au-dessus ou en dessous de l'axe." })) },
  ]),
  ...partie("4. Les variations", [
    { titre: "Marcher sur la courbe", ...E("Avance de gauche à droite. Sur quelles parties la courbe monte-t-elle ?", ["repere", { x: [-5, 5], y: [-4, 4], pas: .5, courbes: [{ f: cub, dom: [-4, 4] }], points: [{ nom: "M", x: -4, sur: cub, axe: "x", dom: [-4, 4] }], lecture: (s) => `$x = ${fr(s.M.x)}$ : ${Math.abs(s.M.x) === 2 ? "un **sommet** ou un creux" : Math.abs(s.M.x) < 2 ? "ça **descend**" : "ça **monte**"}` }], tri("Range chaque morceau.", ["Croissante", "Décroissante"], [["De $-4$ à $-2$", 0], ["De $-2$ à $2$", 1], ["De $2$ à $4$", 0]], "On découpe avec les nombres de l'axe **horizontal**. Le tableau de variations résume cela avec des flèches.")) },
    cours("Ne pas confondre", "Le **signe** : au-dessus ou en dessous de l'axe ?\n\nLes **variations** : ça monte ou ça descend ?\n\nUne fonction peut être négative **et** croissante, comme un sous-marin qui remonte : il est sous l'eau, mais il monte."),
    { titre: "À toi", ...E("", null, tri("Que décrit chaque phrase ?", ["Le signe", "Les variations"], [["La courbe est au-dessus de l'axe", 0], ["La courbe monte", 1], ["$f(x) < 0$ entre 1 et 4", 0], ["$f$ a un maximum en 2", 1]], "Un maximum, c'est un sommet : la courbe montait, puis elle descend.")) },
  ]),
];
export const defi = [E(r`**Défi.** $f$ est décroissante sur $[0\,;5]$, $f(0) = 4$ et $f(5) = -1$. Sa courbe se trace sans lever le crayon.`, null, choix("Combien l'équation $f(x) = 0$ a-t-elle de solutions entre 0 et 5 ?", ["Exactement une", "Aucune", "Deux", "On ne peut pas savoir"], 0, "La courbe passe de 4 à $-1$ en descendant sans arrêt : elle traverse l'axe une seule fois."))];
export const fiche = {
  idee: "On regarde la **hauteur** de la courbe, et on lit la réponse sur l'axe **horizontal**.",
  cours: [["$f(x) = k$", "Les endroits où la courbe est à la hauteur $k$."], ["$f(x) < k$", "Les endroits où la courbe est en dessous de la hauteur $k$."], ["$f(x) < g(x)$", "Les endroits où la courbe de $f$ est en dessous de celle de $g$."], ["Signe", "Positif : au-dessus de l'axe horizontal. Négatif : en dessous."], ["Variations", "Croissante : ça monte de gauche à droite. Décroissante : ça descend."]],
  methodes: [["Résoudre $f(x) < k$", ["Trace la ligne horizontale de hauteur $k$.", "Repère la partie de la courbe située en dessous.", "Lis les bornes sur l'axe horizontal.", r`Bornes exclues pour $<$, comprises pour $\leqslant$.`], r`$f(x) < 2$ : $\left]-1\,;3\right[$`]],
  pieges: [["Répondre avec les hauteurs.", "Les solutions sont des $x$ : on les lit en bas."], ["Confondre signe et variations.", "Au-dessus de l'axe n'est pas la même chose que monter."], ["Oublier une solution.", "Parcours toute la courbe, de gauche à droite."]],
  test: [["La courbe est sous l'axe entre 1 et 4 : signe de $f$ ?", "Négatif entre 1 et 4."], ["Comment lire $f(x) = 0$ ?", "Les points où la courbe coupe l'axe horizontal."], ["$f$ monte puis descend en passant par $x = 3$ : que se passe-t-il en 3 ?", "Un maximum."]],
};
export const cartes = [
  methode("Résoudre $f(x) = k$ sur un graphique", ["Je trace la ligne horizontale de hauteur $k$", "Je repère tous les points de rencontre", "Je lis les solutions sur l'axe horizontal"]),
  formule("$f(x) < k$ : que regarde-t-on ?", "La partie de la courbe en dessous de la hauteur $k$, lue sur l'axe horizontal"),
  formule("$f(x) < g(x)$ : que regarde-t-on ?", "Là où la courbe de $f$ est en dessous de celle de $g$"),
  formule("Signe et variations : quelle différence ?", "Signe : au-dessus ou en dessous de l'axe\nVariations : ça monte ou ça descend"),
];
export const retenir = ["$f(x) = k$ : les endroits où la courbe est à la hauteur $k$. On lit en bas.", "$f(x) < g(x)$ : là où la courbe de $f$ est en dessous.", "Signe : au-dessus ou en dessous. Variations : ça monte ou ça descend."];
export const labo = niveau();
