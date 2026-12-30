import { E, choix, nombre, ordre, pas, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, G, R, DOUX } from "./outils.js";
const n4 = (v) => String(Math.round(v * 1e4) / 1e4);
const D = [[0, { a: 1, b: 2 }]]; { let a = 1, b = 2; for (;;) { D.push([1, { a: n4(a), b: n4(b) }]); if (b - a <= .2) { D.push([7, { a: n4(a), b: n4(b) }, `${n4(a)} ${n4(b)}`]); break; } const m = (a + b) / 2; D.push([2, { a: n4(a), b: n4(b), m: n4(m) }], [3, { a: n4(a), b: n4(b), m: n4(m) }]); if (m * m < 2) { a = m; D.push([4, { a: n4(a), b: n4(b), m: n4(m) }]); } else { b = m; D.push([6, { a: n4(a), b: n4(b), m: n4(m) }]); } } }
const S = [[0, { u: 1 }], [1, { u: 1, n: 0 }]]; for (let u = 1, n = 0; ;) { S.push([2, { u, n }]); if (u >= 100) { S.push([5, { u, n }, String(n)]); break; } u = 3 * u + 2; S.push([3, { u, n }]); n++; S.push([4, { u, n }]); }
const F = [[4, {}], [0, { n: 4 }], [1, { n: 4, f: 1 }]]; { let f = 1; for (let k = 1; k <= 4; k++) { F.push([2, { n: 4, f, k }]); f *= k; F.push([3, { n: 4, f, k }]); } F.push([4, { f }, "24"]); }
F.forEach((t) => { if (t[0] === 4) t[0] = 5; });
const monte = ["libre", { w: 300, h: 285, init: { n: 100 }, curseurs: { n: { nom: "Points", min: 100, max: 3000, pas: 100 } }, dessine: (sc, s, x) => {
  const L = 270; sc.rect(15, 5, L, L, "none", { stroke: DOUX }); let a = 12345, k = 0, dans = "", hors = ""; const al = () => (a = (a * 48271) % 2147483647) / 2147483647;
  for (let i = 0; i < s.n; i++) { const u = al(), v = al(), p = `M${(15 + L * u).toFixed(1)} ${(275 - L * v).toFixed(1)}h.1`; if (u * u + v * v <= 1) { k++; dans += p; } else hors += p; }
  sc.chemin(dans, G, { "stroke-width": 3.5, "stroke-linecap": "round" }); sc.chemin(hors, R, { "stroke-width": 3.5, "stroke-linecap": "round" }); sc.chemin(`M15 5A${L} ${L} 0 0 1 ${15 + L} 275`, V, { "stroke-width": 2.5 }); x.lire(String.raw`$4 \times \dfrac{${k}}{${s.n}} \approx ${fr(4 * k / s.n, 3)}$`);
} }];
const dicho = ["boucle", { code: ["a, b = 1, 2", "while b - a > 0.2:", "    m = (a + b) / 2", "    if m ** 2 < 2:", "        a = m", "    else:", "        b = m", "print(a, b)"], trace: D }];

export const intro = {
  pourquoi: "Un ordinateur ne réfléchit pas, mais il répète très vite. Les programmes de Terminale utilisent toujours les mêmes idées : répéter jusqu'à un seuil, couper en deux, ou jeter des points au hasard.",
  savoir: ["lire une boucle `while` et une boucle `for` ;", "chercher un seuil et faire une dichotomie ;", "comprendre une simulation."],
  avant: ["`u = 5` range le nombre 5 dans la case nommée `u`.", "`u = u + 1` remplace la valeur de `u` par une valeur de plus."],
};
export const etapes = [
  ...partie("1. Répéter jusqu'à un seuil", [
    cours("Tant que", "`while` veut dire « **tant que** ». Les lignes décalées en dessous sont répétées tant que la condition est vraie.\n\n`while u < 100:` : tant que `u` est plus petit que 100, on recommence.\n\nDès que la condition devient fausse, on sort de la boucle et on passe à la suite."),
    { titre: "Suivre le programme", ...E("$u_0 = 1$ et $u_{n+1} = 3u_n + 2$. Avance ligne par ligne et surveille `u` et `n`.", ["boucle", { code: ["u = 1", "n = 0", "while u < 100:", "    u = 3 * u + 2", "    n = n + 1", "print(n)"], trace: S }], nombre("Quel nombre est affiché ?", 4, String.raw`$1 \to 5 \to 17 \to 53 \to 161$. Il a fallu 4 étapes pour dépasser 100.`)) },
    { titre: "Continuer, pas s'arrêter", ...E("Le piège du bac : la condition dit quand on **continue**.", null, choix("On cherche le premier rang où une suite décroissante passe sous 0,01. Quelle ligne écrire ?", ["`while u >= 0.01:`", "`while u < 0.01:`", "`while u == 0.01:`"], 0, "Tant qu'on n'y est **pas** encore, on continue.", { 1: "Là, la boucle s'arrêterait tout de suite.", 2: "Le double égal teste si c'est exactement 0,01." })) },
  ]),
  ...partie("2. Couper en deux", [
    { titre: "La dichotomie", ...E(String.raw`On cherche $\sqrt 2$, le nombre positif dont le carré vaut 2. On sait qu'il est entre 1 et 2. À chaque tour, on regarde le milieu ` + "`m`" + ", et on garde la bonne moitié. `m ** 2` veut dire $m^2$.", dicho, choix("Que contient toujours l'intervalle entre `a` et `b` ?", [String.raw`$\sqrt 2$`, "Le nombre 1,5", "La valeur de `m`"], 0, String.raw`Si $m^2 < 2$, alors $m$ est trop petit : on garde la moitié droite. À la fin, on sait que $1,375 < \sqrt 2 < 1,5$.`)) },
    { titre: "Être plus précis", ...E("La boucle tourne tant que l'intervalle est trop large.", null, choix(String.raw`Quelle ligne écrire pour connaître $\sqrt 2$ à 0,001 près ?`, ["`while b - a > 0.001:`", "`a, b = 0.001, 2`", "`m = (a + b) / 0.001`"], 0, "`b - a` est la largeur de l'intervalle.")) },
  ]),
  ...partie("3. Une fonction et une boucle for", [
    cours("Le vocabulaire", "`def factorielle(n):` crée une fonction. On lui donne `n`, elle rend un résultat avec `return`.\n\n`for k in range(1, 5):` répète avec `k` qui vaut 1, 2, 3, 4. Le dernier nombre, 5, n'est **pas** compris.\n\n`f = f * k` : on multiplie `f` par `k`, et on garde le résultat."),
    { titre: "Calculer $4!$", ...E(String.raw`Rappel : $4! = 1 \times 2 \times 3 \times 4$.`, ["boucle", { code: ["def factorielle(n):", "    f = 1", "    for k in range(1, n + 1):", "        f = f * k", "    return f", "print(factorielle(4))"], trace: F }], choix("Pourquoi `range(1, n + 1)` et pas `range(n)` ?", ["Pour multiplier par 1, 2, …, n sans passer par 0", "Pour aller plus vite", "C'est la même chose"], 0, "`range(n)` commence à 0 : on multiplierait par 0, et le résultat serait toujours 0.")) },
  ]),
  ...partie("4. Le hasard pour calculer", [
    { titre: "Jeter des points", ...E(String.raw`On jette des points au hasard dans un carré de côté 1. Le quart de disque a pour aire $\dfrac{\pi}{4}$. La part des points qui tombent dedans, en vert, est à peu près cette aire.`, monte, choix("Pourquoi multiplie-t-on cette part par 4 ?", [String.raw`Pour obtenir une valeur approchée de $\pi$`, "Parce que le carré a 4 côtés", "Pour avoir plus de points"], 0, "Avec plus de points, c'est plus précis, mais lentement. On appelle cela la méthode de **Monte-Carlo**, du nom d'un casino.")) },
    { titre: "Écrire la simulation", ...E("`random()` donne un nombre au hasard entre 0 et 1. Un point $(x\\,;y)$ est dans le quart de disque quand $x^2 + y^2 \\leqslant 1$. `k` compte les points dedans.", null, ordre("Remets les lignes dans l'ordre.", ["`k = 0`", "`for i in range(n):`", "`x, y = random(), random()`", "`if x * x + y * y <= 1:`", "`k = k + 1`", "`return 4 * k / n`"], ["`return k`", "`while k < n:`"], "On part de 0, on répète, on tire un point, on teste, on compte. À la fin, on renvoie la part multipliée par 4.")) },
  ]),
  ...partie("5. Avancer pas à pas", [
    { titre: "La méthode d'Euler", ...E("Pour $y' = y$ avec un pas de 0,5, chaque nouvelle valeur est l'ancienne plus 0,5 fois l'ancienne. `L[-1]` est la **dernière** valeur de la liste, et `append` ajoute à la fin.\n\nOn part de `L = [1]` et on répète 2 fois `L.append(L[-1] + 0.5 * L[-1])`.", null, choix("Que contient `L` à la fin ?", ["`[1, 1.5, 2.25]`", "`[1, 1.5, 2]`", "`[1.5, 2.25]`"], 0, "$1 + 0,5 = 1,5$, puis $1,5 + 0,75 = 2,25$.", { 1: "Au second tour, on ajoute 0,5 × 1,5, pas 0,5.", 2: "Le 1 du départ reste dans la liste." })) },
  ]),
];
export const defi = [E("**Défi.** Une dichotomie part de l'intervalle $[0\\,;8]$ et s'arrête dès que la largeur est inférieure ou égale à $0,5$.", null, nombre("Combien de tours de boucle ?", 4, String.raw`$8 \to 4 \to 2 \to 1 \to 0,5$ : quatre tours.`, { i: "Divise la largeur par 2 à chaque tour." }))];
export const fiche = {
  idee: "Peu de programmes au bac, et toujours les mêmes : seuil, dichotomie, somme ou produit, simulation, Euler.",
  cours: [["`while`", "Répète **tant que** la condition est vraie. On ne sait pas combien de tours à l'avance."], ["`for k in range(a, b)`", "Répète avec `k` de `a` jusqu'à `b - 1`."], ["`def` et `return`", "`def` crée une fonction, `return` donne son résultat et termine."], ["Dichotomie", "On coupe l'intervalle en deux et on garde la moitié qui contient la solution."], ["Monte-Carlo", "La part des points tirés au hasard donne une aire approchée."]],
  methodes: [["Lire un programme", ["Fais un tableau avec une colonne par variable.", "Exécute ligne par ligne, et écris chaque nouvelle valeur.", "À chaque tour, reteste la condition."], "u : 1, 5, 17, 53, 161. n : 0, 1, 2, 3, 4."], ["Écrire une recherche de seuil", ["Départ : `u` et `n = 0`.", "`while` suivi du **contraire** du but.", "Dans la boucle : nouveau `u`, puis `n = n + 1`.", "Renvoie `n`."], "But : dépasser 100. Condition : `while u < 100:`"]],
  pieges: [["Écrire le but dans le `while`.", "On écrit la condition pour **continuer**."], ["`range(1, n)` va jusqu'à `n`.", "Il s'arrête à `n - 1`."], ["Oublier de décaler les lignes.", "C'est le décalage qui dit ce qui est dans la boucle."]],
  test: [["Que parcourt `range(2, 6)` ?", "2, 3, 4, 5"], ["`u = 3` puis `u = 2 * u + 1` : que vaut `u` ?", "7"], ["But : passer sous 5. Quelle condition ?", "`while u >= 5:`"]],
};
export const cartes = [
  formule("Que veut dire `while u < 100:` ?", "Tant que u est plus petit que 100, on répète"),
  methode("Chercher un seuil avec `while`", ["Je pars de `u` et `n = 0`", "J'écris `while` avec le contraire du but", "Je calcule le nouveau `u`, puis `n = n + 1`", "Je renvoie `n`"]),
  formule("Que parcourt `range(1, n + 1)` ?", "1, 2, 3, … jusqu'à n"),
  methode("Un tour de dichotomie", ["Je calcule le milieu `m = (a + b) / 2`", "Je teste de quel côté est la solution", "Je remplace `a` ou `b` par `m`"]),
];
export const retenir = ["`while` : on écrit la condition pour **continuer**.", "Dichotomie : on garde la moitié qui contient la solution.", "Monte-Carlo : la part des points donne une aire approchée."];
export const labo = monte;
