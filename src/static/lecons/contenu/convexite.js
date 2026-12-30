import { r, E, choix, nombre, but, tri, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { B, G, O, R, plus, tangente } from "./outils.js";
const f = (x) => (x ** 3 - 3 * x * x) / 4 + 2, f1 = (x) => (3 * x * x - 6 * x) / 4;
const glisse = ["repere", { x: [-2, 4], y: [-3, 5], h: 320, courbes: [{ f, dom: [-2, 1], c: B }, { f, dom: [1, 4], c: G }], points: [{ nom: "A", x: -1, sur: f, axe: "x", pas: .5, etiq: "", dom: [-1.5, 3.5] }], plus: (d, s) => tangente(d, s.A.x, f(s.A.x), f1(s.A.x)), lecture: (s) => s.A.x < 1 ? "Tangente **au-dessus** de la courbe" : s.A.x > 1 ? "Tangente **en dessous** de la courbe" : "La tangente **traverse** la courbe" }];
const corde = ["repere", { x: [-3, 4], y: [-1, 9], h: 320, courbes: [{ f: (x) => x * x / 2 + 1 }], points: [{ nom: "A", x: -2, sur: (x) => x * x / 2 + 1, axe: "x", pas: .5 }, { nom: "B", x: 1, sur: (x) => x * x / 2 + 1, axe: "x", pas: .5, c: G }], avant: (d, s) => { const h = (x) => x * x / 2 + 1; d.seg(s.A.x, h(s.A.x), s.B.x, h(s.B.x), R, { "stroke-width": 3 }); } }];

export const intro = {
  pourquoi: "Une épidémie progresse, mais de moins en moins vite : bonne nouvelle, elle ralentit. Une courbe peut monter en accélérant ou en freinant. La convexité fait la différence entre les deux.",
  savoir: ["reconnaître une courbe convexe ou concave ;", "utiliser la dérivée seconde ;", "trouver un point d'inflexion et prouver une inégalité."],
  avant: ["$f'(x)$ est la pente de la tangente.", "Si $f' > 0$, la fonction monte. Si $f' < 0$, elle descend."],
};
export const etapes = [
  ...partie("1. Bol ou dôme", [
    { titre: "Deux formes", ...E("La partie bleue ressemble à un **dôme**, la partie verte à un **bol**. Fais glisser A et regarde où se trouve la tangente orange par rapport à la courbe.", glisse, but("Place A à l'endroit exact où la tangente **traverse** la courbe.", (s) => s.A.x === 1, { A: { x: 1, y: f(1) } }, "En $x = 1$, le dôme devient un bol.")) },
    cours("Les mots", "**Convexe** : un bol. La courbe est **au-dessus** de ses tangentes.\n\n**Concave** : un dôme. La courbe est **en dessous** de ses tangentes.\n\n**Point d'inflexion** : l'endroit où la courbe passe de l'un à l'autre. La tangente y traverse la courbe.\n\nPour retenir : con**cave**, comme une cave, avec une voûte au-dessus de la tête."),
    { titre: "Avec une corde", ...E("On relie deux points de la courbe par un segment, qu'on appelle une corde. Déplace A et B.", corde, choix("Pour une fonction convexe, où est la corde ?", ["Toujours au-dessus de la courbe", "Toujours en dessous", "Ça dépend de A et B"], 0, "Un fil tendu entre deux bords d'un bol passe au-dessus du bol. Pour un dôme, c'est l'inverse.")) },
  ]),
  ...partie("2. Ce n'est pas monter ou descendre", [
    cours("Quatre situations", "Une courbe peut :\n\nmonter de plus en plus vite : **convexe** ;\n\nmonter de moins en moins vite : **concave** ;\n\ndescendre en freinant : **convexe** ;\n\ndescendre de plus en plus vite : **concave**.\n\nConvexe ne veut donc pas dire croissante. Convexe veut dire que la **pente augmente**."),
    { titre: "Les courbes connues", ...E("Pense à leur forme.", null, tri("Convexe ou concave ?", ["Convexe", "Concave"], [["$x^2$", 0], [r`$\mathrm e^x$`, 0], [r`$\sqrt x$`, 1], ["$-x^2$", 1], [r`$\mathrm e^{-x}$`, 0]], r`$\mathrm e^{-x}$ descend en freinant : convexe. $\sqrt x$ monte de moins en moins vite : concave.`)) },
    { titre: "L'épidémie", ...E("Le nombre total de cas augmente, d'abord de plus en plus vite, puis de moins en moins vite.", ["repere", { x: [0, 10], y: [0, 10], h: 280, courbes: [{ f: (x) => 9 / (1 + Math.exp(-1.2 * (x - 5))) }], points: [{ nom: "P", x: 2, sur: (x) => 9 / (1 + Math.exp(-1.2 * (x - 5))), axe: "x", etiq: "" }] }], but("Place P au moment où l'épidémie commence à ralentir.", (s) => s.P.x === 5, { P: { x: 5, y: 4.5 } }, "C'est le point d'inflexion : la courbe passe de convexe à concave. Il y a encore de nouveaux cas, mais chaque jour un peu moins.")) },
  ]),
  ...partie("3. La dérivée seconde", [
    cours("Dériver deux fois", "$f'$ donne la pente. Pour savoir si la **pente** augmente, on regarde sa dérivée à elle : la dérivée de $f'$.\n\nOn la note $f''$ et on lit « f seconde ».\n\n" + r`$f''(x) \geqslant 0$ : la pente augmente, $f$ est **convexe**.` + "\n\n" + r`$f''(x) \leqslant 0$ : la pente diminue, $f$ est **concave**.`),
    { titre: "Ne pas mélanger", ...E("", null, paires("Associe chaque signe à ce qu'il donne.", [["Signe de $f$", "au-dessus ou en dessous de l'axe"], ["Signe de $f'$", "monte ou descend"], ["Signe de $f''$", "bol ou dôme"]], "Trois fonctions, trois informations différentes.")) },
    { titre: "Une étude", ...E("", null, pas("Étudie la convexité de $f(x) = x^3 - 6x^2 + 5$.", [["$f(x) = x^3 - 6x^2 + 5$", [["$f'(x) = 3x^2 - 12x$", true], ["$f'(x) = 3x^2 - 6x$", false, r`La dérivée de $6x^2$ est $12x$.`]], "Dérive une fois."], ["$f'(x) = 3x^2 - 12x$", [["$f''(x) = 6x - 12$", true], ["$f''(x) = 6x$", false, "N'oublie pas la dérivée de $-12x$."]], "Dérive encore."], ["$f''(x) = 6x - 12$", [["Négatif avant 2, positif après", true], ["Toujours positif", false, "Pour $x = 0$, on trouve $-12$."]], "Quel signe ?"]], "Concave avant 2, convexe après : point d'inflexion en $x = 2$.", "")) },
    { titre: "S'annuler ne suffit pas", ...E("$f(x) = x^4$ donne $f''(x) = 12x^2$, qui vaut 0 en 0. La courbe est un bol.", null, choix("Y a-t-il un point d'inflexion en 0 ?", ["Non : $f''$ est positive des deux côtés", "Oui, car $f''(0) = 0$"], 0, "Il faut que $f''$ **change de signe** : passer d'un dôme à un bol, ou l'inverse. Ici, c'est un bol partout.")) },
  ]),
  ...partie("4. Prouver une inégalité", [
    exemple("Tangente et convexité", r`$f(x) = \mathrm e^x$. On compare la courbe avec sa tangente en 0.`, [[r`$f''(x) = \mathrm e^x > 0$`, "$f$ est convexe : sa courbe est au-dessus de **toutes** ses tangentes."], [r`$f(0) = 1$ et $f'(0) = 1$`, "Le point et la pente."], ["Tangente en 0 : $y = x + 1$", "$y = f'(a)(x - a) + f(a)$, avec $a = 0$."], [r`$\mathrm e^x \geqslant x + 1$ pour tout $x$`, "La courbe est au-dessus de la tangente. Très classique au bac."]], ["repere", { x: [-3, 3], y: [-2, 7], h: 290, courbes: [{ f: Math.exp }], plus: (d) => { tangente(d, 0, 1, 1); d.pt(0, 1, "", O); } }]),
    { titre: "À toi", ...E(r`$g(x) = \sqrt x$ est concave. Sa tangente en 1 est $y = \dfrac{x + 1}{2}$.`, null, choix("Quelle inégalité en déduit-on, pour $x > 0$ ?", [r`$\sqrt x \leqslant \dfrac{x + 1}{2}$`, r`$\sqrt x \geqslant \dfrac{x + 1}{2}$`], 0, "Concave : la courbe est sous ses tangentes.", { 1: "Ça, ce serait pour une fonction convexe." })) },
  ]),
];
export const defi = [E(r`**Défi.** $f(x) = x\,\mathrm e^x$.`, null, nombre("Quelle est l'abscisse du point d'inflexion ?", -2, r`$f'(x) = (x + 1)\,\mathrm e^x$ et $f''(x) = (x + 2)\,\mathrm e^x$, qui change de signe en $-2$.`, { i: r`Dérive deux fois, en mettant $\mathrm e^x$ en facteur à chaque étape.` }))];
export const fiche = {
  idee: "Convexe : un bol, la pente augmente. Concave : un dôme, la pente diminue.",
  cours: [["Convexe", r`$f'' \geqslant 0$. $f'$ est croissante. Courbe au-dessus de ses tangentes, sous ses cordes.`], ["Concave", r`$f'' \leqslant 0$. $f'$ est décroissante. Courbe sous ses tangentes, au-dessus de ses cordes.`], ["Point d'inflexion", "$f''$ s'annule **en changeant de signe**. La tangente traverse la courbe."]],
  methodes: [["Étudier la convexité", ["Calcule $f'$, puis $f''$.", "Factorise $f''$ et fais son tableau de signes.", "Conclus : + convexe, − concave.", "Là où le signe change : point d'inflexion."], "$x^3 - 6x^2 + 5$ : $f'' = 6x - 12$, inflexion en 2."], ["Prouver une inégalité", ["Calcule l'équation de la tangente.", "Montre que $f$ est convexe ou concave.", "Compare la courbe et la tangente."], r`$\mathrm e^x \geqslant x + 1$`]],
  pieges: [["Croire que convexe veut dire croissante.", r`$\mathrm e^{-x}$ est convexe et décroissante.`], ["$f''(a) = 0$, donc inflexion.", "Il faut un changement de signe : $x^4$ n'en a pas."], ["Confondre les signes de $f'$ et de $f''$.", "$f'$ : variations. $f''$ : convexité."]],
  test: [["$f''(x) = 2x - 8$ : où est l'inflexion ?", "En $x = 4$."], ["$f(x) = x^2 + 3x$ : convexe ou concave ?", "$f'' = 2 > 0$ : convexe."], ["Concave : où est la courbe par rapport à la tangente ?", "En dessous."]],
};
export const cartes = [
  formule("Quand $f$ est-elle convexe ? (avec $f''$)", r`Quand $f'' \geqslant 0$`),
  formule("Convexe : où est la courbe par rapport à ses tangentes ?", "Au-dessus (concave : en dessous)"),
  formule("Condition pour un point d'inflexion", "$f''$ s'annule en changeant de signe"),
  methode("Étudier la convexité d'une fonction", ["Je calcule $f'$ puis $f''$", "Je cherche le signe de $f''$", "+ : convexe, − : concave, changement : inflexion"]),
  methode("Prouver une inégalité avec la convexité", ["J'écris l'équation de la tangente", "Je montre que $f$ est convexe ou concave", "Je compare courbe et tangente"]),
];
export const retenir = [r`Convexe : $f'' \geqslant 0$, la courbe est au-dessus de ses tangentes.`, r`Concave : $f'' \leqslant 0$, la courbe est sous ses tangentes.`, "Point d'inflexion : $f''$ s'annule **en changeant de signe**."];
export const labo = glisse;
