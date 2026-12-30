import { r, E, choix, but, tri, ordre, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { B, G, O, DOUX } from "./outils.js";
const course = ["libre", { w: 350, h: 210, init: { x: 2 }, curseurs: { x: { nom: "$x$", min: 1, max: 20 } }, dessine: (sc, s, x) => {
  const T = [["x³", s.x ** 3, B], ["eˣ", Math.exp(s.x), O]], L = (v) => Math.max(2, 290 * Math.log10(v) / 9);
  T.forEach(([n, v, c], i) => { sc.txt(18, 48 + 70 * i, n, c, { "font-weight": 700, "font-size": 16 }); sc.rect(40, 28 + 70 * i, L(v), 30, c, { rx: 5 }); sc.txt(40, 76 + 70 * i, v < 1e5 ? fr(v, 1) : fr(Math.round(v)), c, { "text-anchor": "start" }); });
  for (let k = 0; k <= 9; k += 3) { sc.seg(40 + 290 * k / 9, 168, 40 + 290 * k / 9, 174, DOUX); sc.txt(40 + 290 * k / 9, 190, ["1", "mille", "million", "milliard"][k / 3], DOUX, { "font-size": 10 }); } sc.seg(40, 171, 330, 171, DOUX);
  const q = Math.exp(s.x) / s.x ** 3; x.lire(r`$\dfrac{\mathrm e^x}{x^3} \approx ${fr(q, q < 10 ? 2 : 0)}$`);
} }];
const sand = ["repere", { x: [0, 14], y: [-1.2, 1.2], gradY: .5, grad: 2, h: 250, courbes: [{ f: (x) => Math.sin(3 * x) / x }, { f: (x) => 1 / x, c: G }, { f: (x) => -1 / x, c: G }] }];

export const intro = {
  pourquoi: r`$\mathrm e^x$ et $x^3$ deviennent tous les deux énormes. Mais si on les met en compétition, qui gagne ? Savoir qui est le plus rapide permet de résoudre d'un coup beaucoup de limites difficiles.`,
  savoir: [r`utiliser la règle « l'exponentielle gagne toujours » ;`, "encadrer une fonction pour trouver sa limite."],
  avant: ["Les formes indéterminées, et l'idée de mettre le plus fort en facteur.", r`$\mathrm e^{-x} = \dfrac{1}{\mathrm e^x}$`],
};
export const etapes = [
  ...partie("1. La course", [
    { titre: r`$x^3$ contre $\mathrm e^x$`, ...E("Sur cette règle, chaque grande graduation multiplie par 1 000. Fais grandir $x$.", course, but(r`En $x = 2$, c'est $x^3$ qui est devant. Trouve le premier entier, après 2, où $\mathrm e^x$ repasse devant.`, (s) => s.x === 5, { x: 5 }, r`Pour $x = 4$ : $54,6$ contre 64. Pour $x = 5$ : $148,4$ contre 125. Ensuite, l'écart devient gigantesque.`)) },
    cours("Les croissances comparées", "L'exponentielle bat **toutes** les puissances de $x$, même $x^{100}$. Il faut parfois attendre longtemps, mais elle finit toujours devant.\n\n" + r`$$\lim_{x \to +\infty} \dfrac{\mathrm e^x}{x^n} = +\infty$$` + "\n\nLe gagnant est en haut : le quotient explose. Si le gagnant est en bas, le quotient est écrasé vers 0 :\n\n" + r`$$\lim_{x \to +\infty} \dfrac{x^n}{\mathrm e^x} = 0$$`),
    { titre: "À toi", ...E("Où est l'exponentielle : en haut ou en bas ?", null, tri(r`Limite en $+\infty$ ?`, ["$0$", r`$+\infty$`], [[r`$\dfrac{\mathrm e^x}{x^5}$`, 1], [r`$\dfrac{x^2}{\mathrm e^x}$`, 0], [r`$x^{10}\,\mathrm e^{-x}$`, 0], [r`$\dfrac{\mathrm e^x}{1\,000x}$`, 1]], r`$x^{10}\,\mathrm e^{-x}$, c'est $\dfrac{x^{10}}{\mathrm e^x}$ : l'exponentielle est en bas.`)) },
    { titre: "De l'autre côté", ...E(r`En $-\infty$, $x\,\mathrm e^x$ est un très grand négatif fois un nombre minuscule. Qui gagne ? Regarde la courbe, tout à gauche.`, ["repere", { x: [-7, 2], y: [-1, 3], h: 240, courbes: [{ f: (x) => x * Math.exp(x) }] }], choix(r`Quelle est la limite de $x\,\mathrm e^x$ en $-\infty$ ?`, ["$0$", r`$-\infty$`, "$-1$"], 0, r`L'exponentielle l'emporte encore, et elle tend vers 0. En général : $\lim\limits_{x \to -\infty} x^n\mathrm e^x = 0$.`)) },
  ]),
  ...partie("2. S'en servir", [
    exemple("Le plus fort en facteur", r`Limite de $\mathrm e^x - x^2$ en $+\infty$. C'est « $\infty - \infty$ ».`, [[r`Le plus fort est $\mathrm e^x$`, "On le met en facteur."], [r`$\mathrm e^x\left(1 - \dfrac{x^2}{\mathrm e^x}\right)$`, r`En développant, on retrouve bien $\mathrm e^x - x^2$.`], [r`$\dfrac{x^2}{\mathrm e^x}$ tend vers 0`, "Croissances comparées : le gagnant est en bas."], [r`$1 - \dfrac{x^2}{\mathrm e^x}$ tend vers 1`, "La parenthèse ne pose plus de problème."], [r`$\lim (\mathrm e^x - x^2) = +\infty$`, "Très grand fois 1."]]),
    { titre: "À toi", ...E("", null, pas(r`Limite de $\dfrac{\mathrm e^x + x}{\mathrm e^x}$ en $+\infty$.`, [["On sépare en deux fractions", [[r`$1 + \dfrac{x}{\mathrm e^x}$`, true], [r`$1 + x$`, false, r`Il faut diviser $x$ aussi par $\mathrm e^x$.`]], "Simplifie."], [r`$\dfrac{x}{\mathrm e^x}$`, [["Tend vers $0$", true], [r`Tend vers $+\infty$`, false, "L'exponentielle gagne, et elle est en bas."]], "Sa limite ?"]], "La limite est $1$.", "")) },
    { titre: "Avec une fonction dedans", ...E(r`$x^2\,\mathrm e^{-x^2}$ : le même bloc $x^2$ apparaît deux fois. On l'appelle $X$.`, null, choix(r`Limite de $x^2\,\mathrm e^{-x^2}$ en $+\infty$ ?`, ["$0$", r`$+\infty$`, "$1$"], 0, r`$X\,\mathrm e^{-X} = \dfrac{X}{\mathrm e^X}$, avec $X$ qui tend vers $+\infty$ : la limite est 0.`)) },
  ]),
  ...partie("3. Coincer une fonction", [
    { titre: "Les gendarmes", ...E(r`En violet, $f(x) = \dfrac{\sin(3x)}{x}$. Elle monte et descend sans arrêt. Mais elle reste entre les deux courbes vertes, $\dfrac{1}{x}$ et $-\dfrac{1}{x}$.`, sand, choix(r`Quelle est sa limite en $+\infty$ ?`, ["$0$", "$1$", "Pas de limite, elle oscille"], 0, "Les deux courbes vertes tendent vers 0 et l'écrasent. Elle oscille, mais de moins en moins haut.")) },
    exemple("Comment trouver l'encadrement ?", r`On veut encadrer $\dfrac{\sin(3x)}{x}$, pour $x > 0$.`, [[r`$-1 \leqslant \sin(3x) \leqslant 1$`, "Un sinus ou un cosinus reste toujours entre $-1$ et 1. C'est le point de départ."], [r`$-\dfrac{1}{x} \leqslant \dfrac{\sin(3x)}{x} \leqslant \dfrac{1}{x}$`, "On divise tout par $x$, qui est positif : le sens ne change pas."], ["Les deux bords tendent vers 0", ""], ["La limite est 0", "Théorème des gendarmes."]]),
    { titre: "Un seul suffit pour l'infini", ...E("", null, pas(r`Limite de $x + \cos x$ en $+\infty$.`, [[r`$-1 \leqslant \cos x \leqslant 1$`, [[r`$x + \cos x \geqslant x - 1$`, true], [r`$x + \cos x \leqslant x - 1$`, false, r`Le plus petit que puisse valoir $\cos x$, c'est $-1$.`]], "Trouve une fonction plus petite."], [r`$x - 1$ tend vers $+\infty$`, [[r`$x + \cos x$ aussi`, true], ["On ne peut rien dire", false, "Elle est au-dessus d'une fonction qui explose."]], "Conclus."]], r`$+\infty$, par comparaison`, "")) },
    { titre: "Dans le bon sens", ...E(r`Être **au-dessus** d'une fonction qui monte à l'infini, ça dit tout. Être en dessous, ça ne dit rien.`, null, tri(r`Peut-on conclure, en $+\infty$ ?`, ["Oui", "Non"], [[r`$f(x) \geqslant x^2$`, 0], [r`$f(x) \leqslant x^2$`, 1], [r`$f(x) \leqslant -x$`, 0], [r`$2 - \dfrac{1}{x} \leqslant f(x) \leqslant 2 + \dfrac{1}{x}$`, 0]], r`$f(x) \leqslant -x$ : poussée vers le bas, elle tend vers $-\infty$. La dernière tend vers 2.`)) },
  ]),
];
export const defi = [E("**Défi.** Qui gagne la course ?", null, ordre(r`Range ces fonctions de la plus lente à la plus rapide en $+\infty$.`, [r`$\sqrt x$`, "$x$", "$x^{10}$", r`$\mathrm e^x$`, r`$\mathrm e^{2x}$`], [], r`Même $x^{10}$ finit par perdre contre $\mathrm e^x$. Et $\dfrac{\mathrm e^{2x}}{\mathrm e^x} = \mathrm e^x$ tend vers $+\infty$.`))];
export const fiche = {
  idee: "Quand deux morceaux se battent, on regarde qui est le plus rapide. L'exponentielle bat toutes les puissances.",
  cours: [["Croissances comparées", r`$\lim\limits_{x \to +\infty} \dfrac{\mathrm e^x}{x^n} = +\infty$` + "\n\n" + r`$\lim\limits_{x \to +\infty} x^n\mathrm e^{-x} = 0$` + "\n\n" + r`$\lim\limits_{x \to -\infty} x^n\mathrm e^x = 0$`], ["Gendarmes", r`$g \leqslant f \leqslant h$, et $g$ et $h$ ont la même limite $\ell$ : $f$ tend vers $\ell$.`], ["Comparaison", r`$f \geqslant g$ et $g$ tend vers $+\infty$ : $f$ tend vers $+\infty$.` + "\n\n" + r`$f \leqslant g$ et $g$ tend vers $-\infty$ : $f$ tend vers $-\infty$.`]],
  methodes: [[r`Limite avec $\mathrm e^x$ et des puissances`, [r`Mets $\mathrm e^x$ en facteur.`, r`Fais apparaître $\dfrac{x^n}{\mathrm e^x}$, qui tend vers 0.`, "Conclus."], r`$\mathrm e^x - x^2 = \mathrm e^x\left(1 - \dfrac{x^2}{\mathrm e^x}\right)$`], ["Limite avec un sinus ou un cosinus", [r`Écris $-1 \leqslant \cos x \leqslant 1$.`, "Fais apparaître la fonction étape par étape.", "Gendarmes ou comparaison."], r`$x + \cos x \geqslant x - 1$`]],
  pieges: [["Utiliser $f(x) \\leqslant x^2$ pour conclure.", r`Être sous une fonction qui tend vers $+\infty$ ne dit rien.`], ["Oublier de citer « par croissances comparées ».", "Il faut l'écrire sur la copie."], [r`Garder le sens en divisant par un nombre négatif.`, "Le sens change. Précise toujours $x > 0$."]],
  test: [[r`Limite de $\dfrac{x^3}{\mathrm e^x}$ en $+\infty$ ?`, "0"], [r`Limite de $x^2\mathrm e^x$ en $-\infty$ ?`, "0"], [r`Limite de $\dfrac{\cos x}{x^2}$ en $+\infty$ ?`, "0, par les gendarmes"]],
};
export const cartes = [
  formule(r`$\lim\limits_{x \to +\infty} \dfrac{\mathrm e^x}{x^n}$`, r`$+\infty$`),
  formule(r`$\lim\limits_{x \to -\infty} x^n\mathrm e^x$`, "$0$"),
  formule(r`$\lim\limits_{x \to +\infty} x^n\mathrm e^{-x}$`, "$0$"),
  formule("Théorème des gendarmes pour une fonction", r`Si $g \leqslant f \leqslant h$ et si $g$ et $h$ tendent vers $\ell$, alors $f$ tend vers $\ell$`),
  methode("Limite avec un sinus ou un cosinus", [r`J'écris $-1 \leqslant \cos x \leqslant 1$`, "Je construis la fonction étape par étape", "Je conclus par gendarmes ou comparaison"]),
];
export const retenir = [r`$\lim\limits_{x \to +\infty} \dfrac{\mathrm e^x}{x^n} = +\infty$ et $\lim\limits_{x \to -\infty} x^n\mathrm e^x = 0$ : l'exponentielle gagne.`, "Gendarmes : deux fonctions de même limite encadrent la troisième.", r`Au-dessus d'une fonction qui tend vers $+\infty$ : elle y va aussi.`];
export const labo = course;
