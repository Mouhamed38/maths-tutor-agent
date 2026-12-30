import { r, E, choix, nombre, but, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, DOUX, plus } from "./outils.js";
const f = (x) => (x ** 3 - 3 * x) / 2 + 1;
const niveau = ["repere", { x: [-3, 3], y: [-3, 5], h: 330, init: { k: 4 }, curseurs: { k: { nom: "$k$", min: -2, max: 4 } }, courbes: [{ f, dom: [-2.5, 2.5] }], plus: (d, s) => {
  d.seg(-3, s.k, 3, s.k, G, { "stroke-width": 2 }); let p = -2.5; for (let x = -2.5; x < 2.5; x += .001) if ((f(x) - s.k) * (f(x + .001) - s.k) < 0 || f(x) === s.k) { if (x - p > .05 || p === -2.5) d.pt(x, s.k, "", O); p = x; }
  for (const c of [-1, 1]) if (f(c) === s.k) d.pt(c, s.k, "", O);
}, lecture: (s) => `$f(x) = ${s.k}$ : **${s.k === 0 || s.k === 2 ? 2 : s.k > 0 && s.k < 2 ? 3 : 1}** solution${s.k > 2 || s.k < 0 ? "" : "s"}` }];
const g = (x) => x ** 3 + x - 5;
const dicho = ["libre", { w: 350, h: 120, init: { a: 1, b: 2, n: 0 }, boutons: [["Garder la moitié gauche", (s) => { if (s.n < 6) { s.b = (s.a + s.b) / 2; s.n++; } }], ["Garder la moitié droite", (s) => { if (s.n < 6) { s.a = (s.a + s.b) / 2; s.n++; } }], ["Recommencer", (s) => { s.a = 1; s.b = 2; s.n = 0; }]], dessine: (sc, s, x) => {
  const X = (v) => 25 + 300 * (v - 1), m = (s.a + s.b) / 2; sc.seg(25, 50, 325, 50, DOUX); for (let k = 0; k <= 10; k++) { sc.seg(X(1 + k / 10), 46, X(1 + k / 10), 54, DOUX); if (k % 2 === 0) sc.txt(X(1 + k / 10), 74, fr(1 + k / 10), DOUX, { "font-size": 11 }); }
  sc.seg(X(s.a), 50, X(s.b), 50, O, { "stroke-width": 8 }); sc.seg(X(m), 32, X(m), 62, B, { "stroke-width": 2 });
  x.lire(r`Milieu : $m = ${fr(m, 4)}$ et $f(m) \approx ${fr(g(m), 3)}$. Largeur : $${fr(s.b - s.a, 4)}$`);
} }];

export const intro = {
  pourquoi: "Ce matin il faisait 5 °C, à midi 15 °C. À un moment, il a donc fait exactement 10 °C : la température ne saute pas. Cette idée toute simple permet de prouver qu'une équation a une solution, même quand on ne sait pas la résoudre.",
  savoir: ["dire si une fonction est continue ;", "prouver qu'une équation a une seule solution ;", "encadrer cette solution."],
  avant: ["Résoudre $f(x) = k$ sur un graphique : chercher où la courbe est à la hauteur $k$.", "Le signe de $f'$ donne les variations."],
};
export const etapes = [
  ...partie("1. Sans lever le crayon", [
    { titre: "Un saut", ...E("Une fonction est **continue** quand sa courbe se trace sans lever le crayon. Celle-ci ne l'est pas.", ["repere", { x: [-3, 4], y: [-2, 4], h: 260, courbes: [{ f: (x) => x * x / 2, dom: [-2.5, 1] }, { f: (x) => x / 2 + 1.5, dom: [1.02, 4], c: B }], plus: (d) => { d.pt(1, .5, "", V); d.pt(1, 2, "", B, false); } }], nombre("Pour quelle valeur de $x$ y a-t-il un saut ?", 1, "La courbe saute de la hauteur 0,5 à la hauteur 2.", { i: "On lit $x$ sur l'axe horizontal." })) },
    cours("Plus précisément", "$f$ est continue en $a$ quand $f(x)$ s'approche de $f(a)$ si $x$ s'approche de $a$ :\n\n" + r`$$\lim_{x \to a} f(x) = f(a)$$` + "\n\nBonne nouvelle : toutes les fonctions **dérivables** sont continues. Donc les polynômes, l'exponentielle, les racines, etc. le sont là où elles existent. Sur ta copie : « $f$ est dérivable, donc continue »."),
    { titre: "À toi", ...E(r`$\mathbb R$ désigne tous les nombres. $|x|$ enlève le signe : $|-3| = 3$. La partie entière garde le nombre avant la virgule : 2,7 donne 2.`, null, tri("Continue partout ?", ["Oui", "Non"], [["$x^3 - 2x$", 0], [r`$\mathrm e^x$`, 0], ["$|x|$", 0], ["La partie entière, pour $x$ positif", 1]], "$|x|$ a une pointe en 0, mais pas de saut. La partie entière monte en escalier : de 1,99 à 2, elle saute de 1 à 2.")) },
  ]),
  ...partie("2. On ne saute aucune valeur", [
    { titre: "Une ligne à la hauteur $k$", ...E("La courbe va d'en bas à en haut sans saut. Déplace la ligne verte.", niveau, but("Trouve la valeur de $k$ qui donne **trois** solutions.", (s) => s.k === 1, { k: 1 }, "Et quelle que soit la hauteur choisie, il y a toujours au moins une solution.")) },
    cours("Le théorème des valeurs intermédiaires", "$f$ est continue sur $[a\\,;b]$. Si le nombre $k$ est entre $f(a)$ et $f(b)$, alors l'équation $f(x) = k$ a **au moins une** solution dans $[a\\,;b]$.\n\nOn l'appelle le **TVI**. Pour passer de 5 °C à 15 °C, il faut passer par 10 °C.\n\nIl dit qu'une solution existe. Il ne dit ni combien, ni où."),
    { titre: "Une seule solution", ...E("Si la courbe ne fait que monter, sans jamais redescendre, combien de fois peut-elle passer à la hauteur $k$ ?", null, choix("Choisis.", ["Une seule fois", "Plusieurs fois", "Ça dépend de $k$"], 0, "Une fois passée, elle ne revient pas. On dit que $f$ est **strictement monotone** : toujours croissante, ou toujours décroissante.")) },
  ]),
  ...partie("3. Rédiger la preuve", [
    exemple("Les trois phrases attendues", r`Montrons que $x^3 + x - 5 = 0$ a une unique solution dans $[1\,;2]$. On pose $f(x) = x^3 + x - 5$.`, [["1. $f$ est dérivable, donc **continue**, sur $[1\\,;2]$", "C'est un polynôme."], ["2. $f'(x) = 3x^2 + 1 > 0$ : $f$ est **strictement croissante**", "Un carré est positif, plus 1 : toujours positif."], ["3. $f(1) = -3$ et $f(2) = 5$ : **0 est entre les deux**", "On calcule les hauteurs aux deux bords."], [r`L'équation $f(x) = 0$ a une unique solution $\alpha$ dans $[1\,;2]$`, r`On ne connaît pas sa valeur, alors on lui donne un nom : $\alpha$, « alpha ».`]]),
    { titre: "À toi", ...E(r`Même question avec $f(x) = \mathrm e^x + x - 3$ sur $[0\,;1]$.`, null, pas("Vérifie les trois points.", [["Continuité", [["$f$ est dérivable, donc continue", true], ["$f$ est positive, donc continue", false, "Le signe ne dit rien sur la continuité."]], "Premier point."], [r`$f'(x) = \mathrm e^x + 1$`, [["Positif : $f$ est strictement croissante", true], ["Positif : $f$ est convexe", false, "Le signe de $f'$ donne les variations."]], "Deuxième point."], [r`$f(0) = -2$ et $f(1) = \mathrm e - 2 \approx 0,7$`, [["0 est entre $-2$ et $0,7$", true], ["0 est entre 0 et 1", false, "On regarde les **images**, pas les bornes de l'intervalle."]], "Troisième point."]], "Une unique solution dans $[0\\,;1]$.", "")) },
    { titre: "Lire un tableau de variations", ...E("$f$ monte de $-2$ à $3$ sur $[0\\,;4]$, puis descend de $3$ à $1$ sur $[4\\,;6]$. On applique le théorème sur **chaque** morceau.", ["repere", { x: [-.5, 6.5], y: [-3, 4], h: 260, courbes: [{ f: (x) => -2 + 5 * Math.sin(Math.PI * x / 8), dom: [0, 4] }, { f: (x) => 2 + Math.cos(Math.PI * (x - 4) / 2), dom: [4, 6] }] }], tri("Combien de solutions ?", ["0", "1", "2"], [["$f(x) = 0$", 1], ["$f(x) = 2$", 2], ["$f(x) = 5$", 0], ["$f(x) = 3$", 1]], "$f(x) = 0$ : une en montant, aucune en descendant, car on s'arrête à 1.")) },
  ]),
  ...partie("4. Approcher la solution", [
    { titre: "Couper en deux", ...E(r`On sait que $\alpha$ est entre 1 et 2. On regarde le milieu $m$. La fonction monte : si $f(m) > 0$, on a dépassé $\alpha$, donc on garde la moitié gauche. Sinon, la droite.`, dicho, but(r`Encadre $\alpha$ dans un intervalle de largeur inférieure à $0,1$.`, (s) => s.b - s.a < .1 && g(s.a) < 0 && g(s.b) > 0, { a: 1.5, b: 1.5625, n: 4 }, r`$1,5 < \alpha < 1,5625$ en quatre coupes. Cette méthode s'appelle la **dichotomie**, « couper en deux ».`, (s) => g(s.a) < 0 && g(s.b) > 0 ? "C'est bien parti, continue à couper." : r`$\alpha$ n'est plus dans ton intervalle. Recommence.`)) },
    { titre: "Avec la calculatrice", ...E("On peut aussi faire un tableau de valeurs et chercher où la fonction change de signe.", null, choix(r`$f(1,51) \approx -0,05$ et $f(1,52) \approx 0,03$. Que peut-on écrire ?`, [r`$1,51 < \alpha < 1,52$`, r`$\alpha = 1,51$`, r`$-0,05 < \alpha < 0,03$`], 0, "Le signe change entre 1,51 et 1,52 : la solution est entre les deux.", { 2: "Ce sont les images. $\\alpha$ est une valeur de $x$." })) },
  ]),
];
export const defi = [
  E(r`**Défi.** Si $u_{n+1} = f(u_n)$ converge vers $\ell$ et si $f$ est **continue**, alors $f(\ell) = \ell$.`, null, nombre(r`$u_{n+1} = \sqrt{3u_n + 4}$, avec $u_0 = 1$, converge. Vers quoi ?`, 4, r`$\ell = \sqrt{3\ell + 4}$ donne $\ell^2 - 3\ell - 4 = 0$, soit $\ell = 4$ ou $\ell = -1$. Une racine carrée est positive : $\ell = 4$.`, { i: r`Résous $\ell^2 = 3\ell + 4$.` })),
  E("**Défi.** Une fonction continue sur $[0\\,;1]$ ne prend que des valeurs entre 0 et 1.", null, choix("Existe-t-il forcément un $x$ avec $f(x) = x$ ?", ["Oui, avec $g(x) = f(x) - x$", "Non, il faut $f$ croissante", "Seulement si $f(0) = 0$"], 0, r`$g(0) = f(0) \geqslant 0$ et $g(1) = f(1) - 1 \leqslant 0$. $g$ est continue : elle s'annule quelque part.`)),
];
export const fiche = {
  idee: "Une fonction continue ne saute aucune valeur. Si en plus elle ne change pas de sens, elle passe une seule fois.",
  cours: [["Continue", "Pas de saut. Une fonction dérivable est continue. L'inverse est faux : $|x|$ en 0."], ["TVI", "$f$ continue sur $[a\\,;b]$, $k$ entre $f(a)$ et $f(b)$ : $f(x) = k$ a **au moins une** solution."], ["Solution unique", "Si, en plus, $f$ est **strictement monotone** : **exactement une** solution. C'est le corollaire du TVI."]],
  methodes: [["Montrer que $f(x) = k$ a une unique solution", ["$f$ est dérivable, donc continue.", "$f$ est strictement croissante (ou décroissante), grâce au signe de $f'$.", "$k$ est entre $f(a)$ et $f(b)$ : calcule-les.", r`Conclus : une unique solution $\alpha$.`], "$x^3 + x - 5$ sur $[1\\,;2]$ : $f(1) = -3$, $f(2) = 5$."], ["Encadrer la solution", ["Fais un tableau de valeurs à la calculatrice.", "Cherche entre quelles valeurs de $x$ la fonction passe par $k$."], r`$1,51 < \alpha < 1,52$`]],
  pieges: [["Oublier d'écrire « continue ».", "Les trois hypothèses doivent apparaître."], ["Dire que 0 est entre $a$ et $b$.", "0 doit être entre $f(a)$ et $f(b)$."], ["Appliquer le théorème quand $f$ monte puis descend.", "On travaille morceau par morceau."]],
  test: [["Quelles sont les trois hypothèses pour une solution unique ?", "Continue, strictement monotone, $k$ entre $f(a)$ et $f(b)$."], ["$f$ continue, $f(0) = -1$, $f(3) = 4$ : $f(x) = 2$ a-t-elle une solution ?", "Oui, au moins une."], ["$f$ dérivable : est-elle continue ?", "Oui."]],
};
export const cartes = [
  formule("Théorème des valeurs intermédiaires", "$f$ continue sur $[a\\,;b]$ et $k$ entre $f(a)$ et $f(b)$ :\n$f(x) = k$ a au moins une solution"),
  methode("Montrer que $f(x) = k$ a une unique solution", ["$f$ est dérivable, donc continue", "$f$ est strictement monotone", "$k$ est entre $f(a)$ et $f(b)$", "Donc une unique solution"]),
  formule("Dérivable et continue : quel lien ?", "Dérivable donne continue\nL'inverse est faux ($|x|$ en 0)"),
  formule("Dichotomie : que fait-on à chaque étape ?", "On coupe l'intervalle en deux et on garde la moitié où la fonction change de signe"),
];
export const retenir = ["Continue : la courbe se trace sans saut. Dérivable donne continue.", "TVI : $k$ entre $f(a)$ et $f(b)$, au moins une solution.", "Avec $f$ **strictement monotone** en plus, la solution est unique."];
export const labo = niveau;
