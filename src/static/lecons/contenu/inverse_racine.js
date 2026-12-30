import { r, E, choix, but, tri, paires, ordre, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { G, TRAIT, ENCRE, NOIR, plus, axe, tabVar } from "./outils.js";


const hyper = (p = {}) => ["repere", { x: [-5, 5], y: [-5, 5], h: 300, points: [{ nom: "x", x: 1, y: 0, axe: "x", pas: 1 }], courbes: [{ f: (x) => (Math.abs(x) < .05 ? NaN : 1 / x), dom: [-5, -.1] }, { f: (x) => 1 / x, dom: [.1, 5] }], plus: (d, s) => { const u = s.x.x; if (u) { d.seg(u, 0, u, 1 / u, G, { "stroke-width": 3 }); d.pt(u, 1 / u, "", G); } }, lecture: (s) => s.x.x ? `$\\dfrac{1}{${s.x.x}} ${Number.isInteger(100 / s.x.x) ? "=" : "\\approx"} ${fr(1 / s.x.x)}$` : r`$\dfrac{1}{0}$ **n'existe pas** : pas de point au-dessus de 0`, ...p }];
const partage = ["libre", { w: 360, h: 110, init: { n: 1 }, curseurs: { n: { nom: "Amis", min: 1, max: 12 } }, dessine: (sc, s, x) => { const l = 340 / s.n; for (let i = 0; i < s.n; i++) { sc.rect(10 + i * l + 1, 30, l - 2, 48, i ? TRAIT : G, { rx: 5 }); if (l > 27) sc.txt(10 + l * (i + .5), 60, fr(12 / s.n, 2), i ? ENCRE : NOIR, { "font-weight": 700, "font-size": l > 40 ? 14 : 10 }); } x.lire(`12 € pour ${s.n} : chacun reçoit **${fr(12 / s.n)} €**`); } }];
const racine = ["repere", { x: [-1, 10], y: [-1, 4], h: 220, points: [{ nom: "x", x: 4, y: 0, axe: "x", dom: [0, 9] }], courbes: [{ f: (x) => (x < 0 ? NaN : Math.sqrt(x)), dom: [0, 10] }], plus: (d, s) => { const u = s.x.x, v = Math.sqrt(u); d.seg(u, 0, u, v, G, { "stroke-width": 3 }); d.seg(0, v, u, v, TRAIT, { "stroke-dasharray": "4 4" }); d.pt(u, v, "", G); }, lecture: (s) => { const v = Math.sqrt(s.x.x); return `$\\sqrt{${s.x.x}} ${Number.isInteger(v) ? "=" : "\\approx"} ${fr(v)}$`; } }];

export const intro = {
  pourquoi: "Plus on est nombreux à partager une addition, moins chacun paie. Mais chacun paie toujours quelque chose. La fonction inverse décrit cela. La fonction racine carrée, elle, retrouve le côté d'un carré : elle monte, mais de plus en plus lentement.",
  savoir: [r`reconnaître les courbes de $\dfrac{1}{x}$ et de $\sqrt x$ ;`, "connaître leurs variations ;", "comparer deux inverses ou deux racines sans calculatrice."],
  avant: ["On ne peut pas diviser par 0.", r`$\sqrt{9} = 3$, et la racine d'un nombre négatif n'existe pas.`],
};
export const etapes = [
  ...partie("1. Partager", [
    { titre: "L'addition", ...E("On partage 12 € entre plusieurs amis. Change le nombre d'amis.", partage, choix("Que devient la part de chacun quand le nombre d'amis augmente ?", ["Elle diminue, sans jamais atteindre 0", "Elle augmente", "Elle devient négative"], 0, "Diviser par un nombre plus grand donne un résultat plus petit. Mais il reste toujours une petite part.")) },
    cours("L'inverse d'un nombre", r`L'**inverse** de $x$ est $\dfrac{1}{x}$ : c'est 1 partagé en $x$.` + "\n\n" + r`L'inverse de 4 est $\dfrac{1}{4} = 0,25$. L'inverse de $\dfrac{1}{2}$ est 2.` + "\n\n" + r`À ne pas confondre avec l'**opposé** : l'opposé de 4 est $-4$.`),
    { titre: "À toi", ...E("", null, paires("Associe chaque nombre à son inverse.", [["$2$", "$0,5$"], ["$10$", "$0,1$"], ["$0,25$", "$4$"], ["$-1$", "$-1$"]], r`On vérifie en multipliant : un nombre fois son inverse donne 1. $0,25 \times 4 = 1$.`)) },
  ]),
  ...partie("2. La fonction inverse", [
    { titre: "Une courbe en deux morceaux", ...E(r`Voici la courbe de $f(x) = \dfrac{1}{x}$. On l'appelle une **hyperbole**. Promène $x$ et passe par 0.`, hyper(), choix("Pourquoi la courbe est-elle coupée en deux ?", ["Parce que 0 n'a pas d'inverse", "Parce qu'elle est mal tracée", "Parce que les négatifs n'ont pas d'inverse"], 0, r`La fonction est définie pour tous les nombres sauf 0. On note cet ensemble $\mathbb R^*$.`)) },
    { titre: "Ses variations", ...E("La double barre rouge marque la valeur interdite : rien n'existe en 0. On remplit chaque côté séparément.", tabVar(["−∞", 0, "+∞"], ["", null, ""], null, { nom: "1/x" }), but("Remplis le tableau.", (s) => s.f[0] === -1 && s.f[1] === -1, { f: [-1, -1] }, "La courbe descend à gauche de 0, et elle descend aussi à droite.", "Suis chaque morceau de gauche à droite : monte-t-il ou descend-il ?")) },
    cours("Comparer deux inverses", "Deux nombres **de même signe** : la fonction descend, donc l'ordre est **inversé**.\n\n" + r`$2 < 5$ donne $\dfrac{1}{2} > \dfrac{1}{5}$. Partager en 2 donne de plus gros morceaux que partager en 5.` + "\n\n**De signes différents** : pas besoin de la fonction. Le négatif est le plus petit."),
    { titre: "À toi", ...E("", null, tri("Vrai ou faux ?", ["Vrai", "Faux"], [[r`$\dfrac{1}{7} < \dfrac{1}{6}$`, 0], [r`$\dfrac{1}{-3} > \dfrac{1}{2}$`, 1], [r`$\dfrac{1}{1,5} > \dfrac{1}{1,6}$`, 0], [r`$\dfrac{1}{-2} > \dfrac{1}{-5}$`, 1]], r`$\dfrac{1}{-2} = -0,5$ et $\dfrac{1}{-5} = -0,2$ : comme $-5 < -2$, l'ordre s'inverse et $\dfrac{1}{-5} > \dfrac{1}{-2}$.`)) },
    exemple("La preuve", r`Prenons $0 < a < b$ et comparons $\dfrac{1}{a}$ et $\dfrac{1}{b}$.`, [[r`$\dfrac{1}{b} - \dfrac{1}{a}$`, "On regarde le signe de la différence."], [r`$= \dfrac{a - b}{ab}$`, "On met au même dénominateur."], ["$a - b < 0$", "Car $a < b$."], ["$ab > 0$", "Deux nombres positifs."], [r`$\dfrac{1}{b} - \dfrac{1}{a} < 0$`, r`Donc $\dfrac{1}{b} < \dfrac{1}{a}$ : l'ordre est inversé, la fonction est décroissante.`]]),
  ]),
  ...partie("3. La fonction racine carrée", [
    { titre: "Elle monte, mais elle se fatigue", ...E(r`Voici la courbe de $f(x) = \sqrt x$. Elle commence en 0 : à gauche, il n'y a rien.`, racine, choix(r`De 0 à 1, la courbe monte de 1. Où faut-il aller pour monter encore de 1, jusqu'à la hauteur 2 ?`, ["À $x = 4$", "À $x = 2$", "À $x = 3$"], 0, r`$\sqrt 4 = 2$. Et pour la hauteur 3, il faut aller à 9. La courbe monte toujours, mais de plus en plus lentement.`)) },
    cours("Ce qu'il faut savoir", r`$\sqrt x$ existe seulement pour $x \geqslant 0$ : l'ensemble de définition est $[0\,;+\infty[$.` + "\n\nLa fonction est **croissante** : elle garde l'ordre.\n\n" + r`$5 < 7$ donne $\sqrt 5 < \sqrt 7$.`),
    { titre: "Coincer une racine", ...E("On utilise les carrés parfaits autour : 1, 4, 9, 16, 25, 36...", null, choix(r`Entre quels entiers se trouve $\sqrt{30}$ ?`, ["Entre 5 et 6", "Entre 15 et 16", "Entre 4 et 5"], 0, r`$25 < 30 < 36$, donc $\sqrt{25} < \sqrt{30} < \sqrt{36}$ : l'ordre est gardé.`)) },
  ]),
  ...partie("4. Bien choisir", [
    { titre: "Qui garde l'ordre ?", ...E("Pour des nombres **strictement positifs**.", null, tri("Cette fonction garde-t-elle l'ordre ou l'inverse-t-elle ?", ["Garde", "Inverse"], [["$x^2$", 0], [r`$\dfrac{1}{x}$`, 1], [r`$\sqrt x$`, 0], ["$x^3$", 0], ["$-x$", 1]], "Croissante : elle garde. Décroissante : elle inverse.")) },
    { titre: "Encadrer un inverse", ...E("", null, choix(r`On sait que $2 \leqslant x \leqslant 4$. Encadre $\dfrac{1}{x}$.`, [r`$0,25 \leqslant \dfrac{1}{x} \leqslant 0,5$`, r`$0,5 \leqslant \dfrac{1}{x} \leqslant 0,25$`, r`$2 \leqslant \dfrac{1}{x} \leqslant 4$`], 0, r`L'ordre est inversé : $\dfrac{1}{4} \leqslant \dfrac{1}{x} \leqslant \dfrac{1}{2}$.`, { 1: "Le plus petit doit être à gauche." })) },
  ]),
];
export const defi = [E("**Défi.** Pour comparer $x$ et sa racine, teste un nombre avant 1 et un nombre après 1.", null, choix(r`Pour quels nombres a-t-on $\sqrt x > x$ ?`, [r`Pour $0 < x < 1$`, "Pour tous les $x$ positifs", "Pour $x > 1$"], 0, r`$\sqrt{0,25} = 0,5$ : plus grand que 0,25. Mais $\sqrt 9 = 3$ : plus petit que 9.`))];
export const fiche = {
  idee: "La fonction inverse descend de chaque côté de 0 et inverse l'ordre. La racine carrée monte lentement et garde l'ordre.",
  cours: [["Fonction inverse", r`$f(x) = \dfrac{1}{x}$, définie pour $x \neq 0$. Décroissante sur $]-\infty\,;0[$ et décroissante sur $]0\,;+\infty[$. Sa courbe est une **hyperbole**.`], ["Signe de l'inverse", r`$\dfrac{1}{x}$ a le même signe que $x$.`], ["Fonction racine carrée", r`$f(x) = \sqrt x$, définie sur $[0\,;+\infty[$. Croissante.`]],
  methodes: [["Comparer deux inverses", ["Même signe : l'ordre est inversé.", "Signes différents : le négatif est le plus petit."], r`$6 < 7$ donc $\dfrac{1}{6} > \dfrac{1}{7}$.`], ["Encadrer une racine par deux entiers", ["Trouve les carrés parfaits autour du nombre.", "Prends les racines : l'ordre est gardé."], r`$25 < 30 < 36$ donc $5 < \sqrt{30} < 6$.`]],
  pieges: [["Dire que la fonction inverse est décroissante « partout ».", r`$-1 < 1$ mais $\dfrac{1}{-1} < \dfrac{1}{1}$ : on parle de chaque côté séparément.`], ["Confondre inverse et opposé.", r`Inverse de 4 : $\dfrac{1}{4}$. Opposé : $-4$.`], [r`Chercher $\sqrt{-9}$.`, "Il n'existe pas."]],
  test: [["Inverse de $0,2$ ?", "$5$"], [r`Compare $\sqrt{11}$ et $\sqrt{12}$.`, r`$\sqrt{11} < \sqrt{12}$`], [r`$1 \leqslant x \leqslant 5$ : encadre $\dfrac{1}{x}$.`, r`$0,2 \leqslant \dfrac{1}{x} \leqslant 1$`]],
};
export const cartes = [
  formule("Fonction inverse : ensemble de définition et variations", r`Tous les nombres sauf 0` + "\nDécroissante avant 0, décroissante après 0"),
  formule("Fonction racine carrée : ensemble de définition et variations", r`$[0\,;+\infty[$` + "\nCroissante"),
  formule(r`$0 < a < b$ : compare $\dfrac{1}{a}$ et $\dfrac{1}{b}$`, r`$\dfrac{1}{a} > \dfrac{1}{b}$ : l'ordre est inversé`),
  formule("Inverse et opposé de 4", r`Inverse : $\dfrac{1}{4}$` + "\nOpposé : $-4$"),
  methode(r`Coincer $\sqrt{30}$ entre deux entiers`, ["Je cherche les carrés autour : $25 < 30 < 36$", r`Je prends les racines : $5 < \sqrt{30} < 6$`]),
];
export const retenir = ["La fonction inverse n'est pas définie en 0 et inverse l'ordre de chaque côté.", r`La racine carrée est définie sur $[0\,;+\infty[$ et garde l'ordre.`];
export const labo = hyper();
