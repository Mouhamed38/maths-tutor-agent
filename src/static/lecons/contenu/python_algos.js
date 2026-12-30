import { r, E, choix, nombre, but, ordre, pas, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, G, O, axe, suivi } from "./outils.js";


const mult = ["boucle", { code: ["def multiple(a, b):", "    if a % b == 0:", "        return True", "    else:", "        return False", "", "print(multiple(91, 7))"], trace: [[6, {}], [0, { a: 91, b: 7 }], [1, { a: 91, b: 7, "a % b": 0 }], [2, { a: 91, b: 7 }], [6, {}, "True"]] }];
const premier = ["boucle", { code: ["n = 49", "d = 2", "while d * d <= n and n % d != 0:", "    d = d + 1", "print(d)"], trace: suivi((l) => { const v = { n: 49 }; l(0, v); v.d = 2; l(1, v); for (;;) { l(2, { ...v, "n % d": 49 % v.d }); if (v.d * v.d > 49 || 49 % v.d === 0) break; v.d++; l(3, v); } l(4, v, v.d); }) }];
const seuil = ["boucle", { code: ["p = 1", "n = 0", "while p <= 100:", "    p = p * 2", "    n = n + 1", "print(n)"], trace: suivi((l) => { const v = { p: 1 }; l(0, v); v.n = 0; l(1, v); while (v.p <= 100) { l(2, v); v.p *= 2; l(3, v); v.n++; l(4, v); } l(2, v); l(5, v, v.n); }) }];
const balaie = (p = {}) => ["libre", { w: 360, h: 150, init: { p: 0, k: 0 }, boutons: [["Avancer d'un pas", (s) => { s.k++; }], ["Pas de 0,1", (s) => { s.p = 0; s.k = 0; }], ["Pas de 0,01", (s) => { s.p = 1; s.k = 0; }]], dessine: (sc, s, x) => {
  const pas = [.1, .01][s.p], deb = [1, 1.4][s.p], k = Math.min(s.k, s.p ? 2 : 5), v = Math.round((deb + k * pas) * 100) / 100, m = s.p ? 1.4 : 1, M = s.p ? 1.45 : 1.6, X = axe(sc, m, M, 100, s.p ? .01 : .1), fini = v * v > 2;
  for (let i = 0; i <= k; i++) { const u = deb + i * pas; sc.rond(X(u), 100, 6, u * u > 2 ? O : V); } if (fini) sc.seg(X(v - pas), 100, X(v), 100, G, { "stroke-width": 6 });
  sc.txt(X(v), 78, fr(v, 2), fini ? O : V, { "font-weight": 700, "font-size": 15 }); x.lire(`Pas de ${fr(pas)}. $${fr(v, 2)}^2 = ${fr(v * v, 4)}$ ${fini ? `: on a dépassé 2.<br>Donc $\\sqrt 2$ est entre **${fr(v - pas, 2)}** et **${fr(v, 2)}**.` : ": plus petit que 2, on continue."}`);
}, ...p }];
const recettes = ["libre", { w: 360, h: 190, init: { k: 0 }, curseurs: { k: { nom: "x", min: 0, max: 10 } }, dessine: (sc, s, x) => {
  const X = axe(sc, 0, 10, 160, 1), f = (u) => u * (9 - u) + 4, Y = (v) => 160 - 5.5 * v; let b = 0, m = f(0);
  for (let i = 0; i <= s.k; i++) { if (f(i) > m) { m = f(i); b = i; } sc.rond(X(i), Y(f(i)), 5, V); } sc.seg(X(0), Y(m), X(10), Y(m), O, { "stroke-dasharray": "5 4" }); sc.rond(X(b), Y(m), 7, O); sc.txt(X(b) + 18, Y(m) - 8, m, O, { "font-weight": 700 });
  x.lire(`Valeur regardée : $f(${s.k}) = ${f(s.k)}$. Record jusqu'ici : \`m = ${m}\``);
} }];

export const intro = {
  pourquoi: "Est-ce que 97 est un nombre premier ? Combien d'années pour doubler son argent ? Que vaut √2 ? À la main, c'est long. Un petit programme essaie tout, très vite. Et ce sont toujours les mêmes recettes.",
  savoir: ["tester un multiple et un nombre premier ;", "chercher à partir de quand un seuil est dépassé ;", "encadrer un nombre et trouver un maximum par balayage."],
  avant: ["`n % d` est le reste de la division de `n` par `d`.", "`while` répète tant que la condition est vraie.", "`return` renvoie le résultat d'une fonction."],
};
export const etapes = [
  ...partie("1. Tester les multiples", [
    { titre: "Le reste dit tout", ...E("91 est un multiple de 7 si la division tombe juste, donc si le **reste** vaut 0. Avance ligne par ligne.", mult, choix("Que renverrait `multiple(91, 5)` ?", ["`False`", "`True`", "`1`"], 0, r`$91 = 5 \times 18 + 1$ : le reste vaut 1, ce n'est pas un multiple.`, { 2: "1 est le reste, mais la fonction renvoie vrai ou faux." })) },
    { titre: "Le plus grand multiple", ...E("On cherche le plus grand multiple de 7 qui ne dépasse pas 100. `100 // 7` donne 14 : il y a 14 paquets entiers de 7 dans 100.", null, choix("Quel calcul le donne ?", ["`(100 // 7) * 7`", "`100 % 7`", "`100 / 7`"], 0, r`$14 \times 7 = 98$. On peut aussi faire $100 - 2$, où 2 est le reste.`)) },
  ]),
  ...partie("2. Tester un nombre premier", [
    { titre: "Chercher un diviseur", ...E("Un nombre premier n'a que deux diviseurs : 1 et lui-même. On essaie 2, puis 3, puis 4... `!=` veut dire « différent de ».", premier, nombre("Quel est le premier diviseur trouvé ?", 7, r`Aucun reste nul avant 7, et $49 = 7 \times 7$. Donc 49 n'est pas premier.`)) },
    cours("Pourquoi s'arrêter à la racine ?", r`Si $n = a \times b$, l'un des deux nombres est plus petit que $\sqrt n$ (ou égal). Sinon, leur produit dépasserait $n$.` + "\n\nOn arrête donc quand `d * d` dépasse `n`. Pour 97, il suffit d'essayer jusqu'à 9.\n\nAucun diviseur trouvé : le nombre est **premier**."),
    { titre: "À toi", ...E(r`$\sqrt{97} \approx 9,8$. 97 ne se divise ni par 2, ni par 3, ni par 5, ni par 7.`, null, choix("97 est-il premier ?", ["Oui", "Non", "Il faut essayer jusqu'à 96"], 0, "Si 97 avait un diviseur, on en aurait trouvé un avant 9,8.")) },
  ]),
  ...partie("3. Trouver un seuil", [
    { titre: "Combien de tours ?", ...E("On double un nombre, encore et encore. Au bout de combien de fois dépasse-t-on 100 ?", seuil, nombre("Quel nombre s'affiche ?", 7, "$2^6 = 64$ ne suffit pas, $2^7 = 128$ dépasse 100.")) },
    { titre: "Continuer tant que...", ...E("La condition du `while` dit quand on **continue**, pas quand on s'arrête.", null, choix("On cherche à partir de quand $1,05^n$ dépasse 2. Quelle ligne écrire ?", ["`while p <= 2:`", "`while p > 2:`", "`while p == 2:`"], 0, "Tant qu'on n'a pas dépassé 2, on continue.", { 1: "Au départ `p` vaut 1 : la boucle ne démarrerait jamais." })) },
  ]),
  ...partie("4. Balayer", [
    { titre: "Avancer à petits pas", ...E(r`On cherche $\sqrt 2$ : le nombre positif dont le carré vaut 2. On part de 1, et on avance de 0,1 jusqu'à dépasser. Puis on recommence plus finement, à partir de 1,4.`, balaie(), but(r`Trouve un encadrement de $\sqrt 2$ **au centième**.`, (s) => s.p === 1 && s.k >= 2, { p: 1, k: 2 }, r`$1,41 < \sqrt 2 < 1,42$. Cette recherche pas à pas s'appelle un **balayage**.`, "Choisis le pas de 0,01, puis avance jusqu'à dépasser 2.")) },
    { titre: "Garder le record", ...E("Pour trouver un maximum, on regarde toutes les valeurs, et on garde la meilleure en mémoire dans `m`. Fais avancer $x$.", recettes, but("Balaie toutes les valeurs, jusqu'à 10.", (s) => s.k === 10, { k: 10 }, "Le record est 24. `if f(x) > m:` puis `m = f(x)` : on ne change le record que si on fait mieux.")) },
    { titre: "Reconstruire", ...E("", null, ordre("Remets dans l'ordre un programme qui cherche le maximum de $f$ pour $x$ de 0 à 10.", ["`m = f(0)`", "`for x in range(11):`", "`if f(x) > m:`", "`m = f(x)`", "`print(m)`"], ["`m = 11`"], "On part d'un premier record, on parcourt tout, et on affiche à la fin.", { i: "`range(11)` va de 0 à 10." })) },
  ]),
];
export const defi = [E("**Défi.** Une population de 1 000 bactéries augmente de 50 % par heure : on multiplie par 1,5 à chaque tour.", null, nombre("Au bout de combien d'heures dépasse-t-elle 5 000 ?", 4, "1 500, 2 250, 3 375, puis 5 062,5 : au bout de 4 heures.", { u: "h", i: "Suis la boucle à la main." }))];
export const fiche = {
  idee: "Quelques recettes reviennent toujours : tester un reste, répéter jusqu'à un seuil, avancer pas à pas, garder un record.",
  cours: [["Multiple", "`a % b == 0` : `a` est un multiple de `b`."], ["Plus grand multiple de `a` inférieur ou égal à `b`", "`(b // a) * a`"], ["Nombre premier", r`On cherche un diviseur de 2 à $\sqrt n$. Aucun : $n$ est premier (pour $n \geqslant 2$).`], ["Balayage", "On avance d'un pas fixe jusqu'à dépasser. Un pas plus petit donne plus de précision."]],
  methodes: [["Trouver un seuil", ["Mets le compteur `n` à 0.", "`while` avec la condition pour **continuer**.", "Dans la boucle : fais évoluer la valeur, et ajoute 1 à `n`.", "Affiche `n`."], "`while p <= 100:` puis `p = p * 2` et `n = n + 1`"], ["Trouver un maximum", ["Prends la première valeur comme record.", "Parcours toutes les autres.", "Si une valeur bat le record, elle le remplace."], ""]],
  pieges: [["Écrire dans `while` la condition d'arrêt.", "C'est la condition pour continuer."], ["Oublier de faire évoluer la valeur.", "La boucle ne s'arrête jamais."], ["Croire que 1 est premier.", "Il n'a qu'un seul diviseur."]],
  test: [["Que teste `n % 2 == 0` ?", "Si `n` est pair."], ["Jusqu'où chercher un diviseur de 131 ?", r`Jusqu'à 11, car $\sqrt{131} \approx 11,4$.`], ["Comment être 10 fois plus précis avec un balayage ?", "Prendre un pas 10 fois plus petit."]],
};
export const cartes = [
  formule("En Python, comment tester si `a` est un multiple de `b` ?", "`a % b == 0`"),
  formule("Jusqu'où faut-il chercher un diviseur de $n$ ?", r`Jusqu'à $\sqrt n$. Si on n'en trouve pas, $n$ est premier`),
  formule("Que dit la condition d'un `while` ?", "Quand il faut **continuer**, pas quand il faut s'arrêter"),
  methode("Trouver à partir de quand un seuil est dépassé", ["Je mets un compteur à 0", "Tant que le seuil n'est pas dépassé, je continue", "À chaque tour : je calcule la valeur suivante et j'ajoute 1 au compteur"]),
  methode("Encadrer un nombre par balayage", ["Je pars d'une valeur trop petite", "J'avance d'un petit pas tant que je n'ai pas dépassé", "Le nombre est entre les deux dernières valeurs"]),
];
export const retenir = ["`a % b == 0` : `a` est un multiple de `b`.", "La condition du `while` dit quand continuer.", "Balayer : avancer pas à pas jusqu'à dépasser."];
export const labo = balaie();
