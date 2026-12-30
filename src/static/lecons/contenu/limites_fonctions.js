import { r, E, choix, nombre, but, tri, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { G, R, plus } from "./outils.js";
import { cube } from "./espace.js";
const g = (x) => 2 + 1 / (x - 1), d5 = { "stroke-dasharray": "5 4", "stroke-width": 2 };
const hyper = ["repere", { x: [-5, 7], y: [-4, 8], h: 330, courbes: [{ f: g, dom: [-5, .99] }, { f: g, dom: [1.01, 7] }], points: [{ nom: "M", x: 4, sur: g, axe: "x", dom: [-5, 7], pas: .5, etiq: "" }], avant: (d) => { d.seg(1, -4, 1, 8, R, d5); d.seg(-5, 2, 7, 2, G, d5); }, lecture: (s) => s.M.x === 1 ? "$f(1)$ n'existe pas" : `$f(${fr(s.M.x)}) ${[1, 2, 4, 5].includes(Math.abs(s.M.x - 1) * 1) || Math.abs(s.M.x - 1) === .5 || Math.abs(s.M.x - 1) === 2.5 ? "=" : "\\approx"} ${fr(g(s.M.x))}$` }];
const asymp = ["repere", { x: [-6, 6], y: [-5, 7], h: 320, init: { a: 0, b: 0 }, curseurs: { a: { nom: "Verticale $x =$", min: -5, max: 5 }, b: { nom: "Horizontale $y =$", min: -4, max: 6 } }, courbes: [{ f: (x) => 3 - 2 / (x + 2), dom: [-6, -2.01] }, { f: (x) => 3 - 2 / (x + 2), dom: [-1.99, 6] }], plus: (d, s) => { d.seg(s.a, -5, s.a, 7, R, d5); d.seg(-6, s.b, 6, s.b, G, d5); } }];

export const intro = {
  pourquoi: "Que devient une courbe très loin, à droite ou à gauche ? Et près d'un endroit interdit, là où on diviserait par zéro ? Les limites décrivent les bords d'une courbe.",
  savoir: ["lire une limite sur une courbe et reconnaître une asymptote ;", "connaître les limites de base ;", "calculer la limite d'un quotient."],
  avant: ["La limite d'une suite : ce qui se passe quand $n$ devient très grand.", r`Diviser par un très grand nombre donne presque 0. $\mathrm e^x$ grandit très vite.`],
};
export const etapes = [
  ...partie("1. Très loin", [
    { titre: "À droite et à gauche", ...E(r`$f(x) = 2 + \dfrac{1}{x - 1}$. Éloigne M le plus possible à droite, puis à gauche, et lis $f(x)$.`, hyper, choix("De quel nombre $f(x)$ se rapproche-t-il ?", ["De $2$, des deux côtés", "De $1$", r`De $+\infty$`, "De $0$"], 0, r`$\dfrac{1}{x - 1}$ devient minuscule : il ne reste presque que 2.`)) },
    cours("Asymptote horizontale", "On écrit\n\n" + r`$$\lim_{x \to +\infty} f(x) = 2$$` + "\n\n" + r`On lit « la limite de $f$ quand $x$ tend vers plus l'infini est 2 ». Vers la gauche, on écrit $x \to -\infty$.` + "\n\nLa courbe se colle à la droite horizontale $y = 2$, en vert. Une droite dont la courbe s'approche ainsi s'appelle une **asymptote**."),
  ]),
  ...partie("2. Près d'une valeur interdite", [
    { titre: "Que se passe-t-il en 1 ?", ...E("En $x = 1$, il faudrait diviser par 0 : impossible. Approche M de la droite rouge, par la droite, puis par la gauche.", hyper, choix("Que fait la courbe ?", ["À droite de 1, elle s'envole. À gauche, elle plonge", "Elle s'envole des deux côtés", "Elle passe par 0"], 0, r`À droite, $x - 1$ est un tout petit nombre positif, comme 0,01, et $\dfrac{1}{0,01} = 100$. À gauche, il est négatif : $-100$.`)) },
    cours("Asymptote verticale", "Il y a deux limites, une de chaque côté :\n\n" + r`$$\lim_{\substack{x \to 1 \\ x > 1}} f(x) = +\infty \qquad \lim_{\substack{x \to 1 \\ x < 1}} f(x) = -\infty$$` + "\n\nLa droite $x = 1$, en rouge, est une **asymptote verticale**.\n\nPour s'y retrouver : si $x$ part à l'infini, la droite est horizontale. Si c'est $f(x)$ qui part à l'infini, elle est verticale."),
    { titre: "Placer les asymptotes", ...E("Déplace les deux droites pour les poser sur les asymptotes de la courbe.", asymp, but("Place la verticale et l'horizontale.", (s) => s.a === -2 && s.b === 3, { a: -2, b: 3 }, r`$f(x) = 3 - \dfrac{2}{x + 2}$. On ne peut pas diviser par 0 : $x = -2$ est interdit. Très loin, la fraction disparaît : il reste 3.`)) },
    { titre: "Du calcul au dessin", ...E("", null, paires("Associe chaque limite à son asymptote.", [[r`$\lim\limits_{x \to +\infty} f(x) = 3$`, "$y = 3$"], [r`$\lim\limits_{x \to 3} f(x) = +\infty$`, "$x = 3$"], [r`$\lim\limits_{x \to -\infty} f(x) = -3$`, "$y = -3$"], [r`$\lim\limits_{x \to -3} f(x) = -\infty$`, "$x = -3$"]], "")) },
  ]),
  ...partie("3. Les limites à connaître", [
    { titre: "Vers la droite", ...E("Imagine $x = 1\\,000\\,000$.", null, tri(r`Limite en $+\infty$ ?`, ["$0$", r`$+\infty$`, r`$-\infty$`], [[r`$\dfrac{1}{x^2}$`, 0], [r`$\sqrt x$`, 1], [r`$\mathrm e^x$`, 1], [r`$\mathrm e^{-x}$`, 0], ["$-x^3$", 2], ["$x^2$", 1]], r`$\mathrm e^{-x}$, c'est $\dfrac{1}{\mathrm e^x}$ : 1 divisé par un nombre énorme.`)) },
    { titre: "Vers la gauche", ...E("Cette fois, $x$ est un très grand nombre **négatif**, comme $-1\\,000$. Attention aux signes.", null, tri(r`Limite en $-\infty$ ?`, ["$0$", r`$+\infty$`, r`$-\infty$`], [["$x^2$", 1], ["$x^3$", 2], [r`$\mathrm e^x$`, 0], [r`$\dfrac{1}{x}$`, 0], [r`$\mathrm e^{-x}$`, 1]], "Un nombre négatif au carré est positif. Au cube, il reste négatif.")) },
  ]),
  ...partie("4. Calculer une limite", [
    exemple("Le terme le plus fort", r`Limite de $f(x) = \dfrac{4x^2 - 3x}{2x^2 + 1}$ en $+\infty$. C'est « $\dfrac{\infty}{\infty}$ » : on ne peut pas conclure tout de suite.`, [["Le plus fort est $x^2$, en haut et en bas", "Quand $x$ est très grand, $x$ et 1 sont négligeables devant $x^2$."], [r`$\dfrac{x^2\left(4 - \frac{3}{x}\right)}{x^2\left(2 + \frac{1}{x^2}\right)}$`, "On le met en facteur."], [r`$\dfrac{4 - \frac{3}{x}}{2 + \frac{1}{x^2}}$`, "On simplifie par $x^2$."], [r`$\dfrac{4 - 0}{2 + 0} = 2$`, "Les petites fractions tendent vers 0. L'asymptote est $y = 2$."]]),
    { titre: "À toi", ...E("", null, nombre(r`Limite de $\dfrac{6x + 1}{2x - 5}$ en $+\infty$ ?`, 3, r`$\dfrac{6 + \frac{1}{x}}{2 - \frac{5}{x}}$ tend vers $\dfrac{6}{2} = 3$.`, { i: "Mets $x$ en facteur en haut et en bas." })) },
    { titre: "Diviser par presque zéro", ...E("Près d'une valeur interdite, la question est toujours : le bas est-il un petit nombre **positif** ou **négatif** ?", null, pas(r`Limite de $\dfrac{x - 5}{x - 3}$ quand $x$ s'approche de 3, avec $x > 3$.`, [["En haut : $x - 5$", [["S'approche de $-2$", true], ["S'approche de $0$", false, "$3 - 5 = -2$."]], "Sa limite ?"], ["En bas : $x - 3$, avec $x > 3$", [["Tend vers $0$, en étant positif", true], ["Tend vers $0$, en étant négatif", false, "Par exemple $x = 3,01$ : $x - 3 = 0,01$."]], "Sa limite ?"], ["$-2$ divisé par un tout petit positif", [[r`$-\infty$`, true], [r`$+\infty$`, false, "Moins par plus : négatif."]], "Conclus."]], r`$-\infty$`, "")) },
    { titre: "Une fonction dans une autre", ...E(r`Pour $\mathrm e^{\frac{1}{x}}$, on commence par l'intérieur : $\dfrac{1}{x}$. Puis on regarde ce que fait l'exponentielle.`, null, choix(r`Limite de $\mathrm e^{\frac{1}{x}}$ en $+\infty$ ?`, ["$1$", "$0$", r`$+\infty$`], 0, r`$\dfrac{1}{x}$ tend vers 0, et $\mathrm e^0 = 1$.`)) },
  ]),
];
export const defi = [E("**Défi.** Une forme indéterminée avec une racine.", null, nombre(r`Limite de $\sqrt{x^2 + 6x} - x$ en $+\infty$ ?`, 3, r`On obtient $\dfrac{6x}{\sqrt{x^2 + 6x} + x} = \dfrac{6}{\sqrt{1 + \frac{6}{x}} + 1}$, qui tend vers $\dfrac{6}{2} = 3$.`, { i: r`Multiplie et divise par $\sqrt{x^2 + 6x} + x$.` }))];
export const fiche = {
  idee: "Une limite dit ce que fait la courbe à ses bords : très loin, ou près d'une valeur interdite.",
  cours: [["Asymptote horizontale", r`$\lim\limits_{x \to \pm\infty} f(x) = \ell$ : droite $y = \ell$.`], ["Asymptote verticale", r`$\lim\limits_{x \to a} f(x) = \pm\infty$ : droite $x = a$.`], [r`En $+\infty$`, r`$x$, $x^2$, $x^3$, $\sqrt x$, $\mathrm e^x$ tendent vers $+\infty$. $\dfrac{1}{x}$, $\dfrac{1}{x^2}$, $\mathrm e^{-x}$ tendent vers 0.`], [r`En $-\infty$`, r`$x^2$ tend vers $+\infty$, $x^3$ vers $-\infty$, $\mathrm e^x$ vers 0.`], ["Formes indéterminées", r`$\infty - \infty$, $\dfrac{\infty}{\infty}$, $0 \times \infty$, $\dfrac{0}{0}$`]],
  methodes: [["Limite d'un quotient à l'infini", ["Mets la plus grande puissance de $x$ en facteur, en haut et en bas.", "Simplifie.", "Remplace les petites fractions par 0."], r`$\dfrac{4x^2 - 3x}{2x^2 + 1}$ tend vers $\dfrac{4}{2} = 2$.`], ["Limite près d'une valeur interdite", ["Cherche la limite du haut.", "Cherche le **signe** du bas, du côté demandé.", "Applique la règle des signes : c'est $+\\infty$ ou $-\\infty$."], r`$\dfrac{x - 5}{x - 3}$ quand $x \to 3$, $x > 3$ : $-\infty$.`]],
  pieges: [["Confondre $x = a$ et $y = a$.", r`$x$ part à l'infini : horizontale $y = \dots$`], ["Oublier le signe quand on divise par presque 0.", "Teste avec 3,01 ou 2,99."], [r`$\mathrm e^x$ tend vers $-\infty$ à gauche.`, "Une exponentielle est toujours positive : elle tend vers 0."]],
  test: [[r`Limite de $5 + \dfrac{1}{x}$ en $+\infty$ ?`, "5 : asymptote $y = 5$."], [r`Limite de $\dfrac{1}{x - 2}$ quand $x \to 2$, $x < 2$ ?`, r`$-\infty$`], [r`Limite de $\dfrac{x^2}{3x^2 + 1}$ en $+\infty$ ?`, r`$\dfrac{1}{3}$`]],
};
export const cartes = [
  formule(r`$\lim\limits_{x \to +\infty} f(x) = \ell$ : quelle asymptote ?`, r`Horizontale, $y = \ell$`),
  formule(r`$\lim\limits_{x \to a} f(x) = \pm\infty$ : quelle asymptote ?`, "Verticale, $x = a$"),
  formule(r`Limites de $\mathrm e^x$ en $-\infty$ et en $+\infty$`, r`$0$ en $-\infty$` + "\n" + r`$+\infty$ en $+\infty$`),
  methode(r`Limite d'un quotient de polynômes à l'infini`, ["Je mets la plus grande puissance de $x$ en facteur en haut et en bas", "Je simplifie", "Les petites fractions tendent vers 0"]),
  methode("Limite près d'une valeur interdite", ["Je cherche la limite du haut", "Je cherche le signe du bas du bon côté", "Je conclus avec la règle des signes"]),
];
export const retenir = [r`$\lim\limits_{x \to \pm\infty} f(x) = \ell$ : asymptote horizontale $y = \ell$`, r`$\lim\limits_{x \to a} f(x) = \pm\infty$ : asymptote verticale $x = a$`, "Quotient à l'infini : on met le plus fort en facteur."];
export const labo = asymp;
