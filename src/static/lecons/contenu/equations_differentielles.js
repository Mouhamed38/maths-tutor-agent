import { r, E, choix, nombre, but, paires, pas, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { G, O, plus } from "./outils.js";
const champ = (m, x, y) => (d) => { for (let a = x[0]; a <= x[1]; a += .5) for (let b = y[0]; b <= y[1]; b += .5) { const p = m(a, b), k = .17 / Math.hypot(1, p); d.seg(a - k, b - p * k, a + k, b + p * k, "#565c80", { "stroke-width": 1.5 }); } };
const courant = ["repere", { x: [-1, 5], y: [-1, 6], h: 330, init: { c: 1 }, curseurs: { c: { nom: "Départ $f(0)$", min: 0, max: 6 } }, avant: champ((x, y) => -.5 * (y - 2), [-1, 5], [-1, 6]), courbes: [{ f: (x, s) => 2 + (s.c - 2) * Math.exp(-.5 * x) }], plus: (d, s) => d.pt(0, s.c, "", O) }];
const euler = ["repere", { x: [-.2, 2.2], y: [0, 8], gradY: 1, grad: .5, h: 320, init: { n: 1 }, curseurs: { n: { nom: "Nombre de pas", min: 1, max: 16 } }, courbes: [{ f: Math.exp, dom: [0, 2.2] }], plus: (d, s) => { let y = 1; const h = 2 / s.n; for (let k = 0; k < s.n; k++) { d.seg(k * h, y, (k + 1) * h, y * (1 + h), O, { "stroke-width": 2.5 }); y *= 1 + h; d.pt((k + 1) * h, y, "", O); } }, lecture: (s) => r`Euler : $${fr((1 + 2 / s.n) ** s.n)}$, valeur exacte : $\mathrm e^2 \approx 7,39$` }];

export const intro = {
  pourquoi: "Plus il y a de bactéries, plus elles se multiplient vite. Plus un café est chaud, plus il refroidit vite. La **vitesse** dépend de la **quantité**. Une équation différentielle décrit ce lien, et permet de prévoir la suite.",
  savoir: ["comprendre ce qu'est une équation différentielle ;", "résoudre $y' = ay$ et $y' = ay + b$ ;", "utiliser une condition de départ."],
  avant: [r`$(\mathrm e^{ax})' = a\,\mathrm e^{ax}$`, r`$\mathrm e^0 = 1$. Quand $x$ devient grand, $\mathrm e^{-x}$ tend vers 0.`],
};
export const etapes = [
  ...partie("1. L'inconnue est une fonction", [
    cours("Une nouvelle sorte d'équation", "Dans $2x + 1 = 7$, l'inconnue est un nombre.\n\nIci, l'inconnue est une **fonction**, notée $y$. L'équation la relie à sa dérivée $y'$ :\n\n$$y' = 3y$$\n\nElle se lit : « la vitesse de $y$ est toujours le triple de $y$ ». On cherche toutes les fonctions qui font ça.\n\nPour tester une fonction, on la dérive et on compare."),
    { titre: "Tester", ...E("", null, choix("Quelle fonction vérifie $y' = 3y$ ?", [r`$\mathrm e^{3x}$`, "$3x$", "$x^3$"], 0, r`$(\mathrm e^{3x})' = 3\,\mathrm e^{3x}$ : la dérivée est bien le triple de la fonction.`, { 1: "Sa dérivée est 3. Or $3y$ vaudrait $9x$.", 2: "Sa dérivée est $3x^2$. Or $3y$ vaudrait $3x^3$." })) },
    cours("Toutes les solutions de $y' = ay$", r`$2\,\mathrm e^{3x}$ marche aussi, et $-7\,\mathrm e^{3x}$ aussi : le nombre devant ne gêne pas.` + "\n\nLes solutions de $y' = ay$ sont toutes les fonctions\n\n" + r`$$y = C\,\mathrm e^{ax}$$` + "\n\noù $C$ est un nombre quelconque. Il y en a une infinité, comme pour les primitives."),
    { titre: "La condition de départ", ...E("Pour choisir la bonne, on utilise la valeur au départ, en $x = 0$.", null, nombre("$y' = 2y$ et $y(0) = 5$. Que vaut $C$ ?", 5, r`$y(0) = C \times \mathrm e^0 = C$. Donc $y = 5\,\mathrm e^{2x}$.`, { i: r`Remplace $x$ par 0 dans $C\,\mathrm e^{2x}$.` })) },
  ]),
  ...partie("2. Quand on ajoute un nombre", [
    { titre: "Suivre le courant", ...E("Cette fois, $y' = -0,5y + 1$. Chaque petit trait indique la pente imposée à cet endroit, comme le courant d'une rivière. La courbe se laisse porter. Change le départ.", courant, but("Trouve le départ qui donne une courbe toute **plate**.", (s) => s.c === 2, { c: 2 }, "Une fonction constante a une dérivée nulle : $0 = -0,5y + 1$, donc $y = 2$. Et toutes les autres courbes s'en rapprochent.")) },
    cours("La recette pour $y' = ay + b$", "**1.** On cherche la solution **constante** : on remplace $y'$ par 0 et on résout.\n\n**2.** On prend les solutions de $y' = ay$, sans le $b$ : " + r`$C\,\mathrm e^{ax}$.` + "\n\n**3.** On additionne les deux.\n\n" + r`$$y = C\,\mathrm e^{ax} + \text{constante}$$` + "\n\n**4.** S'il y a une condition de départ, on trouve $C$."),
    { titre: "Pas à pas", ...E("", null, pas("Résous $y' = 2y + 6$ avec $y(0) = 1$.", [["$0 = 2y + 6$", [["$y = -3$", true], ["$y = 3$", false, "$2y = -6$."]], "La solution constante."], ["$y' = 2y$, sans le 6", [[r`$C\,\mathrm e^{2x}$`, true], [r`$\mathrm e^{2x} + C$`, false, "La constante **multiplie** l'exponentielle."]], "Ses solutions ?"], [r`$y = C\,\mathrm e^{2x} - 3$ et $y(0) = 1$`, [["$C - 3 = 1$, donc $C = 4$", true], ["$C = 1$", false, r`En 0 : $C \times 1 - 3 = 1$.`]], "Trouve $C$."]], r`$y = 4\,\mathrm e^{2x} - 3$`, "")) },
    { titre: "À toi", ...E("Remplace, ou dérive pour vérifier.", null, paires("Associe chaque équation à une solution.", [["$y' = -y$", r`$2\,\mathrm e^{-x}$`], ["$y' = y + 1$", r`$\mathrm e^x - 1$`], ["$y' = 4$", "$4x + 7$"], ["$y' = -y + 5$", "$5$"]], "$y' = 4$ demande simplement une primitive. Et 5 est la solution constante de la dernière.")) },
  ]),
  ...partie("3. Dans la vraie vie", [
    { titre: "Le café refroidit", ...E("Un café à 80 °C est posé dans une pièce à 20 °C. Plus il est loin de 20 °C, plus il refroidit vite : $y' = -0,1(y - 20)$.", ["repere", { x: [0, 60], y: [0, 90], grad: 10, h: 260, courbes: [{ f: (x) => 20 + 60 * Math.exp(-.1 * x) }], plus: (d) => d.seg(0, 20, 60, 20, G, { "stroke-dasharray": "5 4" }) }], pas("Trouve sa température au temps $t$.", [["$0 = -0,1(y - 20)$", [["Solution constante : $20$", true], ["Solution constante : $80$", false, "La parenthèse s'annule pour $y = 20$."]], "La solution constante ?"], [r`$y = C\,\mathrm e^{-0,1t} + 20$ et $y(0) = 80$`, [["$C = 60$", true], ["$C = 80$", false, "$C + 20 = 80$."]], "Trouve $C$."]], r`$y = 20 + 60\,\mathrm e^{-0,1t}$`, "L'exponentielle s'efface avec le temps : il reste 20, la température de la pièce.")) },
  ]),
  ...partie("4. Quand on ne sait pas résoudre", [
    { titre: "La méthode d'Euler", ...E("On connaît la pente au départ : on avance un peu tout droit. On recalcule la pente, on avance encore. Ici $y' = y$ et $y(0) = 1$, jusqu'à $x = 2$. En violet, la vraie solution.", euler, choix("Que se passe-t-il quand on augmente le nombre de pas ?", ["On se rapproche de la vraie courbe", "On s'en éloigne", "Rien ne change"], 0, "Des pas plus petits suivent mieux la courbe. C'est ainsi que les ordinateurs prévoient la météo.")) },
    { titre: "Un pas, à la main", ...E(r`On avance de $h$. La hauteur change de $h \times$ pente :` + "\n\n" + r`$$\text{nouvelle hauteur} = y + h \times y'$$`, null, nombre("$y' = 2y$ et $y(0) = 3$. On avance de $h = 0,1$. Quelle est la nouvelle hauteur ?", 3.6, r`La pente au départ est $2 \times 3 = 6$. Donc $3 + 0,1 \times 6 = 3,6$.`, { i: "Calcule d'abord la pente au départ." })) },
  ]),
];
export const defi = [E("**Défi.** $x^2$ est une solution de $y' = y + 2x - x^2$.", null, choix("Quelles sont toutes les solutions ?", [r`$x^2 + C\,\mathrm e^x$`, r`$C x^2$`, r`$x^2 + C$`, r`$C(x^2 + \mathrm e^x)$`], 0, r`Même recette : une solution particulière, plus toutes celles de $y' = y$, c'est-à-dire $C\,\mathrm e^x$.`))];
export const fiche = {
  idee: "L'inconnue est une fonction, reliée à sa dérivée. L'exponentielle est toujours dans la solution.",
  cours: [["$y' = ay$", r`Solutions : $C\,\mathrm e^{ax}$, avec $C$ réel.`], ["$y' = ay + b$ (avec $a \\neq 0$)", r`Solutions : $C\,\mathrm e^{ax} - \dfrac{b}{a}$. Le nombre $-\dfrac{b}{a}$ est la solution constante.`], ["$y' = ay + f$", r`Une solution particulière, plus $C\,\mathrm e^{ax}$.`], ["Condition initiale", "La valeur en 0 permet de trouver $C$ : une seule solution."]],
  methodes: [["Résoudre $y' = ay + b$", ["Solution constante : remplace $y'$ par 0.", r`Ajoute $C\,\mathrm e^{ax}$.`, "Utilise la condition de départ pour trouver $C$, **à la fin**."], r`$y' = 2y + 6$, $y(0) = 1$ : $4\,\mathrm e^{2x} - 3$.`], ["Vérifier qu'une fonction est solution", ["Calcule $y'$ d'un côté.", "Calcule $ay + b$ de l'autre.", "Compare."], ""]],
  pieges: [[r`$\mathrm e^{ax} + C$`, r`C'est $C\,\mathrm e^{ax}$ : la constante multiplie.`], ["Trouver $C$ avant d'avoir ajouté la constante.", "D'abord la forme complète, ensuite $C$."], [r`$C = y(0)$ à chaque fois.`, "Seulement pour $y' = ay$."]],
  test: [["Solutions de $y' = -4y$ ?", r`$C\,\mathrm e^{-4x}$`], ["Solution constante de $y' = 3y - 12$ ?", "$y = 4$"], ["$y' = 5y$ et $y(0) = 2$ ?", r`$2\,\mathrm e^{5x}$`]],
};
export const cartes = [
  formule("Solutions de $y' = ay$", r`$C\,\mathrm e^{ax}$, avec $C$ réel`),
  formule("Solutions de $y' = ay + b$", r`$C\,\mathrm e^{ax} - \dfrac{b}{a}$`),
  methode("Résoudre $y' = ay + b$ avec $y(0)$ donné", ["Je cherche la solution constante ($y' = 0$)", r`J'ajoute $C\,\mathrm e^{ax}$`, "Je remplace $x$ par 0 pour trouver $C$"]),
  methode("Vérifier qu'une fonction est solution", ["Je la dérive", "Je calcule l'autre côté de l'équation", "Je compare"]),
  formule("Méthode d'Euler : la nouvelle hauteur", r`$y + h \times y'$`),
];
export const retenir = [r`$y' = ay$ : solutions $C\,\mathrm e^{ax}$`, r`$y' = ay + b$ : solutions $C\,\mathrm e^{ax} - \dfrac{b}{a}$ (la constante s'obtient avec $y' = 0$)`, "La condition de départ donne $C$, à la fin."];
export const labo = courant;
