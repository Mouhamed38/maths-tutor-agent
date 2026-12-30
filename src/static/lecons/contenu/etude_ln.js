import { r, E, choix, tri, paires, pas, partie, cours, formule } from "../dsl.js";
import { fr } from "../base.js";
import { V, G, O, DOUX, plus, tangente } from "./outils.js";
const miroir = ["repere", { x: [-3, 5], y: [-3, 5], h: 330, init: { a: 0 }, curseurs: { a: { nom: "Point de la courbe exponentielle", min: -2, max: 1.5, pas: .5 } }, courbes: [{ f: Math.exp }, { f: (x) => x > 0 ? Math.log(x) : NaN, c: G }, { f: (x) => x, c: DOUX }], plus: (d, s) => { const y = Math.exp(s.a); d.seg(s.a, y, y, s.a, O, { "stroke-dasharray": "4 4" }); d.pt(s.a, y, "", V); d.pt(y, s.a, "", G); }, lecture: (s) => { const y = s.a === 0 ? "1" : fr(Math.exp(s.a)); return `$(${fr(s.a)}\\,;${y})$ et $(${y}\\,;${fr(s.a)})$`; } }];
const pente = ["repere", { x: [-1, 7], y: [-3, 3], h: 270, courbes: [{ f: (x) => x > 0 ? Math.log(x) : NaN, c: G }], points: [{ nom: "A", x: 2, sur: Math.log, axe: "x", dom: [.5, 6], pas: .5, etiq: "" }], plus: (d, s) => tangente(d, s.A.x, Math.log(s.A.x), 1 / s.A.x), lecture: (s) => r`Pente en $${fr(s.A.x)}$ : $${[.5, 1, 2, 2.5, 4, 5].includes(s.A.x) ? fr(1 / s.A.x) : r`\approx ${fr(1 / s.A.x)}`}$` }];

export const intro = {
  pourquoi: r`Tu sais calculer avec $\ln$. Maintenant, on regarde sa **courbe** : comment elle monte, à quelle vitesse, et ce qu'elle fait près de 0. C'est une fonction vedette du bac.`,
  savoir: [r`connaître la courbe et les limites de $\ln$ ;`, r`dériver $\ln x$ et $\ln u$ ;`, "faire une étude complète."],
  avant: [r`$\mathrm e^x = k \iff x = \ln k$, et $\ln x$ existe seulement pour $x > 0$.`, "Dérivée d'une composée : on multiplie par $u'$."],
};
export const etapes = [
  ...partie("1. La courbe", [
    { titre: "Le miroir de l'exponentielle", ...E(r`En violet $\mathrm e^x$, en vert $\ln x$. La droite grise $y = x$ sert de miroir. Déplace le point.`, miroir, choix("Pourquoi les deux courbes sont-elles des reflets ?", [r`$\ln$ fait le chemin inverse de $\mathrm e^x$`, "Les deux fonctions sont opposées", "C'est un hasard"], 0, r`Si $\mathrm e^a = b$, alors $\ln b = a$. Le point $(a\,;b)$ de l'une devient $(b\,;a)$ sur l'autre.`)) },
    { titre: "Lire la courbe verte", ...E("", miroir, tri("Vrai ou faux ?", ["Vrai", "Faux"], [[r`$\ln x$ monte toujours`, 0], [r`$\ln x$ est défini en 0`, 1], [r`$\ln x$ est négatif entre 0 et 1`, 0], [r`$\ln 1 = 0$`, 0]], "Elle coupe l'axe horizontal en 1 : négative avant, positive après.")) },
    cours("Aux deux bords", "Tout près de 0, la courbe plonge :\n\n" + r`$$\lim_{x \to 0} \ln x = -\infty$$` + "\n\nL'axe vertical est une asymptote.\n\nTrès loin à droite, elle monte sans s'arrêter :\n\n" + r`$$\lim_{x \to +\infty} \ln x = +\infty$$` + "\n\n" + r`Mais avec une lenteur extrême : $\ln(1\,000\,000) \approx 13,8$ seulement.`),
  ]),
  ...partie("2. Sa dérivée", [
    { titre: "La pente", ...E("Déplace A. Compare son abscisse $x$ avec la pente affichée.", pente, choix(r`Quelle est la dérivée de $\ln x$ ?`, [r`$\dfrac{1}{x}$`, "$x$", r`$\ln x$`], 0, r`En 2, la pente vaut $0,5$. En 4, elle vaut $0,25$. Elle est toujours positive, donc $\ln$ monte, mais elle diminue : la courbe s'aplatit. $\ln$ est **concave**.`)) },
    cours("Quand il y a une fonction dedans", "Comme pour toute composée, on multiplie par la dérivée de l'intérieur :\n\n" + r`$$(\ln u)' = u' \times \dfrac{1}{u} = \dfrac{u'}{u}$$` + "\n\n" + r`Exemple : $\ln(x^2 + 1)$. L'intérieur est $u = x^2 + 1$, donc $u' = 2x$, et la dérivée est $\dfrac{2x}{x^2 + 1}$.`),
    { titre: "À toi", ...E("", null, paires("Associe chaque fonction à sa dérivée.", [[r`$\ln(5x + 2)$`, r`$\dfrac{5}{5x + 2}$`], [r`$\ln(3x)$`, r`$\dfrac{1}{x}$`], [r`$\ln(x^2 + 4)$`, r`$\dfrac{2x}{x^2 + 4}$`], [r`$x + \ln x$`, r`$1 + \dfrac{1}{x}$`]], r`Pour $\ln(3x)$ : $\dfrac{3}{3x} = \dfrac{1}{x}$.`)) },
  ]),
  ...partie("3. La plus lente de toutes", [
    cours("Croissances comparées", r`L'exponentielle bat toutes les puissances de $x$. Le logarithme, lui, **perd** contre toutes.` + "\n\n" + r`$$\lim_{x \to +\infty} \dfrac{\ln x}{x} = 0 \qquad \lim_{x \to 0} x \ln x = 0$$` + "\n\n" + r`Pour $x = 1\,000\,000$ : $\dfrac{13,8}{1\,000\,000}$, c'est presque 0.`),
    { titre: "À toi", ...E("", null, tri("Quelle limite ?", ["$0$", r`$+\infty$`], [[r`$\dfrac{\ln x}{x}$ en $+\infty$`, 0], [r`$\dfrac{x}{\ln x}$ en $+\infty$`, 1], [r`$\dfrac{\ln x}{x^2}$ en $+\infty$`, 0], [r`$x - \ln x$ en $+\infty$`, 1]], r`$x - \ln x = x\left(1 - \dfrac{\ln x}{x}\right)$ : très grand fois 1.`)) },
  ]),
  ...partie("4. Étudier une fonction", [
    { titre: "Une étude complète", ...E("", ["repere", { x: [-1, 8], y: [-3, 3], h: 250, courbes: [{ f: (x) => x > 0 ? x * Math.log(x) : NaN }] }], pas(r`Étudie $f(x) = x \ln x$, pour $x > 0$.`, [[r`$f$ est un produit : $u = x$, $v = \ln x$`, [[r`$f'(x) = \ln x + 1$`, true], [r`$f'(x) = \dfrac{1}{x}$`, false, r`$u'v + uv' = 1 \times \ln x + x \times \dfrac{1}{x}$.`]], "$f'(x)$ ?"], [r`$\ln x + 1 > 0$, donc $\ln x > -1$`, [[r`$x > \mathrm e^{-1}$`, true], ["$x > -1$", false, r`Pour enlever $\ln$, on prend l'exponentielle des deux côtés.`]], "Résous."], [r`$f$ descend jusqu'à $\mathrm e^{-1}$, puis monte`, [[r`$f(\mathrm e^{-1}) = \mathrm e^{-1} \times (-1) = -\mathrm e^{-1}$`, true], [r`$f(\mathrm e^{-1}) = \mathrm e^{-1}$`, false, r`$\ln(\mathrm e^{-1}) = -1$.`]], "Que vaut le minimum ?"]], r`Minimum : $-\dfrac{1}{\mathrm e} \approx -0,37$, en $x = \dfrac{1}{\mathrm e}$`, "")) },
    { titre: "Avec $\\ln u$", ...E(r`$f(x) = \ln(x^2 + 1)$, donc $f'(x) = \dfrac{2x}{x^2 + 1}$. Le bas est toujours positif : seul le haut décide du signe.`, null, choix("Quelles sont ses variations ?", ["Descend puis monte, avec un minimum en 0", "Monte toujours", "Monte puis descend"], 0, r`$2x$ est négatif avant 0, positif après. Et $f(0) = \ln 1 = 0$.`)) },
    { titre: "Sous la tangente", ...E(r`$\ln$ est concave, donc sa courbe est **sous** toutes ses tangentes. Place A en 1 pour voir.`, pente, choix("La tangente en 1 est $y = x - 1$. Que peut-on écrire ?", [r`$\ln x \leqslant x - 1$ pour tout $x > 0$`, r`$\ln x \geqslant x - 1$ pour tout $x > 0$`], 0, "Une inégalité très utile, à savoir retrouver.")) },
  ]),
];
export const defi = [E(r`**Défi.** $f(x) = \dfrac{\ln x}{x}$ atteint son maximum en un seul point.`, null, choix("Lequel ?", [r`$\mathrm e$`, "$1$", r`$\mathrm e^2$`, r`$\dfrac{1}{\mathrm e}$`], 0, r`$f'(x) = \dfrac{1 - \ln x}{x^2}$ s'annule pour $\ln x = 1$, donc $x = \mathrm e$. Le maximum vaut $\dfrac{1}{\mathrm e}$.`))];
export const fiche = {
  idee: r`$\ln$ est le reflet de l'exponentielle : elle monte toujours, mais très lentement.`,
  cours: [["Définition et signe", r`Définie pour $x > 0$. Négative entre 0 et 1, nulle en 1, positive après.`], ["Limites", r`$\lim\limits_{x \to 0} \ln x = -\infty$ et $\lim\limits_{x \to +\infty} \ln x = +\infty$`], ["Dérivées", r`$(\ln x)' = \dfrac{1}{x}$ et $(\ln u)' = \dfrac{u'}{u}$`], ["Croissances comparées", r`$\lim\limits_{x \to +\infty} \dfrac{\ln x}{x} = 0$ et $\lim\limits_{x \to 0} x \ln x = 0$`], ["Convexité", r`$\ln$ est concave : $\ln x \leqslant x - 1$.`]],
  methodes: [[r`Étudier une fonction avec $\ln$`, [r`Ensemble de définition : l'intérieur du $\ln$ est positif.`, "Limites aux bords.", "Dérivée, puis son signe.", "Tableau de variations."], r`$x \ln x$ : $f'(x) = \ln x + 1$, positif quand $x > \mathrm e^{-1}$.`]],
  pieges: [[r`$(\ln u)' = \dfrac{1}{u}$`, r`Il manque $u'$ : $\dfrac{u'}{u}$.`], [r`Résoudre $\ln x > -1$ par $x > -1$.`, r`$x > \mathrm e^{-1}$`], [r`$\ln$ positif partout.`, r`$\ln 0,5 \approx -0,69$`]],
  test: [[r`Dérivée de $\ln(x^2 + 3)$ ?`, r`$\dfrac{2x}{x^2 + 3}$`], [r`Limite de $\dfrac{\ln x}{x}$ en $+\infty$ ?`, "0"], [r`Signe de $\ln 0,3$ ?`, "Négatif, car $0,3 < 1$."]],
};
export const cartes = [
  formule(r`Dérivée de $\ln x$`, r`$\dfrac{1}{x}$`),
  formule(r`Dérivée de $\ln u$`, r`$\dfrac{u'}{u}$`),
  formule(r`Limites de $\ln x$ en $0$ et en $+\infty$`, r`$-\infty$ en $0$` + "\n" + r`$+\infty$ en $+\infty$`),
  formule(r`$\lim\limits_{x \to +\infty} \dfrac{\ln x}{x}$`, "$0$"),
  formule(r`$\lim\limits_{x \to 0} x \ln x$`, "$0$"),
  formule(r`Signe de $\ln x$`, "Négatif entre 0 et 1\nNul en 1\nPositif après 1"),
];
export const retenir = [r`$(\ln x)' = \dfrac{1}{x}$ et $(\ln u)' = \dfrac{u'}{u}$`, r`$\lim\limits_{x \to 0} \ln x = -\infty$ et $\lim\limits_{x \to +\infty} \ln x = +\infty$`, r`$\lim\limits_{x \to +\infty} \dfrac{\ln x}{x} = 0$ et $\lim\limits_{x \to 0} x\ln x = 0$ : $\ln$ perd contre les puissances.`];
export const labo = pente;
