import { r, E, choix, but, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { V, G } from "./outils.js";
const f = (x) => 3 * x * x / 4, F = (m) => 16 - 4 * m;
const niveau = ["repere", { x: [-.5, 4.8], y: [-1, 13], h: 320, init: { m: 10 }, curseurs: { m: { nom: "Niveau", max: 12 } }, avant: (d, s) => { sous(d, f, 0, 4, V); d.poly([[0, 0], [4, 0], [4, s.m], [0, s.m]], G, { opacity: .2, stroke: G, "stroke-width": 2 }); }, courbes: [{ f, dom: [0, 4] }], lecture: (s) => `Rectangle : $${4 * s.m}$, aire sous la courbe : $16$` }];

import { sous } from "./integrales.js";
export const intro = {
  pourquoi: "Quelle a été la température moyenne de la journée, alors qu'elle changeait sans arrêt ? L'intégrale répond. Et pour les intégrales qui résistent, une astuce échange un calcul difficile contre un calcul facile.",
  savoir: ["calculer une valeur moyenne ;", "faire une intégration par parties ;", "choisir quelle fonction dériver."],
  avant: [r`$\displaystyle\int_a^b f(x)\,\mathrm dx = F(b) - F(a)$, où $F$ est une primitive de $f$.`, "Dérivée d'un produit : $(uv)' = u'v + uv'$."],
};
export const etapes = [
  ...partie("1. La valeur moyenne", [
    { titre: "Aplanir", ...E("Imagine que la zone violette soit du sable. On l'aplatit : quelle hauteur a-t-elle partout ? Règle le rectangle vert pour qu'il ait la **même aire**.", niveau, but("Règle le niveau.", (s) => s.m === 4, { m: 4 }, r`$4 \times 4 = 16$, la même aire. Ce niveau est la **valeur moyenne** de la fonction.`)) },
    cours("La formule", r`Aire du rectangle : largeur × hauteur moyenne. Donc la hauteur moyenne, c'est l'aire divisée par la largeur :` + "\n\n" + r`$$m = \dfrac{1}{b - a}\int_a^b f(x)\,\mathrm dx$$` + "\n\n" + r`$b - a$ est la largeur de l'intervalle. C'est la même idée que pour des notes : on additionne tout, puis on divise.`),
    exemple("Un calcul", r`Valeur moyenne de $f(x) = 2x$ sur $[1\,;5]$.`, [[r`$\displaystyle\int_1^5 2x\,\mathrm dx = \Big[x^2\Big]_1^5$`, "Une primitive de $2x$ est $x^2$."], ["$25 - 1 = 24$", "Haut moins bas : c'est l'aire."], [r`$\dfrac{24}{5 - 1} = 6$`, "On divise par la largeur, 4."]]),
    { titre: "La température", ...E("$T(t)$ est la température à l'heure $t$, sur une journée.", null, choix("Comment calculer la température moyenne ?", [r`$\dfrac{1}{24}\displaystyle\int_0^{24} T(t)\,\mathrm dt$`, r`$\displaystyle\int_0^{24} T(t)\,\mathrm dt$`, r`$\dfrac{T(0) + T(24)}{2}$`], 0, "On divise par la durée, 24 heures.", { 1: "Il faut encore diviser par la durée.", 2: "Tu ne tiens compte que de minuit." })) },
  ]),
  ...partie("2. L'intégration par parties", [
    { titre: "Un produit qui résiste", ...E(r`On veut $\displaystyle\int_0^1 x\,\mathrm e^x\,\mathrm dx$. On ne connaît pas de primitive de $x\,\mathrm e^x$.`, null, choix(r`Peut-on calculer $\displaystyle\int x$ et $\displaystyle\int \mathrm e^x$ séparément, puis multiplier ?`, ["Non", "Oui"], 0, r`La dérivée d'un produit n'est pas le produit des dérivées. Pour les intégrales, c'est pareil. Par exemple $\displaystyle\int_0^1 x \times x\,\mathrm dx = \dfrac{1}{3}$, mais $\dfrac{1}{2} \times \dfrac{1}{2} = \dfrac{1}{4}$.`)) },
    exemple("D'où vient la formule ?", "On part de la dérivée d'un produit, que tu connais.", [["$(uv)' = u'v + uv'$", "Dérivée d'un produit."], ["$u'v = (uv)' - uv'$", "On isole $u'v$."], [r`$\displaystyle\int_a^b u'v = \Big[uv\Big]_a^b - \int_a^b uv'$`, "On intègre des deux côtés. Une primitive de $(uv)'$, c'est $uv$."]]),
    cours("À quoi ça sert ?", r`$$\int_a^b u'v = \Big[uv\Big]_a^b - \int_a^b uv'$$` + "\n\nOn échange une intégrale contre une autre. L'intérêt : la nouvelle doit être **plus facile**.\n\nDans le produit, il y a deux rôles :\n\n$v$ : la fonction qu'on **dérive**.\n\n$u'$ : la fonction dont on cherche une **primitive**, $u$."),
    exemple("Le premier calcul, en entier", r`$\displaystyle\int_0^1 x\,\mathrm e^x\,\mathrm dx$`, [[r`On choisit $v = x$ et $u' = \mathrm e^x$`, "En dérivant $x$, on obtient 1 : il disparaît."], [r`$v' = 1$ et $u = \mathrm e^x$`, r`On dérive $v$, on prend une primitive de $u'$.`], [r`$\Big[x\,\mathrm e^x\Big]_0^1 - \displaystyle\int_0^1 \mathrm e^x \times 1\,\mathrm dx$`, "On remplace dans la formule."], [r`$\mathrm e - \Big[\mathrm e^x\Big]_0^1 = \mathrm e - (\mathrm e - 1)$`, r`$1 \times \mathrm e^1 - 0 = \mathrm e$. Et l'autre intégrale est facile.`], ["$1$", "Attention au moins devant la parenthèse."]]),
  ]),
  ...partie("3. Bien choisir", [
    { titre: "Qui dériver ?", ...E(r`On dérive ce qui devient **plus simple** : $x$ devient 1, et $\ln x$ devient $\dfrac{1}{x}$. S'il y a un $\ln x$, c'est toujours lui.`, null, tri(r`Dans ces produits, quelle fonction prendre pour $v$ ?`, ["$x$", r`$\ln x$`], [[r`$x\,\mathrm e^x$`, 0], [r`$x \ln x$`, 1], [r`$x \cos x$`, 0], [r`$x^2 \ln x$`, 1]], r`On ne connaît pas de primitive simple de $\ln x$, donc on le dérive.`)) },
    { titre: "L'astuce du 1", ...E(r`Pour $\ln x$ tout seul, on fabrique un produit : $\ln x = 1 \times \ln x$.`, null, pas(r`Calcule $\displaystyle\int_1^{\mathrm e} \ln x\,\mathrm dx$.`, [["$u' = 1$ et $v = \\ln x$", [[r`$u = x$ et $v' = \dfrac{1}{x}$`, true], [r`$u = 0$ et $v' = \dfrac{1}{x}$`, false, "Une **primitive** de 1 est $x$."]], "Trouve $u$ et $v'$."], [r`$\Big[x\ln x\Big]_1^{\mathrm e} - \displaystyle\int_1^{\mathrm e} x \times \dfrac{1}{x}\,\mathrm dx$`, [[r`$\mathrm e - \displaystyle\int_1^{\mathrm e} 1\,\mathrm dx$`, true], [r`$\mathrm e - \displaystyle\int_1^{\mathrm e} x\,\mathrm dx$`, false, r`$x \times \dfrac{1}{x} = 1$.`]], "Simplifie."], [r`$\mathrm e - (\mathrm e - 1)$`, [["$1$", true], ["$-1$", false, "Le moins s'applique à toute la parenthèse."]], "Termine."]], "$1$", "")) },
  ]),
  ...partie("4. Une suite d'intégrales", [
    { titre: "Un classique du bac", ...E(r`$I_n = \displaystyle\int_0^1 x^n\,\mathrm dx$. Une intégrale pour chaque $n$ : c'est une suite. Change $n$ et regarde l'aire.`, ["repere", { x: [-.1, 1.2], y: [-.1, 1.2], grad: .5, h: 280, init: { n: 1 }, curseurs: { n: { nom: "$n$", min: 1, max: 20 } }, avant: (d, s) => sous(d, (x) => x ** s.n, 0, 1), courbes: [{ f: (x, s) => x < 0 ? NaN : x ** s.n, dom: [0, 1] }], lecture: (s) => r`$I_{${s.n}} = \dfrac{1}{${s.n + 1}}$` }], choix("Que fait cette suite ?", ["Elle décroît vers 0", "Elle croît vers 1", "Elle est constante"], 0, r`Entre 0 et 1, multiplier par $x$ rend plus petit : $x^{n+1} \leqslant x^n$. L'aire diminue à chaque fois.`)) },
  ]),
];
export const defi = [E("**Défi.** Une intégration par parties.", null, choix(r`$\displaystyle\int_0^{\pi} x \sin x\,\mathrm dx = {?}$`, [r`$\pi$`, "$0$", "$2$", r`$-\pi$`], 0, r`$v = x$ et $u' = \sin x$, donc $u = -\cos x$. $\Big[-x\cos x\Big]_0^{\pi} + \displaystyle\int_0^{\pi} \cos x\,\mathrm dx = \pi + 0 = \pi$.`))];
export const fiche = {
  idee: "La valeur moyenne aplatit une courbe. L'intégration par parties échange une intégrale difficile contre une plus simple.",
  cours: [["Valeur moyenne sur $[a\\,;b]$", r`$$\dfrac{1}{b-a}\int_a^b f(x)\,\mathrm dx$$`], ["Intégration par parties", r`$$\int_a^b u'v = \Big[uv\Big]_a^b - \int_a^b uv'$$`], ["Qui dériver ?", r`$\ln x$ d'abord. Sinon $x$ ou $x^2$. On intègre $\mathrm e^x$, $\cos x$, $\sin x$.`]],
  methodes: [["Faire une intégration par parties", ["Choisis $v$ (à dériver) et $u'$ (à intégrer).", "Écris $v'$ et $u$ dans un petit tableau.", "Applique la formule.", "Calcule la nouvelle intégrale."], r`$\displaystyle\int_0^1 x\,\mathrm e^x\,\mathrm dx = \Big[x\,\mathrm e^x\Big]_0^1 - \int_0^1 \mathrm e^x\,\mathrm dx = 1$`], ["Étudier une suite d'intégrales", ["Signe : la fonction est-elle positive ?", r`Variations : compare $f_{n+1}$ et $f_n$ sur l'intervalle.`, "Conclus avec la convergence monotone."], r`$x^{n+1} \leqslant x^n$ sur $[0\,;1]$`]],
  pieges: [[r`$\displaystyle\int uv = \int u \times \int v$`, "Faux."], ["Oublier le signe moins.", "Mets des parenthèses autour de la seconde intégrale."], ["Oublier de diviser par $b - a$.", "Une moyenne se divise toujours."]],
  test: [["Valeur moyenne de $x$ sur $[0\\,;4]$ ?", r`$\dfrac{1}{4} \times 8 = 2$`], [r`Dans $\displaystyle\int x\cos x$, que dérive-t-on ?`, "$x$"], [r`Dans $\displaystyle\int x \ln x$, que dérive-t-on ?`, r`$\ln x$`]],
};
export const cartes = [
  formule("Valeur moyenne de $f$ sur $[a\\,;b]$", r`$\dfrac{1}{b - a}\displaystyle\int_a^b f(x)\,\mathrm dx$`),
  formule("Intégration par parties", r`$\displaystyle\int_a^b u'v = \Big[uv\Big]_a^b - \int_a^b uv'$`),
  formule("Intégration par parties : que dérive-t-on ?", r`$\ln x$ s'il y en a un, sinon $x$`),
  methode("Faire une intégration par parties", ["Je choisis $v$ à dériver et $u'$ à intégrer", "J'écris $v'$ et $u$", "J'applique la formule, avec des parenthèses après le moins"]),
  formule(r`Astuce pour $\displaystyle\int \ln x\,\mathrm dx$`, r`$\ln x = 1 \times \ln x$, avec $u' = 1$ et $v = \ln x$`),
];
export const retenir = [r`Valeur moyenne : $\dfrac{1}{b-a}\displaystyle\int_a^b f(x)\,\mathrm dx$`, r`Intégration par parties : $\displaystyle\int_a^b u'v = [uv]_a^b - \int_a^b uv'$`, r`On dérive $\ln x$ ou $x$, on intègre le reste.`];
export const labo = niveau;
