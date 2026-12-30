import { r, E, choix, but, tri, ordre, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
const nomOp = (t) => (n) => t.replace("·", n);

const multiplie = (p = {}) => ["droite", { min: -8, max: 8, points: [{ nom: "a", x: 1 }, { nom: "b", x: 3 }], curseurs: { k: { nom: "$k$", min: -2, max: 2, pas: .5 } }, init: { k: 2 }, op: (v, s) => v * s.k, nomOp: nomOp("k·"), lecture: (s) => s.k === 0 ? "Tout s'écrase sur 0." : `$a ${s.a < s.b ? "<" : s.a > s.b ? ">" : "="} b$ et $${fr(s.k)}a ${s.k * s.a < s.k * s.b ? "<" : s.k * s.a > s.k * s.b ? ">" : "="} ${fr(s.k)}b$`, ...p }];
export const intro = {
  pourquoi: "Laquelle de ces deux promotions est la meilleure ? Lequel de ces deux nombres est le plus grand ? Comparer paraît simple, jusqu'à ce qu'il y ait des signes moins ou des fractions. Voici les règles sûres.",
  savoir: ["comparer deux fractions ;", "savoir quand une inégalité change de sens ;", "encadrer une expression comme $4 - 2x$."],
  avant: ["Placer des nombres sur une droite, avec les négatifs à gauche de 0.", r`Multiplier par un négatif : $-2 \times 3 = -6$.`],
};
export const etapes = [
  ...partie("1. Lire une inégalité", [
    cours("Les symboles", "Sur une droite, le plus petit nombre est toujours à **gauche**.\n\n$a < b$ se lit « $a$ est plus petit que $b$ ». La pointe est du côté du plus petit.\n\n$a \\leqslant b$ se lit « $a$ est plus petit que $b$, ou égal ».\n\nAttention aux négatifs : $-5 < -2$, car $-5$ est plus à gauche."),
    E("", null, tri("Vrai ou faux ?", ["Vrai", "Faux"], [["$-7 < -3$", 0], ["$2 < -10$", 1], [r`$4 \leqslant 4$`, 0], ["$-1 > 0$", 1]], r`$4 \leqslant 4$ est vrai, car il y a « ou égal ». Plus un négatif est « loin » de 0, plus il est petit.`)),
  ]),
  ...partie("2. Ajouter, multiplier", [
    { titre: "Tout décaler", ...E("En haut, deux nombres avec $a < b$. En bas, les mêmes nombres **plus 3**. Déplace $a$ et $b$.", ["droite", { min: -8, max: 8, points: [{ nom: "a", x: -2 }, { nom: "b", x: 3 }], op: (v) => v + 3, nomOp: nomOp("·+3") }], choix("En ajoutant 3 des deux côtés, l'ordre peut-il changer ?", ["Non, jamais", "Oui, avec des négatifs", "Oui, toujours"], 0, "Les deux nombres se décalent ensemble, de la même longueur. Celui de gauche reste à gauche.")) },
    { titre: "Multiplier par un nombre", ...E("Maintenant, on multiplie $a$ et $b$ par $k$. Promène $k$ des positifs aux négatifs et regarde les fils.", multiplie(), but("Trouve un $k$ qui **croise** les fils.", (s) => s.k < 0 && s.a !== s.b, { k: -1 }, "Dès que $k$ est négatif, les fils se croisent : celui qui était à gauche passe à droite.", "Essaie un nombre négatif.")) },
    cours("La règle à retenir", "Ajouter ou soustraire un nombre : l'inégalité **garde** son sens.\n\nMultiplier ou diviser par un nombre **positif** : elle garde son sens.\n\nMultiplier ou diviser par un nombre **négatif** : elle **change** de sens.\n\n" + r`Exemple : $2 < 5$, mais $-2 > -5$.`),
    { titre: "À toi", ...E("On part de $a < b$.", null, tri("Que devient le sens de l'inégalité ?", ["Il reste", "Il change"], [["On ajoute 7", 0], ["On multiplie par −3", 1], ["On soustrait 10", 0], ["On divise par −2", 1], ["On divise par 5", 0]], "Soustraire 10 n'est pas multiplier par un négatif : on décale, c'est tout.")) },
    exemple("Encadrer une expression", "On sait que $x > 1$. Que peut-on dire de $5 - 3x$ ?", [["$x > 1$", "On part de ce qu'on sait, et on construit $5 - 3x$ petit à petit."], ["$-3x < -3$", "On multiplie par $-3$, un négatif : l'inégalité change de sens."], ["$5 - 3x < 2$", "On ajoute 5 : elle garde son sens."]]),
    { titre: "À toi", ...E("On sait que $x > 1$. On veut savoir ce que cela donne pour $4 - 2x$.", null, pas("", [["$x > 1$", [["Multiplier par −2, on change le sens", true], ["Multiplier par −2, on garde le sens", false, "−2 est négatif : l'inégalité change de sens."], ["Ajouter 4 tout de suite", false, "Dans $4 - 2x$, on calcule d'abord $-2x$."]], "Première étape ?"], ["$-2x < -2$", [["Ajouter 4, on garde le sens", true], ["Ajouter 4, on change le sens", false, "Ajouter décale tout, sans changer l'ordre."]], "Et ensuite ?"]], "$4 - 2x < 2$", "")) },
  ]),
  ...partie("3. Comparer des fractions", [
    { titre: "Un découpage commun", ...E(r`$\dfrac{5}{6}$ ou $\dfrac{3}{4}$ ? Difficile à voir, car les parts n'ont pas la même taille. Cherche un nombre de parts qui tombe juste pour les deux barres.`, ["barresFractions", { fractions: [[5, 6], [3, 4]] }], but("Trouve ce nombre de parts.", (s) => s.n % 12 === 0, { n: 12 }, r`Avec 12 parts : $\dfrac{5}{6} = \dfrac{10}{12}$ et $\dfrac{3}{4} = \dfrac{9}{12}$. Donc $\dfrac{5}{6}$ est la plus grande.`, "Il faut un multiple de 6 et de 4.")) },
    { titre: "Même nombre en haut", ...E("Cette fois, on prend trois parts dans les deux cas.", ["barresFractions", { fractions: [[3, 7], [3, 5]], nmax: 35 }], choix("Laquelle est la plus grande ?", [r`$\dfrac{3}{5}$`, r`$\dfrac{3}{7}$`, "Elles sont égales"], 0, "Quand on partage en 5, les parts sont plus grosses que quand on partage en 7.", { 1: "7 est plus grand que 5, mais les parts sont plus petites." })) },
    { titre: "Comparer à 1", ...E("Autre raccourci : si le haut est plus petit que le bas, la fraction est plus petite que 1.", null, tri("Range sans calculer.", ["Plus petit que 1", "Plus grand que 1"], [[r`$\dfrac{17}{18}$`, 0], [r`$\dfrac{9}{8}$`, 1], [r`$\dfrac{101}{100}$`, 1], [r`$\dfrac{6}{13}$`, 0]], r`On en déduit sans calcul que $\dfrac{17}{18} < \dfrac{9}{8}$.`)) },
    { titre: "Avec des négatifs", ...E("", null, choix(r`On sait que $\dfrac{1}{3} < \dfrac{1}{2}$. Que dire de $-\dfrac{1}{3}$ et $-\dfrac{1}{2}$ ?`, [r`$-\dfrac{1}{3} > -\dfrac{1}{2}$`, r`$-\dfrac{1}{3} < -\dfrac{1}{2}$`], 0, "On multiplie par $-1$ : l'inégalité change de sens.")) },
  ]),
  ...partie("4. Comparer avec une courbe", [
    { titre: "Le carré, à gauche de zéro", ...E("Voici la courbe de $x^2$. Place $a$ et $b$ à **gauche** de 0, avec $a$ le plus à gauche. Lis leurs carrés à la verticale.", ["repere", { x: [-4, 4], y: [-1, 12], gradY: 2, pas: .5, courbes: [{ f: (x) => x * x }], points: [{ nom: "a", x: 1, sur: (x) => x * x, axe: "x", dom: [-3, 3] }, { nom: "b", x: 3, sur: (x) => x * x, axe: "x", c: "#4ea1ff", dom: [-3, 3] }], plus: (d, s) => { for (const [n, c] of [["a", "#ffb648"], ["b", "#4ea1ff"]]) { d.seg(s[n].x, 0, s[n].x, s[n].x ** 2, c, { "stroke-dasharray": "4 4" }); d.seg(0, s[n].x ** 2, s[n].x, s[n].x ** 2, c, { "stroke-dasharray": "4 4" }); } }, lecture: (s) => `$a = ${fr(s.a.x)}$, $a^2 = ${fr(s.a.x ** 2)}$ &nbsp; $b = ${fr(s.b.x)}$, $b^2 = ${fr(s.b.x ** 2)}$` }], but("Place $a < b < 0$.", (s) => s.a.x < s.b.x && s.b.x < 0, { a: { x: -3, y: 0 }, b: { x: -2, y: 0 } }, "$a < b$, mais $a^2 > b^2$ ! À gauche de 0, la courbe **descend** : l'ordre s'inverse. À droite, elle monte et l'ordre est gardé.", "Les deux points doivent être à gauche de l'axe vertical, $a$ le plus à gauche.")) },
    cours("Monter ou descendre", r`Une fonction qui **monte** garde l'ordre. Une fonction qui **descend** l'inverse.` + "\n\n" + r`$x^2$ descend avant 0, et monte après.` + "\n\n" + r`$\sqrt{x}$ monte toujours : $\sqrt{3} < \sqrt{5}$.` + "\n\n" + r`$\dfrac{1}{x}$ descend sur les positifs : $\dfrac{1}{3} > \dfrac{1}{5}$.`),
    E("Demande-toi à chaque fois : la fonction monte-t-elle ou descend-elle ici ?", null, tri("Vrai ou faux ?", ["Vrai", "Faux"], [[r`$(-3,2)^2 > (-2,7)^2$`, 0], [r`$\sqrt{2,8} > \sqrt{3,5}$`, 1], [r`$\dfrac{1}{4,2} > \dfrac{1}{5,7}$`, 0], [r`$\dfrac{1}{2} < \dfrac{1}{3}$`, 1]], "Avant 0, le carré inverse l'ordre. La racine le garde. L'inverse le retourne.")),
  ]),
];
export const defi = [
  E("**Défi.** On sait que $-2 \\leqslant x < 3$.", null, choix("Que peut-on dire de $5 - 3x$ ?", [r`$-4 < 5 - 3x \leqslant 11$`, r`$-4 \leqslant 5 - 3x < 11$`, r`$11 \leqslant 5 - 3x < -4$`], 0, r`On multiplie par $-3$ : $-9 < -3x \leqslant 6$. Puis on ajoute 5. Le « ou égal » suit la borne $-2$.`, { 1: "Le « ou égal » était du côté de −2, qui donne 11.", 2: "Impossible : 11 n'est pas plus petit que −4." })),
  E("**Défi.** On sait que $-3 < x < 2$.", null, choix("Que peut-on dire de $x^2$ ?", [r`$0 \leqslant x^2 < 9$`, r`$4 < x^2 < 9$`, r`$-9 < x^2 < 4$`, r`$0 < x^2 < 4$`], 0, "L'intervalle contient 0, où $x^2$ vaut 0 : on ne peut pas juste mettre les bornes au carré.", { 1: "Et si $x = 0$ ?", 2: "Un carré n'est jamais négatif.", 3: "Et si $x = -2,5$ ?" })),
];
export const fiche = {
  idee: "Le plus petit nombre est à gauche sur la droite. Une inégalité change de sens seulement quand on multiplie ou divise par un négatif.",
  cours: [["Opérations", "Ajouter ou soustraire : le sens est gardé.\n\nMultiplier ou diviser par un positif : gardé.\n\nMultiplier ou diviser par un négatif : **changé**."], ["Fractions", "Même nombre en bas : on compare les hauts.\n\nMême nombre en haut : la plus grande est celle qui a le plus petit bas."], ["Fonctions", r`Une fonction croissante garde l'ordre ($\sqrt{x}$). Une fonction décroissante l'inverse ($\dfrac{1}{x}$ sur les positifs, $x^2$ sur les négatifs).`]],
  methodes: [["Encadrer $a - bx$", ["Pars de l'inégalité sur $x$.", "Multiplie d'abord (change le sens si c'est négatif).", "Ajoute ensuite le nombre."], "$x > 1$ : $-3x < -3$, puis $5 - 3x < 2$."],
    ["Comparer deux fractions", ["Regarde si l'une dépasse 1 et pas l'autre.", "Sinon, mets-les au même dénominateur.", "Compare les hauts."], r`$\dfrac{5}{6} = \dfrac{10}{12}$ et $\dfrac{3}{4} = \dfrac{9}{12}$, donc $\dfrac{5}{6} > \dfrac{3}{4}$.`]],
  pieges: [["$-5 > -2$ parce que 5 > 2.", "$-5$ est à gauche : $-5 < -2$."], ["Changer le sens quand on soustrait.", "On ne le change que pour × ou ÷ par un négatif."], [r`$\dfrac{1}{7} > \dfrac{1}{5}$`, "Plus on partage, plus les parts sont petites."]],
  test: [["$x < 4$ : que dire de $-2x$ ?", "$-2x > -8$"], [r`Compare $\dfrac{2}{3}$ et $\dfrac{3}{5}$.`, r`$\dfrac{10}{15}$ et $\dfrac{9}{15}$ : $\dfrac{2}{3}$ est plus grand.`], [r`Compare $\sqrt{7}$ et 3.`, r`$3 = \sqrt{9}$, donc $\sqrt{7} < 3$.`]],
};
export const cartes = [
  formule("Quand une inégalité change-t-elle de sens ?", "Quand on multiplie ou divise par un nombre négatif"),
  formule("Ajouter ou soustraire dans une inégalité : le sens change ?", "Non, jamais"),
  methode("Comparer deux fractions", ["Je regarde si l'une dépasse 1 et pas l'autre", "Sinon, je les mets au même dénominateur", "Je compare les nombres du haut"]),
  formule(r`Même nombre en haut : $\dfrac{3}{5}$ ou $\dfrac{3}{7}$ ?`, r`$\dfrac{3}{5}$ : quand on partage en moins, les parts sont plus grosses`),
  methode("Encadrer $5 - 3x$ quand on connaît $x$", ["Je multiplie par $-3$ : le sens change", "J'ajoute 5 : le sens est gardé"]),
];
export const retenir = ["Ajouter ou soustraire ne change pas le sens.", "Multiplier ou diviser par un **négatif** change le sens.", "Une fonction qui monte garde l'ordre, une fonction qui descend l'inverse."];
export const labo = ["droite", { min: -8, max: 8, points: [{ nom: "a", x: 1 }, { nom: "b", x: 3 }], curseurs: { k: { nom: "$k$", min: -2, max: 2, pas: .5 } }, init: { k: -1 }, op: (v, s) => v * s.k, nomOp: nomOp("k·") }];
