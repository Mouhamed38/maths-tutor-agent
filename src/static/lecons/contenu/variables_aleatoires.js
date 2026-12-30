import { r, E, choix, nombre, but, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, R, DOUX } from "./outils.js";
/** Loi dessinée : barres aux valeurs, triangle à l'espérance */
const loi = (sc, v, p, { min = -4, max = 10, haut = 150 } = {}) => {
  const X = (a) => 22 + 316 * (a - min) / (max - min), M = v.reduce((t, a, i) => t + a * p[i], 0); sc.seg(10, 150, 350, 150, DOUX);
  for (let a = min; a <= max; a++) { sc.seg(X(a), 147, X(a), 153, DOUX); sc.txt(X(a), 185, a, DOUX, { "font-size": 10 }); }
  v.forEach((a, i) => { const h = haut * p[i]; sc.rect(X(a) - 10, 150 - h, 20, h, [R, B, G, V][i % 4], { rx: 4 }); }); sc.poly([[X(M), 152], [X(M) - 9, 170], [X(M) + 9, 170]], O); return M;
};
const de = ["libre", { w: 360, h: 192, init: { g: 10 }, curseurs: { g: { nom: "Gain si on fait 6", max: 10, fmt: (v) => v + " €" } }, dessine: (sc, s, x) => { const M = s.g === 1 ? loi(sc, [-2, 1], [1 / 2, 1 / 2]) : loi(sc, [-2, 1, s.g], [1 / 2, 1 / 3, 1 / 6]); x.lire(r`$E(X) = -2 \times \dfrac{3}{6} + 1 \times \dfrac{2}{6} + ${s.g} \times \dfrac{1}{6} ${Number.isInteger(+(M * 2).toFixed(9)) ? "=" : r`\approx`} ${fr(M)}$ €`); } }];
const ecart = ["libre", { w: 360, h: 192, init: { d: 1 }, curseurs: { d: { nom: "Mise $d$", min: 1, max: 6, fmt: (v) => v + " €" } }, dessine: (sc, s, x) => { loi(sc, [-s.d, s.d], [.5, .5], { min: -7, max: 7, haut: 200 }); x.lire(r`$E(X) = 0$, $V(X) = ${s.d ** 2}$, $\sigma(X) = ${s.d}$`); } }];
const simule = ["libre", { w: 360, h: 175, init: { n: 0, somme: 0, h: [] }, boutons: [["1 partie", 1], ["10 parties", 10], ["500 parties", 500]].map(([t, k]) => [t, (s) => { for (let i = 0; i < k; i++) { const d = 1 + Math.floor(Math.random() * 6); s.n++; s.somme += d < 4 ? -2 : d < 6 ? 1 : 10; if (s.n < 100 || s.n % 10 === 0) s.h = [...s.h, [s.n, s.somme / s.n]]; } }]), dessine: (sc, s, x) => {
  const Y = (v) => 95 - 13 * v, N = Math.max(20, s.n); for (const v of [-4, -2, 0, 2, 4, 6]) { sc.seg(30, Y(v), 350, Y(v), v ? "#1f2338" : DOUX); sc.txt(18, Y(v) + 4, v, DOUX, { "font-size": 10 }); }
  sc.seg(30, Y(1), 350, Y(1), G, { "stroke-dasharray": "5 4" }); sc.txt(338, Y(1) - 5, "E = 1", G, { "font-size": 11 });
  if (s.h.length) sc.chemin(s.h.map(([n, m], i) => `${i ? "L" : "M"}${30 + 320 * n / N} ${Y(Math.min(7, m))}`).join(""), O, { "stroke-width": 2 }); x.lire(s.n ? `${fr(s.n)} partie${s.n > 1 ? "s" : ""}, gain moyen **${fr(s.somme / s.n)} €**` : "Joue quelques parties.");
} }];

export const intro = {
  pourquoi: "On te propose un jeu avec un dé. Vaut-il le coup ? Pour répondre, il faut savoir ce qu'on gagne **en moyenne**, et à quel point c'est **risqué**. C'est tout ce chapitre.",
  savoir: ["décrire les gains d'un jeu dans un tableau ;", "calculer le gain moyen, appelé espérance ;", "mesurer le risque avec l'écart-type."],
  avant: ["Une probabilité est entre 0 et 1, et la somme de toutes vaut 1.", "Calculer une moyenne avec des coefficients."],
};
export const etapes = [
  ...partie("1. Un gain qui dépend du hasard", [
    { titre: "Le jeu du dé", ...E("On lance un dé à 6 faces.\n\nAvec 1, 2 ou 3, tu perds 2 €. Avec 4 ou 5, tu gagnes 1 €. Avec 6, tu gagnes 10 €.", null, paires("Quelle est la probabilité de chaque gain ?", [["Perdre 2 €", r`$\dfrac{3}{6}$`], ["Gagner 1 €", r`$\dfrac{2}{6}$`], ["Gagner 10 €", r`$\dfrac{1}{6}$`]], "Il suffit de compter les faces : 3 faces, 2 faces, 1 face.")) },
    cours("Variable aléatoire et loi", r`Le gain est un nombre qui dépend du hasard. On l'appelle une **variable aléatoire**, et on la note souvent $X$.` + "\n\n" + r`$P(X = 10)$ se lit « la probabilité que $X$ soit égal à 10 ». Une perte est un gain négatif : perdre 2 €, c'est $X = -2$.` + "\n\n" + "Donner toutes les valeurs possibles avec leurs probabilités, c'est donner la **loi** de $X$. La somme des probabilités vaut toujours 1."),
    { titre: "Une probabilité cachée", ...E(r`$X$ peut valoir 0, 1 ou 2. On sait que $P(X = 0) = 0,2$ et $P(X = 1) = 0,5$.`, null, nombre("Combien vaut $P(X = 2)$ ?", .3, "La somme doit valoir 1 : $1 - 0,2 - 0,5 = 0,3$.", { i: "Les trois probabilités ont pour somme 1." })) },
    { titre: "Lire une loi", ...E(r`$P(X \geqslant 1)$ se lit « la probabilité que $X$ soit supérieur ou égal à 1 ». On garde la même loi : $0,2$ pour 0, $0,5$ pour 1 et $0,3$ pour 2.`, null, nombre(r`Combien vaut $P(X \geqslant 1)$ ?`, .8, "Les valeurs 1 et 2 conviennent : $0,5 + 0,3 = 0,8$.", { i: "Quelles valeurs sont supérieures ou égales à 1 ?" })) },
  ]),
  ...partie("2. Le gain moyen", [
    exemple("Imaginer 6 parties", "Reprenons le jeu du dé. Imagine 6 parties où chaque face sort une fois.", [[r`$3 \times (-2) = -6$`, "Trois fois, tu perds 2 €."], [r`$2 \times 1 = 2$`, "Deux fois, tu gagnes 1 €."], [r`$1 \times 10 = 10$`, "Une fois, tu gagnes 10 €."], ["$-6 + 2 + 10 = 6$ € en 6 parties", "Donc **1 € par partie en moyenne**."]]),
    cours("L'espérance", r`Ce gain moyen s'appelle l'**espérance** de $X$, notée $E(X)$. On la calcule directement : chaque valeur fois sa probabilité, puis on additionne.` + "\n\n" + r`$$E(X) = -2 \times \dfrac{3}{6} + 1 \times \dfrac{2}{6} + 10 \times \dfrac{1}{6} = 1$$`),
    { titre: "Le point d'équilibre", ...E("Chaque barre pèse selon sa probabilité, et le triangle orange est à l'espérance : là où tout tient en équilibre. Un jeu est **équitable** quand son espérance vaut 0.", de, but("Règle le gain du 6 pour que le jeu soit équitable.", (s) => s.g === 4, { g: 4 }, r`Avec 4 €, l'espérance est nulle : à long terme, on ne gagne ni ne perd rien.`)) },
    { titre: "À toi", ...E(r`$P(X = 0) = 0,2$, $P(X = 5) = 0,5$ et $P(X = 10) = 0,3$.`, null, pas("Calcule $E(X)$.", [["Méthode", [["Chaque valeur fois sa probabilité, puis on additionne", true], [r`$(0 + 5 + 10) \div 3$`, false, "Les valeurs n'ont pas toutes la même chance d'arriver."]], "Comment faire ?"], [r`$0 \times 0,2 + 5 \times 0,5 + 10 \times 0,3$`, [["$= 5,5$", true], ["$= 15$", false, "$0 + 2,5 + 3$."]], "Calcule."]], "$E(X) = 5,5$", "5,5 n'est pas une valeur possible de $X$ : c'est une moyenne.")) },
    { titre: "Vérifier en jouant", ...E("Le jeu du dé a une espérance de 1 €. Joue beaucoup de parties et regarde le gain moyen.", simule, choix("Que devient le gain moyen ?", ["Il se rapproche de 1 €", "Il augmente sans cesse", "Il reste imprévisible"], 0, "Au début, il bouge beaucoup. Plus on joue, plus il se stabilise près de l'espérance. C'est la **loi des grands nombres**.")) },
  ]),
  ...partie("3. Le risque", [
    { titre: "Deux jeux, même moyenne", ...E("Jeu 1 : pile, tu gagnes 1 € ; face, tu perds 1 €. Jeu 2 : pile, tu gagnes 1 000 € ; face, tu perds 1 000 €.", null, choix("Qu'est-ce qui différencie ces deux jeux ?", ["Le risque", "L'espérance", "Rien"], 0, "Les deux espérances valent 0. Mais dans le second, les gains sont très **dispersés**. Il nous faut un nombre pour mesurer cela.")) },
    exemple("Variance et écart-type", r`On mesure à quel point $X$ s'éloigne de sa moyenne. Exemple : $X$ vaut $0$ ou $6$, avec une chance sur deux.`, [[r`$E(X) = 0 \times 0,5 + 6 \times 0,5 = 3$`, "La moyenne."], ["Écarts à la moyenne : $-3$ et $3$", "On les met au carré, pour qu'ils ne se compensent pas : 9 et 9."], [r`$V(X) = 9 \times 0,5 + 9 \times 0,5 = 9$`, "La moyenne de ces carrés s'appelle la **variance**, notée $V(X)$."], [r`$\sigma(X) = \sqrt{9} = 3$`, r`Sa racine carrée s'appelle l'**écart-type**. $\sigma$ est une lettre grecque, « sigma ». Il est dans la même unité que $X$.`]]),
    { titre: "Le voir", ...E("Pile, tu gagnes $d$ €. Face, tu perds $d$ €. Plus les barres sont écartées, plus l'écart-type est grand.", ecart, but("Règle la mise pour que l'écart-type vaille 4.", (s) => s.d === 4, { d: 4 }, r`Les gains sont à 4 € de la moyenne : $V(X) = 16$ et $\sigma(X) = \sqrt{16} = 4$.`)) },
    { titre: "Un calcul plus rapide", ...E(r`On peut éviter les écarts avec cette formule : $V(X) = E(X^2) - E(X)^2$. On fait la moyenne des carrés, puis on enlève le carré de la moyenne.`, null, nombre("$E(X^2) = 13$ et $E(X) = 3$. Calcule l'écart-type.", 2, r`$V(X) = 13 - 9 = 4$, donc $\sigma(X) = \sqrt 4 = 2$.`, { i: "Calcule d'abord la variance, puis sa racine carrée." })) },
  ]),
  ...partie("4. Transformer les gains", [
    cours("Multiplier, décaler", r`L'organisateur triple tous les gains, puis fait payer 2 € l'entrée. Le nouveau gain est $3X - 2$.` + "\n\nLa moyenne suit exactement la même transformation :\n\n$$E(aX + b) = a\\,E(X) + b$$\n\nPour la variance, décaler ne change rien, car tout le monde bouge ensemble. Et le facteur est au carré :\n\n$$V(aX + b) = a^2\\,V(X)$$"),
    { titre: "À toi", ...E("", null, nombre("Si $E(X) = 4$, que vaut $E(3X - 2)$ ?", 10, r`$3 \times 4 - 2 = 10$.`)) },
    E("", null, choix("Si $V(X) = 5$, que vaut $V(3X - 2)$ ?", ["45", "13", "15", "43"], 0, r`$3^2 \times 5 = 45$. Le $-2$ n'a aucun effet.`, { 1: "Ça, c'est la règle de l'espérance.", 2: "La variance est multipliée par $3^2$.", 3: "Décaler toutes les valeurs ne change pas leur écart." })),
  ]),
];
export const defi = [E("**Défi.** Un billet de tombola coûte 2 €. Sur 100 billets, un seul gagne 50 €, et dix gagnent 5 €.", null, nombre("Quel est le gain moyen d'un joueur, prix du billet compris ?", -1, r`$\dfrac{50 + 10 \times 5}{100} - 2 = 1 - 2 = -1$ : on perd 1 € en moyenne.`, { u: "€", i: "Calcule le gain moyen sans le prix du billet, puis enlève 2 €." }))];
export const fiche = {
  idee: "Une variable aléatoire est un nombre qui dépend du hasard. Son espérance est sa moyenne à long terme, son écart-type mesure le risque.",
  cours: [["Loi", "Toutes les valeurs possibles avec leurs probabilités. Leur somme vaut 1."], ["Espérance", r`$$E(X) = p_1x_1 + p_2x_2 + \dots + p_nx_n$$`], ["Variance et écart-type", r`$V(X) = E(X^2) - E(X)^2$ et $\sigma(X) = \sqrt{V(X)}$`], ["Transformer", r`$E(aX + b) = a\,E(X) + b$ et $V(aX + b) = a^2\,V(X)$`]],
  methodes: [["Étudier un jeu", ["Liste les gains possibles, en négatif pour les pertes et avec le prix du billet enlevé.", "Calcule la probabilité de chacun et vérifie que la somme fait 1.", "Calcule $E(X)$.", "Conclus : positif, favorable au joueur ; nul, équitable ; négatif, défavorable."], r`$-2 \times \dfrac{3}{6} + 1 \times \dfrac{2}{6} + 10 \times \dfrac{1}{6} = 1$ : favorable.`],
    ["Calculer un écart-type", ["Calcule $E(X)$.", "Calcule $E(X^2)$ : les carrés des valeurs, avec les mêmes probabilités.", "$V(X) = E(X^2) - E(X)^2$.", "Prends la racine carrée."], r`0 ou 6, une chance sur deux : $E(X) = 3$, $E(X^2) = 18$, $V(X) = 9$, $\sigma(X) = 3$.`]],
  pieges: [["Faire la moyenne simple des valeurs.", "Il faut tenir compte des probabilités."], ["Oublier le signe moins d'une perte.", "Perdre 2 €, c'est $X = -2$."], [r`$V(3X) = 3V(X)$`, "C'est $9V(X)$ : le facteur est au carré."]],
  test: [["$P(X = 1) = 0,4$ et $P(X = 3) = 0,6$ : $E(X)$ ?", "$0,4 + 1,8 = 2,2$"], ["Que veut dire « jeu équitable » ?", "$E(X) = 0$"], ["$E(X) = 2$ et $E(X^2) = 20$ : écart-type ?", r`$V(X) = 16$, donc $\sigma(X) = 4$`], ["$E(X) = 5$ : que vaut $E(2X + 1)$ ?", "$11$"]],
};
export const cartes = [
  formule("Espérance de $X$", r`$E(X) = p_1x_1 + p_2x_2 + \dots + p_nx_n$` + "\nChaque valeur fois sa probabilité, puis on additionne"),
  formule("Variance et écart-type de $X$", r`$V(X) = E(X^2) - E(X)^2$` + "\n" + r`$\sigma(X) = \sqrt{V(X)}$`),
  formule("Que vaut la somme des probabilités d'une loi ?", "$1$"),
  formule("$E(aX + b)$ et $V(aX + b)$", "$a\\,E(X) + b$ et $a^2\\,V(X)$"),
  formule("Jeu équitable : que vaut l'espérance ?", "$E(X) = 0$"),
  methode("Étudier un jeu de hasard", ["Je liste les gains (pertes en négatif)", "Je calcule leurs probabilités, de somme 1", "Je calcule $E(X)$", "Je conclus avec le signe"]),
];
export const retenir = ["Espérance : chaque valeur fois sa probabilité, puis on additionne. C'est le gain moyen à long terme.", r`$V(X) = E(X^2) - E(X)^2$ et $\sigma(X) = \sqrt{V(X)}$ mesurent le risque.`, r`$E(aX + b) = a\,E(X) + b$ et $V(aX + b) = a^2\,V(X)$.`];
export const labo = de;
