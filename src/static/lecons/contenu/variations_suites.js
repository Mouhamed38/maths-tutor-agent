import { E, choix, nombre, but, tri, pas } from "../dsl.js";
import { fr } from "../base.js";
import { r, O, G, B, DOUX, nuage } from "./outils.js";
const h = (x) => x / 2 + 3;
const terme = (n) => { let u = 0; for (let k = 0; k < n; k++) u = h(u); return u; };
const toile = ["repere", { x: [0, 8], y: [0, 8], h: 320, init: { n: 0 }, curseurs: { n: { nom: "Étapes $n$", max: 8 } }, courbes: [{ f: (x) => x, c: DOUX }, { f: h, c: B }], plus: (d, s) => {
  for (let k = 0; k < s.n; k++) { const u = terme(k), w = h(u); d.seg(u, u, u, w, O, { "stroke-width": 2 }); d.seg(u, w, w, w, O, { "stroke-width": 2 }); }
  const u = terme(s.n); d.seg(u, 0, u, u, G, { "stroke-dasharray": "3 4" }); d.pt(u, 0, "", G);
}, lecture: (s) => r`$u_{${s.n}} ${s.n > 3 ? r`\approx` : "="} ${fr(terme(s.n), 3)}$` }];
/** Exécution de : n = 0 ; u = 1 ; while u < 50 ; u = 3 * u ; n = n + 1 ; print(n) */
const trace = [[0, { n: 0 }], [1, { n: 0, u: 1 }]];
for (let n = 0, u = 1; ;) { trace.push([2, { n, u }]); if (u >= 50) { trace.push([5, { n, u }, String(n)]); break; } u *= 3; trace.push([3, { n, u }]); n++; trace.push([4, { n, u }]); }
const parab = (n) => n * n - 6 * n + 10;
export const etapes = [
  { titre: "Ça monte ou ça descend ?", ...E("Une suite est [[croissante|Chaque terme est plus grand que le précédent, ou égal.]] si $u_{n+1} \\geqslant u_n$ pour tout $n$, décroissante si $u_{n+1} \\leqslant u_n$. Promène-toi sur les termes de $u_n = n^2 - 6n + 10$.", nuage(parab, { x: [-.5, 6.5], y: [0, 11], N: 6, curseurs: { n: { nom: "$n$", max: 5 } }, init: { n: 0 }, plus: (d, s) => { d.seg(s.n, parab(s.n), s.n + 1, parab(s.n + 1), parab(s.n + 1) > parab(s.n) ? G : O, { "stroke-width": 4 }); }, lecture: (s) => { const e = parab(s.n + 1) - parab(s.n); return r`$u_{${s.n + 1}} - u_{${s.n}} = ${fr(e)}$ : ça ${e > 0 ? "monte" : "descend"}`; } }), nombre("À partir de quel rang la suite devient-elle croissante ?", 3, "Les écarts sont $-5\\,;-3\\,;-1\\,;1\\,;3$… Ils deviennent positifs à partir de $u_4 - u_3$ : la suite est croissante **à partir du rang 3**.", { i: "Cherche où la différence change de signe." })) },
  { titre: "La méthode : le signe de la différence", ...E("On calcule $u_{n+1} - u_n$ et on regarde son **signe**.", null, pas("Étudie les variations de $u_n = n^2 + 3n$.", [["$u_{n+1} - u_n$", [["$(n+1)^2 + 3(n+1) - (n^2 + 3n)$", true], ["$n^2 + 1 + 3n + 1 - (n^2 + 3n)$", false, "On remplace $n$ par $(n+1)$, avec des parenthèses."]], "Écris la différence."], ["$n^2 + 2n + 1 + 3n + 3 - n^2 - 3n$", [["$= 2n + 4$", true], ["$= 2n + 1$", false, "N'oublie pas le 3 qui vient de $3(n + 1)$."]], "Simplifie."], ["$2n + 4$", [["Positif, car $n \\geqslant 0$", true], ["Ça dépend de $n$", false, "$n$ est un rang : il n'est jamais négatif."]], "Quel est son signe ?"]], "$(u_n)$ est croissante", "")) },
  E("", null, tri("Croissante ou décroissante ?", ["Croissante", "Décroissante", "Ni l'une ni l'autre"], [["$u_n = 5 - 3n$", 1], ["$u_n = 2^n$", 0], [r`$u_n = 0,7^n$`, 1], ["$u_{n+1} = u_n + 4$", 0], ["$u_n = (-1)^n$", 2]], "Arithmétique : le signe de $r$ décide. $q^n$ : croissante si $q > 1$, décroissante si $0 < q < 1$. $(-1)^n$ saute sans arrêt entre $1$ et $-1$.")),
  { titre: "Vers où va la suite ?", ...E(r`Choisis une suite et avance loin dans les rangs. Vers quoi tendent les termes ?`, ["libre", { w: 360, h: 190, init: { k: 0, n: 1 }, boutons: [["$1 + \\dfrac{4}{n}$", 0], ["$0,5n$", 1], ["$3 + (-1)^n$", 2]], choix: "k", curseurs: { n: { nom: "Aller jusqu'à $n$", min: 1, max: 40 } }, dessine: (sc, s, x) => {
    const f = [(n) => 1 + 4 / n, (n) => .5 * n, (n) => 3 + (-1) ** n][s.k], Y = (v) => 165 - 28 * v, X = (n) => 30 + 8 * n;
    for (let v = 0; v <= 5; v++) { sc.seg(30, Y(v), 355, Y(v), v ? "#1f2338" : DOUX); sc.txt(18, Y(v) + 4, v, DOUX, { "font-size": 10 }); }
    if (!s.k) sc.seg(30, Y(1), 355, Y(1), G, { "stroke-dasharray": "5 4" });
    for (let n = 1; n <= s.n; n++) if (f(n) <= 5.5) sc.rond(X(n), Y(f(n)), 3.5, n === s.n ? O : B);
    for (let n = 10; n <= 40; n += 10) sc.txt(X(n), 182, n, DOUX, { "font-size": 10 });
    x.lire(r`$u_{${s.n}} ${s.k || Number.isInteger(400 / s.n) ? "=" : r`\approx`} ${fr(f(s.n), 2)}$`);
  } }], choix(r`Quelle est la limite de $u_n = 1 + \dfrac{4}{n}$ ?`, ["1", "0", "5", r`$+\infty$`], 0, r`$\dfrac{4}{n}$ devient aussi petit qu'on veut : $u_n$ s'approche de **1**. $0,5n$ tend vers $+\infty$, et $3 + (-1)^n$ n'a pas de limite.`, { 1: r`C'est $\dfrac{4}{n}$ qui tend vers 0. Il reste le 1.` })) },
  { titre: "Suivre une récurrence sur un dessin", ...E(r`$u_0 = 0$ et $u_{n+1} = \dfrac{u_n}{2} + 3$. On monte à la droite bleue pour calculer le terme suivant, puis on le reporte grâce à la droite $y = x$. Avance étape par étape.`, toile, nombre("De quel nombre les termes s'approchent-ils ?", 6, r`L'escalier se coince au croisement des deux droites : $x = \dfrac{x}{2} + 3 \iff x = 6$. La suite tend vers **6**.`, { i: "Regarde où se croisent les deux droites." })) },
  { titre: "Franchir un seuil", ...E("$u_0 = 1$ et $u_{n+1} = 3u_n$. Quel est le premier rang où $u_n \\geqslant 50$ ? Exécute le programme ligne par ligne.", ["boucle", { code: ["n = 0", "u = 1", "while u < 50:", "    u = 3 * u", "    n = n + 1", "print(n)"], trace }], nombre("Quelle valeur s'affiche à la fin ?", 4, "$1, 3, 9, 27, 81$ : on dépasse 50 au rang 4. **Tant que** le seuil n'est pas atteint, on continue.")) },
  E("$u_n = 100 \\times 0,5^n$. On cherche le premier rang où $u_n < 10$.", null, choix("Quelle condition écrire après **while** ?", ["u >= 10", "u < 10", "u == 10", "n < 10"], 0, "On continue **tant que** l'objectif n'est pas atteint : la condition est le **contraire** de ce qu'on cherche.", { 1: "Avec cette condition, la boucle ne démarrerait même pas : 100 n'est pas inférieur à 10." })),
];
export const defi = [E(r`**Défi.** $u_n = \dfrac{2n + 1}{n}$ pour $n \geqslant 1$.`, null, nombre("Vers quel nombre tend cette suite ?", 2, r`$\dfrac{2n+1}{n} = 2 + \dfrac{1}{n}$, et $\dfrac{1}{n}$ tend vers 0.`, { i: "Sépare la fraction en deux." }))];
export const retenir = ["Le signe de $u_{n+1} - u_n$ donne le sens de variation.", "Limite : le nombre dont les termes s'approchent autant qu'on veut, s'il existe.", "Seuil : boucle while, avec la condition contraire de l'objectif."];
export const labo = toile;
