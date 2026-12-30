import { r, E, choix, nombre, but, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
export const signes = (z, g, d) => `<table class="signes"><tr><th>$x$</th><td>$-\\infty$</td><td></td><td>$${z}$</td><td></td><td>$+\\infty$</td></tr><tr><th>signe</th><td></td><td>$${g}$</td><td>$0$</td><td>$${d}$</td><td></td></tr></table>`;
const affine = (m, p) => ["repere", { x: [-6, 6], y: [-8, 8], gradY: 2, curseurs: { m: { nom: "$a$", min: -3, max: 3 }, p: { nom: "$b$", min: -6, max: 6 } }, init: { m, p }, courbes: [{ f: (x, s) => s.m * x + s.p }], plus: (d, s) => { if (!s.m) return; const z = -s.p / s.m; d.bande(s.m > 0 ? z : -6, s.m > 0 ? 6 : z, "#35d399"); d.bande(s.m > 0 ? -6 : z, s.m > 0 ? z : 6, "#ff6b70"); d.pt(z, 0, "", "#ffb648"); }, lecture: (s) => s.m ? signes(fr(-s.p / s.m), s.m > 0 ? "-" : "+", s.m > 0 ? "+" : "-") : "Fonction constante : elle ne change pas de signe." }];

export const intro = {
  pourquoi: "À partir de combien de séances un abonnement devient-il rentable ? La réponse n'est pas un nombre, mais **tous les nombres à partir de** quelque chose. C'est une inéquation.",
  savoir: ["résoudre une inéquation ;", "écrire les solutions avec un intervalle ;", "trouver le signe de $ax + b$."],
  avant: ["Résoudre une équation comme $3x + 12 = 0$.", "$a < b$ : $a$ est plus petit que $b$, donc plus à gauche."],
};
export const etapes = [
  ...partie("1. Beaucoup de solutions", [
    { titre: "Tester des nombres", ...E(r`$2x + 1 \geqslant 3x - 5$ se lit « $2x + 1$ est plus grand que $3x - 5$, ou égal ». Déplace $x$ : le calcul est fait pour toi, et la zone devient verte quand c'est vrai.`, ["droite", { min: -4, max: 12, points: [{ nom: "x", x: 0 }], lecture: (s) => { const g = 2 * s.x + 1, d = 3 * s.x - 5; return `gauche : ${fr(g)}, droite : ${fr(d)} → ${g >= d ? "**vrai** ✓" : "faux ✗"}`; }, zone: (s) => (2 * s.x + 1 >= 3 * s.x - 5 ? [[s.x - .25, s.x + .25]] : []) }], but("Trouve le **plus grand** entier qui convient.", (s) => s.x === 6, { x: 6 }, r`Pour 6 : $13 \geqslant 13$, vrai. Pour 7 : $15 \geqslant 16$, faux. Tous les nombres jusqu'à 6 conviennent : il y en a une infinité.`)) },
    cours("Écrire un intervalle", r`« Tous les nombres jusqu'à 6 » s'écrit $\left]-\infty\,;6\right]$. On lit les deux bouts : cela va de « moins l'infini » à 6.` + "\n\nLe crochet tourné **vers** le nombre veut dire que le nombre est **compris**. Tourné vers l'extérieur, il est exclu.\n\n" + r`$x \leqslant 6$ : $\left]-\infty\,;6\right]$` + "\n\n" + r`$x < 6$ : $\left]-\infty\,;6\right[$` + "\n\n" + r`$x > 6$ : $\left]6\,;+\infty\right[$`),
    { titre: "À toi", ...E("Vers l'infini, le crochet est toujours ouvert.", null, paires("Associe.", [["$x < 3$", r`$\left]-\infty\,;3\right[$`], [r`$x \leqslant 3$`, r`$\left]-\infty\,;3\right]$`], [r`$x \geqslant 3$`, r`$\left[3\,;+\infty\right[$`], ["$x > 3$", r`$\left]3\,;+\infty\right[$`]], "« Ou égal » : le nombre est compris.")) },
  ]),
  ...partie("2. Résoudre", [
    { titre: "Presque comme une équation", ...E("On fait la même chose des deux côtés. Tant qu'on ajoute, qu'on soustrait ou qu'on divise par un positif, le symbole ne change pas.", null, pas("Résous $8x - 10 < 5x + 2$.", [["$8x - 10 < 5x + 2$", [["$-5x$ des deux côtés", true], ["$+5x$ des deux côtés", false, "Le $5x$ de droite ne disparaîtrait pas."]], "Les $x$ d'un côté."], ["$3x - 10 < 2$", [["$+10$ des deux côtés", true], ["$-10$ des deux côtés", false, "Le $-10$ doit disparaître."]], "Les nombres de l'autre."], ["$3x < 12$", [["$\\div 3$, on garde $<$", true], ["$\\div 3$, on retourne en $>$", false, "3 est positif."]], "Dernière étape."]], r`$x < 4$, donc $S = \left]-\infty\,;4\right[$`, "")) },
    { titre: "L'exception", ...E("Multiplie $a$ et $b$ par $-1$. Les fils se croisent : le plus petit devient le plus grand.", ["droite", { min: -6, max: 6, points: [{ nom: "a", x: 1 }, { nom: "b", x: 4 }], op: (v) => -v, nomOp: (n) => "−" + n }], choix("$1 < 4$. Que devient cette inégalité quand on multiplie par $-1$ ?", ["$-1 > -4$", "$-1 < -4$"], 0, "$-1$ est à droite de $-4$. Quand on multiplie ou divise par un **négatif**, on retourne le symbole.")) },
    exemple("Fait ensemble", r`Résolvons $-2x + 6 \geqslant 0$.`, [[r`$-2x \geqslant -6$`, "On enlève 6 des deux côtés. Le symbole ne change pas."], [r`$x \leqslant 3$`, "On divise par $-2$, un négatif : le symbole se **retourne**."], [r`$S = \left]-\infty\,;3\right]$`, "3 est compris, à cause du « ou égal »."], [r`Test avec $x = 0$ : $6 \geqslant 0$, vrai`, "0 est bien dans l'intervalle. Un test prend dix secondes et évite l'erreur de sens."]]),
    { titre: "À toi", ...E("", null, choix("Résous $5 - 3x > 11$.", [r`$x < -2$`, r`$x > -2$`, r`$x < 2$`], 0, r`$-3x > 6$, puis on divise par $-3$ en retournant : $x < -2$. Test avec $-3$ : $5 + 9 = 14 > 11$, vrai.`, { 1: "Tu as divisé par $-3$ : retourne le symbole.", 2: "$6 \\div (-3) = -2$." })) },
  ]),
  ...partie("3. Le signe de ax + b", [
    { titre: "Vert ou rouge", ...E("Voici la droite de $ax + b$. En vert, là où elle est positive (au-dessus de l'axe). En rouge, négative. Change $a$ et $b$.", affine(1, 2), choix("À **droite** du point où la droite coupe l'axe, quel est le signe ?", ["Le même que celui de $a$", "Toujours positif", "Le même que celui de $b$"], 0, "Si $a$ est positif, la droite monte : elle est positive à droite. Si $a$ est négatif, elle descend : négative à droite.")) },
    { titre: "Fabrique une droite", ...E("", affine(1, 2), but("Obtiens une droite **positive avant** 3 et négative après.", (s) => s.m < 0 && -s.p / s.m === 3, { m: -2, p: 6 }, "$-2x + 6$ s'annule en 3, et $a = -2$ est négatif.", "Il faut une droite qui descend et qui coupe l'axe en 3.")) },
    exemple("Le tableau de signes", "Étudions le signe de $3x + 12$.", [["$3x + 12 = 0$ quand $x = -4$", "On cherche où la droite coupe l'axe."], ["$a = 3$ est positif", "La droite monte."], ["Négatif avant $-4$, positif après", signes("-4", "-", "+")]]),
    { titre: "À toi", ...E("", null, choix("Quel est le signe de $-5x + 10$ ?", ["Positif avant 2, négatif après", "Négatif avant 2, positif après", "Positif avant −2, négatif après"], 0, "$-5x + 10 = 0$ quand $x = 2$, et $a = -5$ est négatif : négatif à droite.", { 1: "La droite descend.", 2: "$-5x = -10$ donne $x = 2$." })) },
  ]),
];
export const defi = [
  E("**Défi.** Pour un produit, on combine les signes des deux facteurs.", ["repere", { x: [-5, 5], y: [-8, 8], gradY: 2, courbes: [{ f: (x) => x - 2, c: "#4ea1ff" }, { f: (x) => x + 3, c: "#ffb648" }, { f: (x) => (x - 2) * (x + 3) }], points: [{ nom: "x", x: 0, y: 0, axe: "x", pas: .5 }], lecture: (s) => `$(${fr(s.x.x - 2)}) \\times (${fr(s.x.x + 3)}) = ${fr((s.x.x - 2) * (s.x.x + 3))}$` }], choix("Quand a-t-on $(x - 2)(x + 3) < 0$ ?", ["Entre $-3$ et $2$", "Avant $-3$ et après $2$", "Entre $-2$ et $3$"], 0, "Entre les deux, un facteur est négatif et l'autre positif : le produit est négatif.")),
  E("**Défi.** Deux abonnements : 25 € par mois, ou 10 € puis 3 € la séance.", null, choix("Quand le premier est-il plus avantageux ?", ["À partir de 6 séances", "À partir de 5 séances", "À partir de 4 séances"], 0, "$25 < 10 + 3x$ donne $x > 5$. À 5 séances, c'est le même prix.", { 1: "À 5 séances : $10 + 15 = 25$, égalité." })),
];
export const fiche = {
  idee: "Une inéquation se résout comme une équation, sauf quand on divise par un négatif : il faut retourner le symbole.",
  cours: [["Sens de l'inégalité", "Ajouter, soustraire, multiplier ou diviser par un positif : on garde.\n\nMultiplier ou diviser par un négatif : on **retourne**."], ["Intervalles", r`$x \leqslant 6$ : $\left]-\infty\,;6\right]$ (6 compris). $x < 6$ : $\left]-\infty\,;6\right[$ (6 exclu).`], ["Signe de $ax + b$", "Il s'annule en $-\\dfrac{b}{a}$. À droite, il a le signe de $a$. À gauche, le signe contraire."]],
  methodes: [["Résoudre une inéquation", ["Mets les $x$ d'un côté, les nombres de l'autre.", "Divise (retourne le symbole si c'est par un négatif).", "Écris l'intervalle.", "Teste avec une valeur facile, comme 0."], r`$-2x + 6 \geqslant 0$ : $-2x \geqslant -6$, $x \leqslant 3$.`],
    ["Signe de $ax + b$", ["Résous $ax + b = 0$.", "Regarde le signe de $a$.", "Complète le tableau : signe de $a$ à droite."], "$3x + 12$ : négatif avant $-4$, positif après."]],
  pieges: [["Oublier de retourner : $-2x > 6$ donne $x > -3$.", "$x < -3$"], ["Retourner quand on soustrait.", "On ne retourne que pour × ou ÷ par un négatif."], [r`Écrire $\left[3\,;+\infty\right]$.`, "Vers l'infini, le crochet est toujours ouvert."]],
  test: [["$3x + 1 < 10$ ?", "$x < 3$"], [r`$-x \geqslant 4$ ?`, r`$x \leqslant -4$`], [r`Intervalle de $x > -1$ ?`, r`$\left]-1\,;+\infty\right[$`], ["Signe de $2x - 8$ ?", "Négatif avant 4, positif après."]],
};
export const cartes = [
  formule("Quand retourne-t-on le symbole d'une inéquation ?", "Quand on multiplie ou divise par un nombre négatif"),
  formule(r`Intervalle de $x \leqslant 6$ et de $x > 6$`, r`$\left]-\infty\,;6\right]$ et $\left]6\,;+\infty\right[$`),
  formule("Signe de $ax + b$", r`Il s'annule en $-\dfrac{b}{a}$` + "\nÀ droite : le signe de $a$. À gauche : le contraire"),
  methode("Résoudre une inéquation", ["Les $x$ d'un côté, les nombres de l'autre", "Je divise (je retourne si c'est par un négatif)", "J'écris l'intervalle", "Je teste avec 0"]),
];
export const retenir = ["Diviser par un négatif **retourne** le symbole.", "Signe de $ax + b$ : à droite du zéro, le signe de $a$.", "Un test avec 0 évite les erreurs de sens."];
export const labo = affine(1, 2);
