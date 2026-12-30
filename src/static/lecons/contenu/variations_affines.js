import { r, E, choix, nombre, but, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { V, B, G, O, R, lin, plus, axe, tabSignes } from "./outils.js";


const accr = ["repere", { x: [-5, 6], y: [-5, 7], h: 300, init: { m: 2 }, curseurs: { m: { nom: "$m$", min: -3, max: 3 } }, courbes: [{ f: (x, s) => s.m * x + 1 }], points: [{ nom: "A", x: 0, sur: (x, s) => s.m * x + 1, axe: "x", c: B, dom: [-4, 5] }, { nom: "B", x: 1, sur: (x, s) => s.m * x + 1, axe: "x", c: O, dom: [-4, 5] }], avant: (d, s) => { const a = s.A.x, b = s.B.x, f = (x) => s.m * x + 1; d.seg(a, f(a), b, f(a), G, { "stroke-width": 3 }); d.seg(b, f(a), b, f(b), V, { "stroke-width": 3 }); }, lecture: (s) => { const dx = s.B.x - s.A.x, dy = s.m * dx; return dx ? `$\\dfrac{\\text{montée}}{\\text{avancée}} = \\dfrac{${dy}}{${dx}} = ${s.m}$` : "Écarte A et B"; } }];
const signe = (p = {}) => ["repere", { x: [-6, 6], y: [-6, 6], h: 300, init: { m: 1, z: 2 }, curseurs: { m: { nom: "$m$", min: -2, max: 2 }, z: { nom: "Traverse l'axe en", min: -4, max: 4 } }, courbes: [], avant: (d, s) => { const f = (x) => s.m * (x - s.z); d.courbe((x) => (f(x) >= 0 ? f(x) : NaN), G, undefined, 3.5); d.courbe((x) => (f(x) <= 0 ? f(x) : NaN), R, undefined, 3.5); }, plus: (d, s) => s.m && d.pt(s.z, 0, "", O), lecture: (s) => s.m ? `$f(x) = ${lin(s.m, -s.m * s.z)}$ : ${s.m > 0 ? "négative puis positive" : "positive puis négative"}` : "$f(x) = 0$ : la droite est sur l'axe", ...p }];

export const intro = {
  pourquoi: "Une citerne se vide régulièrement. À quel moment est-elle vide ? Une application devient rentable à partir de combien d'utilisateurs ? Pour une fonction affine, tout se joue sur deux choses : elle monte ou elle descend, et l'endroit où elle traverse zéro.",
  savoir: ["calculer un taux d'accroissement ;", "donner les variations d'une fonction affine ;", "dresser son tableau de signes."],
  avant: ["Une fonction affine : $f(x) = mx + p$. Sa courbe est une droite.", "Résoudre $2x - 6 = 0$."],
};
export const etapes = [
  ...partie("1. Le taux d'accroissement", [
    { titre: "De combien ça monte ?", ...E("De A à B, on **avance** (vert) et on **monte** (violet). Déplace A et B, sans toucher à $m$.", accr, choix("Que se passe-t-il pour le quotient montée ÷ avancée ?", ["Il ne change pas : il vaut toujours $m$", "Il augmente quand on écarte les points", "Il vaut toujours 1"], 0, "Une droite monte toujours au même rythme. Ce rythme s'appelle le **taux d'accroissement**.")) },
    cours("La formule", r`Pour deux nombres différents $a$ et $b$, une fonction affine $f(x) = mx + p$ vérifie :` + "\n\n" + r`$$m = \dfrac{f(b) - f(a)}{b - a}$$` + "\n\nEn haut, la différence des **sorties**. En bas, la différence des **entrées**, dans le même ordre.\n\n$p$ est la hauteur au départ : $p = f(0)$."),
    exemple("Retrouver la fonction", "$f$ est affine, $f(1) = 5$ et $f(4) = -1$.", [[r`$m = \dfrac{-1 - 5}{4 - 1} = \dfrac{-6}{3} = -2$`, "Sorties en haut, entrées en bas."], ["$f(x) = -2x + p$", "On connaît $m$."], [r`$5 = -2 \times 1 + p$`, "On utilise $f(1) = 5$."], ["$p = 7$", "Car $5 + 2 = 7$."], ["$f(x) = -2x + 7$", r`On vérifie avec l'autre : $-2 \times 4 + 7 = -1$. Juste.`]]),
    { titre: "À toi", ...E("$f$ est affine, $f(2) = 3$ et $f(6) = 11$.", null, nombre("Combien vaut $m$ ?", 2, r`$\dfrac{11 - 3}{6 - 2} = \dfrac{8}{4} = 2$.`, { i: "Différence des sorties, divisée par différence des entrées." })) },
  ]),
  ...partie("2. Monter ou descendre", [
    { titre: "Le rôle de $m$", ...E("", null, tri("Range ces fonctions.", ["Croissante", "Décroissante", "Constante"], [["$3x - 5$", 0], ["$-2x + 9$", 1], ["$4$", 2], ["$7 - x$", 1], [r`$\dfrac{x}{2} - 1$`, 0]], r`$7 - x = -1x + 7$ : $m = -1$. Et $\dfrac{x}{2} = 0,5x$ : $m = 0,5$.`)) },
    exemple("Pourquoi ?", "Prenons $a < b$ et comparons $f(a)$ et $f(b)$, avec $f(x) = mx + p$.", [["$f(b) - f(a) = (mb + p) - (ma + p)$", "On regarde la différence."], ["$= mb - ma$", "Les $p$ s'en vont."], ["$= m(b - a)$", "On met $m$ en facteur."], ["$b - a$ est positif", "Car $a < b$. Le signe du résultat est donc celui de $m$."], ["Si $m > 0$ : $f(b) > f(a)$, croissante", "Et si $m < 0$ : $f(b) < f(a)$, décroissante."]]),
  ]),
  ...partie("3. Le signe", [
    { titre: "Avant et après zéro", ...E("Vert : la fonction est positive, au-dessus de l'axe. Rouge : elle est négative. Change $m$ et l'endroit où elle traverse.", signe(), but("Obtiens une fonction **positive avant 3** et négative après.", (s) => s.m < 0 && s.z === 3, { m: -1, z: 3 }, "Elle doit descendre, donc $m$ est négatif. Et elle traverse l'axe en 3.", (s) => s.m >= 0 ? "Pour être positive d'abord, il faut descendre." : "Elle doit traverser l'axe en 3.")) },
    exemple("Le tableau de signes", "Étudier le signe de $f(x) = -2x + 6$.", [["$-2x + 6 = 0$ donne $x = 3$", "On cherche où elle traverse zéro."], ["$m = -2$ est négatif : la droite descend", "Donc elle est d'abord positive, puis négative."], ["$+$ avant 3, $0$ en 3, $-$ après 3", "On remplit le tableau dans cet ordre."]], tabSignes([3], [{ nom: "−2x + 6", s: [1, -1], z: [0] }])),
    { titre: "À toi", ...E("On étudie $f(x) = 3x + 12$. Elle vaut 0 pour $x = -4$.", tabSignes([-4], [{ nom: "3x + 12", z: [0] }]), but("Remplis le tableau.", (s) => s.c[0].join() === "-1,1", { c: [[-1, 1]] }, "$m = 3$ est positif : la droite monte. Elle est donc négative avant $-4$, positive après.", "La droite monte ou descend ?")) },
    { titre: "Une citerne", ...E("Une citerne de 600 L perd 40 L par heure. Il reste $f(x) = 600 - 40x$ litres après $x$ heures.", null, nombre("Au bout de combien d'heures est-elle vide ?", 15, r`$600 - 40x = 0$ donne $x = \dfrac{600}{40} = 15$. Après, la formule donnerait des litres négatifs : elle n'a plus de sens.`, { u: "h" })) },
  ]),
];
export const defi = [E("**Défi.** Une fonction affine vérifie $f(2) = 7$ et $f(5) = 1$.", null, choix("Pour quels $x$ est-elle négative ?", ["$x > 5,5$", "$x < 5,5$", "$x > 5$"], 0, r`$m = \dfrac{1 - 7}{5 - 2} = -2$, puis $p = 11$. $-2x + 11 = 0$ pour $x = 5,5$, et la droite descend.`))];
export const fiche = {
  idee: "Le nombre $m$ dit si la droite monte ou descend. L'endroit où elle vaut 0 sépare les signes.",
  cours: [["Taux d'accroissement", r`$$m = \dfrac{f(b) - f(a)}{b - a}$$`], ["Variations", "$m > 0$ : croissante. $m < 0$ : décroissante. $m = 0$ : constante."], ["Signe", r`$mx + p$ s'annule en $-\dfrac{p}{m}$ (si $m \neq 0$). $m > 0$ : négative puis positive. $m < 0$ : positive puis négative.`]],
  methodes: [["Trouver une fonction affine avec deux images", ["Calcule $m$ : différence des sorties sur différence des entrées.", "Remplace dans $f(x) = mx + p$ avec un point connu.", "Trouve $p$, puis vérifie avec l'autre point."], "$f(1) = 5$, $f(4) = -1$ : $f(x) = -2x + 7$"], ["Dresser le tableau de signes", ["Résous $mx + p = 0$.", "Regarde le signe de $m$ : ça monte ou ça descend ?", "Remplis : − 0 + si ça monte, + 0 − si ça descend."], "$-2x + 6$ : + avant 3, − après 3."]],
  pieges: [["Mettre toujours − puis +.", "Seulement si $m$ est positif."], [r`Inverser : $\dfrac{b - a}{f(b) - f(a)}$.`, "Les sorties sont en haut."], ["Confondre décroissante et négative.", "$-2x + 6$ est décroissante, mais positive avant 3."]],
  test: [["$f(x) = 5 - 4x$ : sens de variation ?", "Décroissante : $m = -4$."], ["Où $2x - 9$ s'annule-t-elle ?", "En $4,5$."], ["Signe de $x - 1$ avant 1 ?", "Négatif."]],
};
export const cartes = [
  formule("Taux d'accroissement d'une fonction affine entre $a$ et $b$", r`$m = \dfrac{f(b) - f(a)}{b - a}$`),
  formule("Variations de $f(x) = mx + p$", "$m > 0$ : croissante\n$m < 0$ : décroissante\n$m = 0$ : constante"),
  formule("Signe de $mx + p$ quand $m > 0$", "Négatif, puis 0, puis positif"),
  methode("Dresser le tableau de signes de $-2x + 6$", ["$-2x + 6 = 0$ pour $x = 3$", "$m = -2$ : la droite descend", "+ avant 3, − après 3"]),
  methode("Trouver $f$ affine quand on connaît deux images", ["Je calcule $m$ avec le taux d'accroissement", "Je remplace avec un point pour trouver $p$", "Je vérifie avec l'autre point"]),
];
export const retenir = [r`$m = \dfrac{f(b) - f(a)}{b - a}$`, "$m > 0$ : la fonction monte, elle est négative puis positive.", "$m < 0$ : elle descend, elle est positive puis négative."];
export const labo = signe();
