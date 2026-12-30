import { r, E, choix, nombre, tri, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { B, G, O, DOUX, nuage } from "./outils.js";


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

const LIM = [["$1 + \\dfrac{4}{n}$", (n) => 1 + 4 / n], ["$0,5n$", (n) => .5 * n], ["$3 + (-1)^n$", (n) => 3 + (-1) ** n]];
const loin = ["libre", { w: 360, h: 190, init: { k: 0, n: 1 }, boutons: LIM.map(([t], i) => [t, i]), choix: "k", curseurs: { n: { nom: "Aller jusqu'à $n$", min: 1, max: 40 } }, dessine: (sc, s, x) => {
  const f = LIM[s.k][1], Y = (v) => 165 - 28 * v, X = (n) => 30 + 8 * n;
  for (let v = 0; v <= 5; v++) { sc.seg(30, Y(v), 355, Y(v), v ? "#1f2338" : DOUX); sc.txt(18, Y(v) + 4, v, DOUX, { "font-size": 10 }); }
  if (!s.k) sc.seg(30, Y(1), 355, Y(1), G, { "stroke-dasharray": "5 4" });
  for (let n = 1; n <= s.n; n++) if (f(n) <= 5.5) sc.rond(X(n), Y(f(n)), 3.5, n === s.n ? O : B);
  for (let n = 10; n <= 40; n += 10) sc.txt(X(n), 182, n, DOUX, { "font-size": 10 });
  x.lire(r`$u_{${s.n}} ${s.k || Number.isInteger(400 / s.n) ? "=" : r`\approx`} ${fr(f(s.n), 2)}$`);
} }];
const marche = nuage(parab, { x: [-.5, 6.5], y: [0, 11], N: 6, curseurs: { n: { nom: "$n$", max: 5 } }, init: { n: 0 }, plus: (d, s) => { d.seg(s.n, parab(s.n), s.n + 1, parab(s.n + 1), parab(s.n + 1) > parab(s.n) ? G : O, { "stroke-width": 4 }); }, lecture: (s) => { const e = parab(s.n + 1) - parab(s.n); return r`De $u_{${s.n}} = ${parab(s.n)}$ à $u_{${s.n + 1}} = ${parab(s.n + 1)}$ : $${e > 0 ? "+" : ""}${fr(e)}$, ça ${e > 0 ? "monte" : "descend"}`; } });
export const intro = {
  pourquoi: "Une population va-t-elle grandir ou disparaître ? Un médicament aura-t-il quitté le sang demain ? À partir de quelle année l'épargne dépassera-t-elle 10 000 € ? Pour répondre, on regarde **le comportement** de la suite : son sens, sa destination et le moment où elle franchit une valeur.",
  savoir: ["dire si une suite monte ou descend, et le prouver ;", "deviner vers quel nombre elle se dirige ;", "trouver le premier rang où elle dépasse une valeur, avec Python."],
  avant: ["Calculer les termes d'une suite.", r`Développer : $(n + 1)^2 = n^2 + 2n + 1$.`],
};
export const etapes = [
  ...partie("1. Monter ou descendre", [
    { titre: "Suivre la suite pas à pas", ...E("Voici les termes de $u_n = n^2 - 6n + 10$. Déplace $n$ : le trait montre si on monte (vert) ou si on descend (orange) en passant au terme suivant.", marche, nombre("À partir de quel rang la suite ne fait-elle plus que monter ?", 3, "De $u_3 = 1$ à $u_4 = 2$, on monte, et cela continue ensuite.", { i: "Cherche le premier trait vert, et lis le rang de son point de départ." })) },
    cours("Deux mots", "Une suite est **croissante** si chaque terme est plus grand que le précédent, ou égal : $u_{n+1} \\geqslant u_n$.\n\nElle est **décroissante** si chaque terme est plus petit que le précédent, ou égal : $u_{n+1} \\leqslant u_n$.\n\nLe signe $\\geqslant$ se lit « plus grand ou égal »."),
    E("L'écart entre un terme et le suivant se calcule avec une soustraction : $u_{n+1} - u_n$. Regarde cet écart sous la figure.", marche, choix("Si $u_{n+1} - u_n$ est positif, que fait la suite entre ces deux rangs ?", ["Elle monte", "Elle descend", "On ne peut pas savoir"], 0, "« Le suivant moins l'actuel » est positif : le suivant est plus grand. S'il est négatif, la suite descend.")),
  ]),
  ...partie("2. Prouver le sens de variation", [
    exemple("La méthode sur un exemple", "On étudie $u_n = 3n - 5$. On cherche le **signe** de $u_{n+1} - u_n$.", [["$u_{n+1} = 3(n + 1) - 5 = 3n - 2$", "On remplace $n$ par $n + 1$, puis on développe."], ["$u_{n+1} - u_n = 3n - 2 - (3n - 5)$", "Le suivant moins l'actuel. On garde les parenthèses."], ["$= 3n - 2 - 3n + 5 = 3$", "Le signe moins change tous les signes de la parenthèse."], ["$3 > 0$ : la suite est croissante", "L'écart est toujours positif, donc on monte à chaque pas."]]),
    { titre: "À toi, avec un carré", ...E("", null, pas("Étudie le sens de variation de $u_n = n^2 + 3n$.", [["$u_{n+1} = $ ?", [["$(n+1)^2 + 3(n+1)$", true], ["$n^2 + 1 + 3n + 1$", false, "On remplace $n$ par $(n+1)$, avec des parenthèses."]], "Écris le terme suivant."], ["$(n+1)^2 + 3(n+1)$", [["$n^2 + 5n + 4$", true], ["$n^2 + 3n + 4$", false, r`$(n+1)^2 = n^2 + 2n + 1$ : il ne faut pas oublier $2n$.`]], "Développe."], ["$n^2 + 5n + 4 - (n^2 + 3n)$", [["$2n + 4$", true], ["$8n + 4$", false, "On enlève $3n$, on ne l'ajoute pas."]], "Calcule la différence."], ["$2n + 4$", [["Positif, car $n$ est positif ou nul", true], ["Ça dépend de $n$", false, "$n$ est un rang : 0, 1, 2, 3… Il n'est jamais négatif."]], "Quel est son signe ?"]], "La suite est croissante", "")) },
    { titre: "Sans calcul", ...E("Pour les suites arithmétiques, le signe de la raison suffit. Pour $q^n$, on regarde si $q$ est plus grand ou plus petit que 1.", null, tri("Range chaque suite.", ["Croissante", "Décroissante"], [["$u_{n+1} = u_n + 4$", 0], ["$u_n = 5 - 3n$", 1], ["$u_n = 2^n$", 0], ["$u_n = 0,7^n$", 1]], "$u_n = 5 - 3n$ perd 3 à chaque pas. $0,7^n$ : multiplier par 0,7 un nombre positif le rend plus petit.")) },
  ]),
  ...partie("3. Vers où va la suite ?", [
    { titre: "Avancer très loin", ...E("Garde la première suite, $1 + \\dfrac{4}{n}$, et avance jusqu'au rang 40. Regarde la ligne verte.", loin, choix("De quel nombre les termes s'approchent-ils ?", ["1", "0", "5"], 0, r`$\dfrac{4}{n}$ devient de plus en plus petit : 4, puis 2, puis 1,33… puis 0,1. Il ne reste presque que le 1.`, { 1: r`C'est $\dfrac{4}{n}$ qui s'approche de 0. Il reste le 1 devant.` })) },
    cours("La limite", "Quand les termes s'approchent d'un nombre, aussi près qu'on veut, ce nombre s'appelle la **limite** de la suite. La limite de $1 + \\dfrac{4}{n}$ est 1.\n\nEssaie les deux autres suites. $0,5n$ dépasse tous les nombres : sa limite est $+\\infty$, qu'on lit « plus l'infini ». $3 + (-1)^n$ saute entre 2 et 4 sans se décider : elle n'a pas de limite.", loin),
    { titre: "À toi", ...E(r`Quand $n$ devient très grand, $\dfrac{1}{n}$ devient très petit.`, null, paires("Associe chaque suite à sa limite.", [[r`$7 + \dfrac{1}{n}$`, "7"], [r`$\dfrac{5}{n}$`, "0"], ["$3n + 1$", r`$+\infty$`], [r`$2 - \dfrac{3}{n}$`, "2"]], r`Le morceau avec $n$ en bas s'efface. $3n + 1$ grandit sans s'arrêter.`)) },
    { titre: "Voir la limite d'une récurrence", ...E(r`$u_0 = 0$ et $u_{n+1} = \dfrac{u_n}{2} + 3$. Les deux droites servent à calculer : on **monte** jusqu'à la droite bleue pour lire le terme suivant, puis on va **à droite** jusqu'à la droite grise pour le reporter en bas. Avance étape par étape.`, toile, nombre("De quel nombre les termes s'approchent-ils ?", 6, "L'escalier se bloque là où les deux droites se croisent, en 6. Les termes sont $0\\,;3\\,;4,5\\,;5,25$… et se rapprochent de 6.", { i: "Regarde où les deux droites se croisent." })) },
  ]),
  ...partie("4. Franchir un seuil", [
    { titre: "Tant que ce n'est pas atteint, on continue", ...E("$u_0 = 1$ et on multiplie par 3 à chaque étape. On cherche le premier rang où le terme atteint 50. En Python, **while** veut dire « tant que » : tant que u est plus petit que 50, on calcule le terme suivant.\n\nExécute le programme ligne par ligne.", ["boucle", { code: ["n = 0", "u = 1", "while u < 50:", "    u = 3 * u", "    n = n + 1", "print(n)"], trace }], nombre("Quelle valeur s'affiche à la fin ?", 4, "$1, 3, 9, 27, 81$ : le terme de rang 4 est le premier à atteindre 50.")) },
    E("La variable n sert de compteur : elle dit combien d'étapes on a faites.", null, choix("Dans ce programme, à quoi sert la ligne **n = n + 1** ?", ["À passer au rang suivant", "À calculer le terme suivant", "À vérifier si on a atteint 50"], 0, "Le terme suivant est calculé par u = 3 * u, et la vérification est faite par la ligne while.")),
    { titre: "Écrire la bonne condition", ...E("$u_0 = 100$, et chaque terme est la moitié du précédent. On cherche le premier rang où le terme est **plus petit que 10**. Donc on continue tant qu'il est encore trop grand.", null, choix("Quelle condition écrire après while ?", ["u >= 10", "u < 10", "n < 10"], 0, "On écrit le **contraire** de l'objectif : on s'arrête dès que u passe sous 10.", { 1: "Au départ u vaut 100 : la condition serait fausse, et la boucle ne démarrerait pas.", 2: "n est le rang. On surveille le terme, u." })) },
  ]),
];
export const defi = [E(r`**Défi.** $u_n = \dfrac{2n + 1}{n}$ pour $n \geqslant 1$.`, null, nombre("Vers quel nombre tend cette suite ?", 2, r`On coupe la fraction en deux : $\dfrac{2n}{n} + \dfrac{1}{n} = 2 + \dfrac{1}{n}$. Et $\dfrac{1}{n}$ tend vers 0.`, { i: "Sépare la fraction en deux morceaux." })), E(r`**Défi.** Pour une suite à termes positifs, on peut aussi comparer $\dfrac{u_{n+1}}{u_n}$ à 1.`, null, choix(r`$u_n = \dfrac{3^n}{5}$. Que vaut $\dfrac{u_{n+1}}{u_n}$, et que fait la suite ?`, ["3 : elle est croissante", "3 : elle est décroissante", r`$\dfrac{3}{5}$ : elle est décroissante`], 0, r`$\dfrac{3^{n+1}}{5} \div \dfrac{3^n}{5} = 3$. Le suivant est 3 fois plus grand.`))];
export const fiche = {
  idee: "Le signe de $u_{n+1} - u_n$ dit si la suite monte ou descend. La limite dit où elle va. Une boucle « tant que » trouve quand elle franchit un seuil.",
  cours: [["Sens de variation", "Si $u_{n+1} - u_n \\geqslant 0$ pour tout $n$ : croissante. Si $u_{n+1} - u_n \\leqslant 0$ pour tout $n$ : décroissante."], ["Cas connus", "Arithmétique : le signe de $r$ décide. $q^n$ : croissante si $q > 1$, décroissante si $0 < q < 1$."], ["Limite", r`Le nombre dont les termes s'approchent autant qu'on veut. $\dfrac{1}{n}$ tend vers 0. $n$ tend vers $+\infty$. Certaines suites n'ont pas de limite, comme $(-1)^n$.`]],
  methodes: [["Étudier le sens de variation", ["Écris $u_{n+1}$ en remplaçant $n$ par $(n + 1)$.", "Calcule et simplifie $u_{n+1} - u_n$.", "Donne son signe, puis conclus."], "$u_n = n^2 + 3n$ : la différence vaut $2n + 4$, positif, donc croissante."],
    ["Trouver un seuil avec Python", ["Écris le rang et le terme de départ.", "Après while, écris le contraire de l'objectif.", "Dans la boucle : nouveau terme, puis rang plus 1."], "Objectif u ≥ 50 : on écrit while u < 50."]],
  pieges: [["Oublier les parenthèses dans $u_{n+1} - u_n$.", "$3n - 2 - (3n - 5) = 3$ : le moins change tous les signes."], ["Écrire l'objectif après while.", "On écrit le contraire : on continue tant que ce n'est pas atteint."], ["Croire qu'une suite qui monte tend toujours vers $+\\infty$.", r`$2 - \dfrac{1}{n}$ monte, mais ne dépasse jamais 2.`]],
  test: [["$u_n = 8 - 2n$ : croissante ou décroissante ?", "$u_{n+1} - u_n = -2$, négatif : décroissante."], [r`Limite de $4 - \dfrac{1}{n}$ ?`, "4"], ["On cherche le premier rang où $u_n > 1000$. Quelle condition après while ?", "u <= 1000"], ["$u_n = n^2$ : signe de $u_{n+1} - u_n$ ?", "$(n+1)^2 - n^2 = 2n + 1$, positif : croissante."]],
};
export const cartes = [
  methode("Étudier le sens de variation d'une suite", ["J'écris $u_{n+1}$ en remplaçant $n$ par $(n+1)$", "Je calcule $u_{n+1} - u_n$ et je simplifie", "Positif : croissante. Négatif : décroissante"]),
  formule("Quand la suite $q^n$ est-elle croissante ? décroissante ?", "Croissante si $q > 1$\nDécroissante si $0 < q < 1$"),
  formule("Que veut dire : la limite de $(u_n)$ est 6 ?", "Les termes s'approchent de 6 aussi près qu'on veut quand $n$ grandit"),
  formule(r`Limite de $\dfrac{1}{n}$ quand $n$ tend vers $+\infty$`, "$0$"),
  methode("Trouver un seuil avec une boucle while", ["J'écris le rang et le terme de départ", "Après while : le contraire de l'objectif", "Dans la boucle : nouveau terme, puis n = n + 1", "À la fin, j'affiche n"]),
];
export const retenir = ["$u_{n+1} - u_n$ positif : la suite monte. Négatif : elle descend.", "La limite est le nombre dont les termes s'approchent autant qu'on veut.", "Seuil : on continue tant que l'objectif n'est pas atteint."];
export const labo = toile;
