import { r, E, choix, but, paires, ordre, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, G, O, DOUX } from "./outils.js";


const sq = (k) => (Number.isInteger(Math.sqrt(k)) ? String(Math.sqrt(k)) : `\\sqrt{${k}}`);
const F5 = [
  ["$x^2$", (x) => x * x, (k) => k < 0 ? [] : k === 0 ? [[0, "0"]] : [[-Math.sqrt(k), "-" + sq(k)], [Math.sqrt(k), sq(k)]]],
  ["$x^3$", (x) => x ** 3, (k) => [[Math.cbrt(k), k === 1 || k === 0 || k === -1 ? String(k) : `\\approx ${fr(Math.cbrt(k))}`]]],
  [r`$\dfrac{1}{x}$`, (x) => (Math.abs(x) < .1 ? NaN : 1 / x), (k) => k ? [[1 / k, k === 1 || k === -1 ? String(k) : `\\dfrac{1}{${k}}`]] : []],
  [r`$\sqrt x$`, (x) => (x < 0 ? NaN : Math.sqrt(x)), (k) => k < 0 ? [] : [[k * k, String(k * k)]]],
  ["$|x|$", Math.abs, (k) => k < 0 ? [] : k === 0 ? [[0, "0"]] : [[-k, "-" + k], [k, String(k)]]],
];
const lab = (p = {}, choixF = [0, 1, 2, 3, 4]) => ["libre", { w: 340, h: 262, init: { f: choixF[0], k: 1, ...p }, choix: "f", boutons: choixF.length > 1 ? choixF.map((i) => [F5[i][0], i]) : undefined, curseurs: { k: { nom: "Hauteur $k$", min: -4, max: 5 } }, dessine: (sc, s, x) => {
  const [n, f, sol] = F5[s.f], e = 26, X = (v) => 170 + (s.f === 3 ? -130 + 16 * v : 32 * v), Y = (v) => 150 - e * v, xm = s.f === 3 ? [-2, 13] : [-5, 5];
  for (let i = xm[0]; i <= xm[1]; i++) { sc.seg(X(i), 4, X(i), 258, "#1f2338", { "stroke-width": 1 }); if (i && (s.f !== 3 || i % 2 === 0)) sc.txt(X(i), 163, i, DOUX, { "font-size": 9 }); } for (let i = -4; i <= 5; i++) { sc.seg(4, Y(i), 336, Y(i), "#1f2338", { "stroke-width": 1 }); if (i) sc.txt(X(0) - 9, Y(i) + 3, i, DOUX, { "font-size": 9 }); }
  sc.seg(4, 150, 336, 150, DOUX); sc.seg(X(0), 4, X(0), 258, DOUX);
  const tr = (cond, c, w) => { let t = "", up = true; for (let i = 0; i <= 500; i++) { const u = xm[0] + (xm[1] - xm[0]) * i / 500, v = f(u); if (!Number.isFinite(v) || v > 5.6 || v < -4.1 || !cond(v)) { up = true; continue; } t += `${up ? "M" : "L"}${X(u).toFixed(1)} ${Y(v).toFixed(1)}`; up = false; } sc.chemin(t, c, { "stroke-width": w }); };
  tr(() => true, V, 2.5); tr((v) => v < s.k, G, 4.5); sc.seg(4, Y(s.k), 336, Y(s.k), O, { "stroke-dasharray": "5 4" });
  const S = sol(s.k); for (const [u] of S) if (X(u) < 336) { sc.seg(X(u), Y(s.k), X(u), 150, O, { "stroke-dasharray": "3 4" }); sc.rond(X(u), Y(s.k), 5.5, O); }
  x.lire(`${n.slice(0, -1)} = ${s.k}$ : ${S.length ? S.map(([, t]) => `$${t.startsWith("\\approx") ? "x " : "x = "}${t}$`).join(" ou ") : "aucune solution"}`);
} }];

export const intro = {
  pourquoi: "Quel est le côté d'un carré dont l'aire ne dépasse pas 20 m² ? Une équation donne une valeur précise. Une inéquation donne toute une zone de valeurs. Un simple croquis de la courbe évite presque toutes les erreurs.",
  savoir: [r`résoudre $x^2 = k$, $\dfrac{1}{x} = k$, $\sqrt x = k$, $x^3 = k$ et $|x| = k$ ;`, r`résoudre $x^2 < k$, $\dfrac{1}{x} < k$ et les autres, avec un croquis.`],
  avant: ["Résoudre $f(x) = k$ : chercher où la courbe est à la hauteur $k$.", "La forme des courbes de référence.", "Les intervalles."],
};
export const etapes = [
  ...partie("1. Les équations", [
    { titre: "Une ligne horizontale", ...E("Choisis une fonction, puis change la hauteur $k$. Les points orange montrent où la courbe est à cette hauteur. Les solutions se lisent en bas.", lab(), but("Trouve une fonction et un $k$ pour lesquels il n'y a **aucune** solution.", (s) => F5[s.f][2](s.k).length === 0, { f: 0, k: -2 }, "Par exemple, $x^2$ n'est jamais négatif : aucun $x$ ne donne $-2$.", "Essaie $x^2$ avec une hauteur négative.")) },
    cours("Combien de solutions ?", r`$x^2 = k$ : deux si $k > 0$, ce sont $\sqrt k$ et $-\sqrt k$.` + "\n\n" + r`$|x| = k$ : deux si $k > 0$, ce sont $k$ et $-k$.` + "\n\n" + r`$\sqrt x = k$ : une si $k \geqslant 0$, c'est $k^2$.` + "\n\n" + r`$\dfrac{1}{x} = k$ : une si $k \neq 0$, c'est $\dfrac{1}{k}$.` + "\n\n$x^3 = k$ : toujours une seule."),
    { titre: "À toi", ...E("", null, paires("Associe chaque équation à ses solutions.", [["$x^2 = 9$", "$3$ et $-3$"], [r`$\sqrt x = 9$`, "$81$"], [r`$\dfrac{1}{x} = 9$`, r`$\dfrac{1}{9}$`], ["$x^3 = 27$", "$3$"], ["$|x| = 9$", "$9$ et $-9$"]], r`Pour $\sqrt x = 9$, on cherche le nombre dont la racine vaut 9 : $9^2 = 81$.`)) },
    { titre: "Isoler d'abord", ...E("Quand la fonction de référence est entourée d'autres calculs, on l'isole.", null, pas(r`Résous $2x^2 - 5 = 13$.`, [["$2x^2 - 5 = 13$", [["$2x^2 = 18$", true], ["$2x^2 = 8$", false, "On **ajoute** 5 des deux côtés."]], "Enlève le $-5$."], ["$2x^2 = 18$", [["$x^2 = 9$", true], ["$x^2 = 36$", false, "On **divise** par 2."]], "Enlève le 2."], ["$x^2 = 9$", [["$x = 3$ ou $x = -3$", true], ["$x = 3$", false, "Il manque une solution."]], "Résous."]], r`$S = \{-3\,;3\}$`, "")) },
  ]),
  ...partie("2. Les inéquations avec un carré", [
    { titre: "La partie verte", ...E("Ici, la courbe est **verte** là où $x^2 < k$ : sous la ligne orange. Règle la hauteur sur 4.", lab({ k: 1 }, [0]), but("Règle $k = 4$, puis regarde de où à où va la partie verte.", (s) => s.k === 4, { f: 0, k: 4 }, r`Elle va de $-2$ à $2$. Donc $x^2 < 4$ a pour solutions $]-2\,;2[$.`)) },
    cours("Entre, ou dehors", r`Pour $k > 0$ :` + "\n\n" + r`$x^2 < k$ : on est **entre** les deux racines, $]-\sqrt k\,;\sqrt k[$.` + "\n\n" + r`$x^2 > k$ : on est **dehors**, $]-\infty\,;-\sqrt k[\ \cup\ ]\sqrt k\,;+\infty[$.` + "\n\nInutile de l'apprendre par cœur : on dessine le U et une ligne."),
    { titre: "Le piège classique", ...E("", lab({ k: 4 }, [0]), choix(r`Quelles sont les solutions de $x^2 > 4$ ?`, [r`$]-\infty\,;-2[\ \cup\ ]2\,;+\infty[$`, r`$]2\,;+\infty[$`, r`$]-2\,;2[$`], 0, "Il y a aussi les négatifs : $(-5)^2 = 25 > 4$. Le croquis montre les deux branches.", { 1: "Teste $x = -5$." })) },
    { titre: "Avec ou égal", ...E("", null, choix(r`Un carré a une aire d'au plus 20 m². On cherche son côté $x$, qui est positif. Quelles sont les solutions ?`, [r`$[0\,;\sqrt{20}]$`, r`$[-\sqrt{20}\,;\sqrt{20}]$`, r`$[0\,;10]$`], 0, r`$x^2 \leqslant 20$ donne $-\sqrt{20} \leqslant x \leqslant \sqrt{20}$, et une longueur est positive. $\sqrt{20} \approx 4,5$ m.`)) },
  ]),
  ...partie("3. Les autres fonctions", [
    exemple("Avec une racine carrée", r`Résoudre $\sqrt x < 3$.`, [[r`$x \geqslant 0$`, "Sinon, la racine n'existe pas. On commence toujours par là."], [r`$\sqrt x < \sqrt 9$`, "On écrit 3 comme une racine."], ["$x < 9$", "La fonction racine garde l'ordre."], [r`$S = [0\,;9[$`, "On garde les deux conditions."]]),
    { titre: "Avec un inverse", ...E("La courbe est verte sous la ligne. Regarde bien **les deux morceaux** de la courbe.", lab({ f: 2, k: 2 }, [2]), choix(r`Quelles sont les solutions de $\dfrac{1}{x} < 2$ ?`, [r`Les négatifs, et les nombres plus grands que $\dfrac{1}{2}$`, r`Seulement les nombres plus grands que $\dfrac{1}{2}$`, r`Les nombres plus petits que $\dfrac{1}{2}$`], 0, r`L'inverse d'un négatif est négatif, donc plus petit que 2. $S = ]-\infty\,;0[\ \cup\ ]\dfrac{1}{2}\,;+\infty[$.`, { 1: "Et $x = -1$ ? Son inverse est $-1$." })) },
    { titre: "Avec un cube", ...E("La fonction cube garde toujours l'ordre : c'est la plus simple.", null, choix("Résous $x^3 > 8$.", ["$x > 2$", "$x > 2$ ou $x < -2$", "$x > 4$"], 0, "$8 = 2^3$, et l'ordre est gardé. Pas de deuxième morceau : $(-3)^3 = -27$.")) },
    { titre: "Avec une valeur absolue", ...E("Pense à la distance à 0.", null, choix(r`Résous $|x| \geqslant 5$.`, [r`$]-\infty\,;-5]\ \cup\ [5\,;+\infty[$`, r`$[-5\,;5]$`, r`$[5\,;+\infty[$`], 0, "Être à au moins 5 pas de 0, d'un côté ou de l'autre.")) },
  ]),
];
export const defi = [E("**Défi.** Deux conditions à la fois. Dessine le U et deux lignes.", null, choix(r`Résous $1 \leqslant x^2 \leqslant 9$.`, [r`$[-3\,;-1]\ \cup\ [1\,;3]$`, r`$[1\,;3]$`, r`$[-3\,;3]$`], 0, "Entre $-1$ et $1$, le carré est plus petit que 1. On garde les deux morceaux qui restent."))];
export const fiche = {
  idee: "On dessine la courbe et une ligne horizontale à la hauteur $k$. Les solutions se lisent sur l'axe horizontal.",
  cours: [["Équations", r`$x^2 = k$ ($k > 0$) : $\pm\sqrt k$` + "\n\n" + r`$\dfrac{1}{x} = k$ ($k \neq 0$) : $\dfrac{1}{k}$` + "\n\n" + r`$\sqrt x = k$ ($k \geqslant 0$) : $k^2$` + "\n\n" + r`$|x| = k$ ($k > 0$) : $\pm k$`], ["Inéquations avec un carré", r`$x^2 < k$ : $]-\sqrt k\,;\sqrt k[$` + "\n\n" + r`$x^2 > k$ : $]-\infty\,;-\sqrt k[\ \cup\ ]\sqrt k\,;+\infty[$`]],
  methodes: [["Résoudre une inéquation de référence", ["Isole la fonction de référence.", "Fais un croquis et trace la ligne à la hauteur $k$.", "Trouve les points de rencontre.", "Garde ce qui est sous la ligne, ou au-dessus, et lis en bas."], r`$x^2 < 4$ : $]-2\,;2[$`]],
  pieges: [["$x^2 > 4$ donc $x > 2$.", "Il manque $x < -2$."], [r`$\sqrt x < 3$ donc $x < 9$.`, r`Il faut aussi $x \geqslant 0$.`], [r`$\dfrac{1}{x} < 2$ donc $x > \dfrac{1}{2}$.`, "Il manque tous les négatifs."]],
  test: [["$x^2 = 7$ ?", r`$\sqrt 7$ et $-\sqrt 7$`], [r`$x^2 \leqslant 16$ ?`, r`$[-4\,;4]$`], [r`$\sqrt x > 2$ ?`, r`$]4\,;+\infty[$`]],
};
export const cartes = [
  formule("Solutions de $x^2 < k$, avec $k > 0$", r`$]-\sqrt k\,;\sqrt k[$ : entre les deux`),
  formule("Solutions de $x^2 > k$, avec $k > 0$", r`$]-\infty\,;-\sqrt k[\ \cup\ ]\sqrt k\,;+\infty[$ : dehors`),
  formule(r`Solution de $\sqrt x = k$ et de $\dfrac{1}{x} = k$`, r`$k^2$ (si $k \geqslant 0$)` + "\n" + r`$\dfrac{1}{k}$ (si $k \neq 0$)`),
  methode("Résoudre une inéquation avec une fonction de référence", ["J'isole la fonction", "Je dessine la courbe et la ligne à la hauteur $k$", "Je lis les solutions sur l'axe horizontal"]),
  methode(r`Résoudre $\sqrt x < 3$`, [r`Il faut $x \geqslant 0$`, r`$\sqrt x < \sqrt 9$ donc $x < 9$`, r`$S = [0\,;9[$`]),
];
export const retenir = [r`$x^2 < k$ : entre $-\sqrt k$ et $\sqrt k$. $x^2 > k$ : dehors.`, "Un croquis avec une ligne horizontale évite d'oublier un morceau.", r`Avec $\sqrt x$, on n'oublie pas $x \geqslant 0$.`];
export const labo = lab();
