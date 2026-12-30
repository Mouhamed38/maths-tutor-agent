import { r, E, choix, nombre, tri, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, O, DOUX } from "./outils.js";


const FN = [["$x^2$", (x) => x * x, "paire"], ["$x^3$", (x) => x ** 3, "impaire"], [r`$|x|$`, Math.abs, "paire"], [r`$\dfrac{1}{x}$`, (x) => (Math.abs(x) < .12 ? NaN : 1 / x), "impaire"], ["$x + 2$", (x) => x + 2, "ni paire ni impaire"]];
const miroir = ["libre", { w: 340, h: 250, init: { k: 0, x: 1 }, choix: "k", boutons: FN.map(([n], i) => [n, i]), curseurs: { x: { nom: "$x$", min: 1, max: 3 } }, dessine: (sc, s, x) => {
  const f = FN[s.k][1], X = (v) => 170 + 42 * v, Y = (v) => 125 - 13 * v; for (let i = -3; i <= 3; i++) { sc.seg(X(i), 5, X(i), 245, "#1f2338", { "stroke-width": 1 }); sc.txt(X(i) + (i ? 0 : 8), 139, i, DOUX, { "font-size": 9 }); } sc.seg(4, 125, 336, 125, DOUX); sc.seg(170, 5, 170, 245, DOUX);
  let t = "", up = true; for (let i = -390; i <= 390; i++) { const v = f(i / 100); if (!Number.isFinite(v) || Math.abs(v) > 9.2) { up = true; continue; } t += `${up ? "M" : "L"}${X(i / 100)} ${Y(v)}`; up = false; } sc.chemin(t, V);
  for (const [u, c, n] of [[s.x, O, "x"], [-s.x, B, "−x"]]) { const v = f(u); if (Math.abs(v) < 9.2) { sc.seg(X(u), Y(0), X(u), Y(v), c, { "stroke-width": 3 }); sc.rond(X(u), Y(v), 6, c); } sc.txt(X(u), v > 0 ? 156 : 116, n, c, { "font-weight": 700 }); }
  const a = f(s.x), b = f(-s.x); x.lire(`$f(${s.x}) ${Number.isInteger(a * 100) ? "=" : "\\approx"} ${fr(a)}$ et $f(-${s.x}) ${Number.isInteger(b * 100) ? "=" : "\\approx"} ${fr(b)}$`);
} }];

export const intro = {
  pourquoi: "Un visage vu de face est presque pareil à gauche et à droite. Certaines courbes ont la même qualité. Quand on le sait, on étudie seulement une moitié, et l'autre est offerte.",
  savoir: ["reconnaître une fonction paire ou impaire sur sa courbe ;", "le prouver par un calcul ;", "utiliser la symétrie pour gagner du temps."],
  avant: [r`$(-x)^2 = x^2$ et $(-x)^3 = -x^3$.`, "Une symétrie par rapport à une droite, c'est un pliage. Par rapport à un point, c'est un demi-tour."],
};
export const etapes = [
  ...partie("1. Plier la feuille", [
    { titre: "Même hauteur ?", ...E("On regarde la courbe en $x$ (orange) et en $-x$ (bleu), à la même distance de 0, de chaque côté. Reste sur $x^2$ et change $x$.", miroir, choix("Que remarques-tu pour $x^2$ ?", ["Les deux points sont toujours à la même hauteur", "Le bleu est toujours plus haut", "Ils sont à des hauteurs opposées"], 0, "Si on plie la feuille sur l'axe vertical, les deux moitiés se superposent.")) },
    cours("Fonction paire", r`Une fonction est **paire** quand $-x$ et $x$ ont la même image :` + "\n\n$$f(-x) = f(x)$$\n\nSa courbe est symétrique par rapport à l'**axe des ordonnées** (l'axe vertical).\n\nExemples : $x^2$ et $|x|$. Le mot vient des puissances paires : $x^2$, $x^4$..."),
    { titre: "À toi", ...E("$f$ est paire et $f(5) = 12$.", null, nombre("Combien vaut $f(-5)$ ?", 12, "Même image pour $-5$ et $5$.")) },
  ]),
  ...partie("2. Faire un demi-tour", [
    { titre: "Hauteurs opposées", ...E("Touche $x^3$, puis change $x$.", miroir, choix("Que remarques-tu pour $x^3$ ?", ["Les hauteurs sont opposées : 8 et −8", "Les hauteurs sont égales", "Aucun lien"], 0, "Si on fait faire un demi-tour à la feuille autour de l'origine, la courbe retombe sur elle-même.")) },
    cours("Fonction impaire", r`Une fonction est **impaire** quand $-x$ et $x$ ont des images opposées :` + "\n\n$$f(-x) = -f(x)$$\n\nSa courbe est symétrique par rapport à l'**origine** du repère.\n\n" + r`Exemples : $x^3$, $\dfrac{1}{x}$ et $x$.`),
    { titre: "Trier avec la figure", ...E("Regarde chaque courbe.", miroir, tri("Range ces fonctions.", ["Paire", "Impaire", "Ni l'une ni l'autre"], [["$x^2$", 0], ["$x^3$", 1], ["$|x|$", 0], [r`$\dfrac{1}{x}$`, 1], ["$x + 2$", 2]], "Pour $x + 2$ : $f(1) = 3$ et $f(-1) = 1$. Ni égales, ni opposées. C'est le cas de la plupart des fonctions !")) },
  ]),
  ...partie("3. Le prouver par le calcul", [
    exemple("Une fonction paire", "Montrer que $f(x) = x^2 + 5$ est paire.", [["$f(-x) = (-x)^2 + 5$", "On remplace **partout** $x$ par $(-x)$, avec des parenthèses."], ["$= x^2 + 5$", "Le carré enlève le signe moins."], ["$= f(x)$", "On retrouve la formule de départ : la fonction est paire."]]),
    { titre: "À toi", ...E("", null, pas("Étudie la parité de $f(x) = x^3 - 4x$.", [["$f(-x)$", [["$(-x)^3 - 4 \\times (-x)$", true], ["$-x^3 - 4x$", false, "Il faut aussi remplacer le second $x$."]], "Remplace $x$ par $(-x)$."], [r`$(-x)^3 - 4 \times (-x)$`, [["$-x^3 + 4x$", true], ["$x^3 + 4x$", false, "$(-x)^3 = -x^3$."]], "Calcule."], ["$-x^3 + 4x$", [["$-(x^3 - 4x) = -f(x)$", true], ["$x^3 - 4x = f(x)$", false, "Tous les signes ont changé."]], "Compare avec $f(x)$."]], "$f$ est impaire.", "")) },
    { titre: "Prouver que non", ...E("Pour montrer qu'une fonction n'est **pas** paire, un seul contre-exemple suffit. Soit $f(x) = x^2 + x$.", null, choix("Quel calcul le prouve ?", ["$f(1) = 2$ et $f(-1) = 0$", "$f(0) = 0$", "$f(1) = 2$ et $f(2) = 6$"], 0, "$f(-1)$ n'est ni égal à $f(1)$, ni opposé : la fonction n'est ni paire, ni impaire.")) },
  ]),
  ...partie("4. S'en servir", [
    { titre: "La moitié du travail", ...E("$f$ est paire. Elle est croissante sur $[0\\,;4]$.", null, choix("Que fait-elle sur $[-4\\,;0]$ ?", ["Elle est décroissante", "Elle est croissante", "On ne peut pas savoir"], 0, "Dans un miroir, une pente qui monte devient une pente qui descend. Pense à la courbe en U.")) },
    { titre: "Et pour une impaire", ...E("Pour une fonction impaire, un demi-tour garde le sens : une montée reste une montée.", null, nombre("$f$ est impaire et $f(3) = -7$. Combien vaut $f(-3)$ ?", 7, "$f(-3) = -f(3) = -(-7) = 7$.", { i: "Prends l'opposé de $f(3)$." })) },
  ]),
];
export const defi = [E("**Défi.** $f$ est impaire et définie en 0. Que donne la formule $f(-x) = -f(x)$ pour $x = 0$ ?", null, nombre("Combien vaut $f(0)$ ?", 0, "$f(0) = -f(0)$. Le seul nombre égal à son opposé est 0. La courbe passe donc par l'origine."))];
export const fiche = {
  idee: "Paire : même image en $x$ et en $-x$, la courbe se plie. Impaire : images opposées, la courbe fait un demi-tour.",
  cours: [["Fonction paire", "$f(-x) = f(x)$. Symétrie par rapport à l'axe des ordonnées. Exemples : $x^2$, $|x|$."], ["Fonction impaire", r`$f(-x) = -f(x)$. Symétrie par rapport à l'origine. Exemples : $x$, $x^3$, $\dfrac{1}{x}$.`], ["Condition", "L'ensemble de définition doit lui aussi être symétrique : si $x$ est permis, $-x$ aussi."]],
  methodes: [["Étudier la parité", ["Calcule $f(-x)$, avec des parenthèses autour de $-x$.", "Simplifie.", "Tu retrouves $f(x)$ : paire. Tu trouves $-f(x)$ : impaire."], "$f(x) = x^3 - 4x$ : $f(-x) = -x^3 + 4x = -f(x)$, donc impaire."], ["Montrer que $f$ n'est ni paire ni impaire", ["Calcule $f(1)$ et $f(-1)$.", "Montre qu'ils ne sont ni égaux, ni opposés."], "$x^2 + x$ : 2 et 0."]],
  pieges: [["Oublier les parenthèses : $-x^2$ au lieu de $(-x)^2$.", "$(-x)^2 = x^2$"], ["Croire que toute fonction est paire ou impaire.", "La plupart ne sont ni l'une ni l'autre."], ["Conclure « paire » avec un seul exemple.", "Il faut le calcul avec $x$."]],
  test: [["Parité de $x^2 - 3$ ?", "Paire."], ["Parité de $5x$ ?", "Impaire."], ["$f$ paire, $f(2) = 9$ : $f(-2)$ ?", "9"]],
};
export const cartes = [
  formule("Fonction paire : formule et symétrie", "$f(-x) = f(x)$\nSymétrie par rapport à l'axe des ordonnées"),
  formule("Fonction impaire : formule et symétrie", "$f(-x) = -f(x)$\nSymétrie par rapport à l'origine"),
  formule(r`Parité de $x^2$, $|x|$, $x^3$ et $\dfrac{1}{x}$`, r`$x^2$ et $|x|$ : paires` + "\n" + r`$x^3$ et $\dfrac{1}{x}$ : impaires`),
  methode("Étudier la parité d'une fonction", ["Je calcule $f(-x)$, avec des parenthèses", "Si je retrouve $f(x)$ : paire", "Si je trouve $-f(x)$ : impaire"]),
];
export const retenir = ["Paire : $f(-x) = f(x)$, symétrie par rapport à l'axe des ordonnées.", "Impaire : $f(-x) = -f(x)$, symétrie par rapport à l'origine."];
export const labo = miroir;
