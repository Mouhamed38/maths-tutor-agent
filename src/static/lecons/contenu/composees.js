import { r, E, choix, nombre, but, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { B, G, O, TRAIT, FOND, plus, tangente } from "./outils.js";
const machine = ["libre", { w: 350, h: 130, init: { x: 2 }, curseurs: { x: { nom: "$x$", min: -3, max: 3 } }, dessine: (sc, s, x) => {
  const u = s.x * 2 + 1, v = u * u; [["×2 + 1", 70, B], ["au carré", 210, G]].forEach(([t, X, c]) => { sc.rect(X, 40, 80, 50, FOND, { rx: 10, stroke: c, "stroke-width": 2 }); sc.txt(X + 40, 70, t, c, { "font-weight": 700 }); });
  [[26, s.x, 42, 68], [180, u, 152, 208], [322, v, 292, 304]].forEach(([X, t, a, b], i) => { sc.txt(X, i === 1 ? 32 : 70, fr(t), O, { "font-weight": 700, "font-size": 17 }); sc.seg(a, 65, b, 65, TRAIT, { "stroke-width": 2 }); });
  x.lire(r`$(2 \times ${s.x < 0 ? `(${s.x})` : s.x} + 1)^2 = ${v}$`);
} }];
const pente = ["repere", { x: [-3, 3], y: [-1, 7], h: 300, courbes: [{ f: (x) => Math.exp(-x * x / 2) * 5 }], points: [{ nom: "A", x: 1, sur: (x) => Math.exp(-x * x / 2) * 5, axe: "x", etiq: "", pas: .5 }], plus: (d, s) => { const a = s.A.x, y = 5 * Math.exp(-a * a / 2); tangente(d, a, y, -a * y); }, lecture: (s) => r`Pente : $${s.A.x ? r`\approx ` : ""}${fr(-s.A.x * 5 * Math.exp(-(s.A.x ** 2) / 2)) }$` }];

export const intro = {
  pourquoi: r`Tu sais dériver $x^2$ et $\mathrm e^x$. Mais $\mathrm e^{x^2}$ ? C'est une fonction **dans** une autre. Une seule règle suffit pour toutes les dériver.`,
  savoir: ["voir quelle fonction est à l'intérieur ;", "appliquer la règle : dérivée de l'extérieur fois dérivée de l'intérieur ;", "l'utiliser pour étudier une fonction."],
  avant: [r`Les dérivées de base : $(x^n)' = nx^{n-1}$, $(\mathrm e^x)' = \mathrm e^x$, $(\sqrt x)' = \dfrac{1}{2\sqrt x}$.`, "$f'(x)$ est la pente de la tangente."],
};
export const etapes = [
  ...partie("1. Une fonction dans une autre", [
    { titre: "Deux machines à la suite", ...E("Pour calculer $(2x + 1)^2$, on fait deux choses : d'abord $2x + 1$, **puis** le carré. Le résultat de la première machine entre dans la seconde.", machine, but("Trouve le nombre **négatif** dont le résultat est 25.", (s) => s.x === -3, { x: -3 }, r`$2 \times (-3) + 1 = -5$, et $(-5)^2 = 25$.`)) },
    cours("Fonction composée", "La première machine s'appelle $u$ : ici $u(x) = 2x + 1$. C'est la fonction **intérieure**.\n\nLa seconde s'appelle $v$ : ici, le carré. C'est la fonction **extérieure**.\n\nLe tout se note " + r`$v \circ u$, et on lit « $v$ rond $u$ » :` + "\n\n" + r`$$(v \circ u)(x) = v(u(x))$$` + "\n\nOn lit de droite à gauche : $u$ travaille en premier."),
    { titre: "L'ordre compte", ...E(r`$u(x) = x + 3$ et $v(x) = x^2$.`, null, choix(r`Que vaut $u \circ v(x)$ ?`, ["$x^2 + 3$", "$(x + 3)^2$", "$x^2(x + 3)$"], 0, r`$v$ d'abord : $x^2$. Puis $u$ : on ajoute 3.`, { 1: r`Ça, c'est $v \circ u$ : $u$ d'abord.`, 2: "On n'a pas multiplié les fonctions." })) },
    { titre: "Voir l'intérieur", ...E("L'intérieur, c'est ce qu'on calculerait en **premier** à la calculatrice.", null, paires("Quelle est la fonction intérieure ?", [[r`$\mathrm e^{x^2 - 1}$`, "$x^2 - 1$"], [r`$\sqrt{3x + 2}$`, "$3x + 2$"], [r`$(\mathrm e^x + 1)^5$`, r`$\mathrm e^x + 1$`], [r`$\dfrac{1}{x^2 + 4}$`, "$x^2 + 4$"]], "")) },
  ]),
  ...partie("2. La règle", [
    cours("Dérivée d'une composée", "**1.** On dérive l'extérieur **en laissant l'intérieur tranquille**.\n\n**2.** On multiplie par la dérivée de l'intérieur.\n\n" + r`$$(v \circ u)' = u' \times (v' \circ u)$$` + "\n\nPourquoi multiplier ? Si $u$ avance 2 fois plus vite que $x$, et si $v$ avance 3 fois plus vite que $u$, alors le tout avance 6 fois plus vite."),
    exemple("Une puissance", r`On dérive $f(x) = (2x + 1)^4$.`, [["$u(x) = 2x + 1$ et $u'(x) = 2$", "L'intérieur et sa dérivée."], [r`$X^4$ se dérive en $4X^3$`, "L'extérieur."], [r`$4(2x + 1)^3$`, "On dérive l'extérieur, l'intérieur ne change pas."], [r`$f'(x) = 2 \times 4(2x + 1)^3 = 8(2x + 1)^3$`, "On multiplie par $u' = 2$."]]),
    { titre: "Les formules toutes prêtes", ...E("La même règle, appliquée aux cas qui reviennent toujours.", null, paires("Associe chaque fonction à sa dérivée.", [["$u^n$", "$n\\,u'\\,u^{n-1}$"], [r`$\mathrm e^u$`, r`$u'\,\mathrm e^u$`], [r`$\sqrt u$`, r`$\dfrac{u'}{2\sqrt u}$`], [r`$\dfrac{1}{u}$`, r`$-\dfrac{u'}{u^2}$`]], "Ce sont les dérivées que tu connais, avec $u$ à la place de $x$, et un $u'$ en plus.")) },
  ]),
  ...partie("3. S'entraîner", [
    { titre: "Une exponentielle", ...E(r`$u = -x^2$.`, null, choix(r`Quelle est la dérivée de $\mathrm e^{-x^2}$ ?`, [r`$-2x\,\mathrm e^{-x^2}$`, r`$\mathrm e^{-x^2}$`, r`$\mathrm e^{-2x}$`], 0, r`$u' = -2x$, et l'exponentielle reste entière.`, { 1: "Il manque la dérivée de l'intérieur.", 2: "L'intérieur ne change pas dans l'exponentielle." })) },
    { titre: "Une racine", ...E("", null, pas(r`Dérive $f(x) = \sqrt{x^2 + 9}$, puis calcule $f'(4)$.`, [["$u = x^2 + 9$", [["$u' = 2x$", true], ["$u' = 2x + 9$", false, "La dérivée de 9 est 0."]], "Dérive l'intérieur."], [r`$\dfrac{u'}{2\sqrt u}$`, [[r`$f'(x) = \dfrac{2x}{2\sqrt{x^2 + 9}}$`, true], [r`$f'(x) = \dfrac{1}{2\sqrt{x^2 + 9}}$`, false, "Il manque $u'$ en haut."]], "Applique la formule."], [r`$\dfrac{x}{\sqrt{x^2 + 9}}$`, [[r`$\dfrac{4}{5}$`, true], [r`$\dfrac{4}{7}$`, false, r`$\sqrt{16 + 9} = \sqrt{25} = 5$, et non $4 + 3$.`]], "Remplace $x$ par 4."]], r`$f'(4) = \dfrac{4}{5}$`, "")) },
    { titre: "Une puissance", ...E("", null, nombre(r`$f(x) = (x^2 - 3)^3$. Calcule $f'(2)$.`, 12, r`$f'(x) = 3 \times 2x \times (x^2 - 3)^2$, donc $f'(2) = 12 \times 1^2 = 12$.`, { i: "$u = x^2 - 3$, $u' = 2x$, et la dérivée de $u^3$ est $3u'u^2$." })) },
  ]),
  ...partie("4. À quoi ça sert ?", [
    { titre: "La cloche", ...E(r`Voici $f(x) = 5\,\mathrm e^{-x^2/2}$. L'intérieur est $-\dfrac{x^2}{2}$, sa dérivée est $-x$. Donc $f'(x) = -5x\,\mathrm e^{-x^2/2}$. Déplace A et regarde la pente.`, pente, but("Où la tangente est-elle horizontale ?", (s) => s.A.x === 0, { A: { x: 0, y: 5 } }, r`En 0. Une exponentielle est toujours positive, donc $f'$ a le signe de $-x$ : positif avant 0, négatif après. La courbe monte, puis descend.`)) },
  ]),
];
export const defi = [E("**Défi.** Une composée dans un produit.", null, choix(r`Dérivée de $x\,\mathrm e^{-2x}$ ?`, [r`$(1 - 2x)\,\mathrm e^{-2x}$`, r`$-2\,\mathrm e^{-2x}$`, r`$(1 + x)\,\mathrm e^{-2x}$`, r`$-2x\,\mathrm e^{-2x}$`], 0, r`$1 \times \mathrm e^{-2x} + x \times (-2\,\mathrm e^{-2x})$, puis on met $\mathrm e^{-2x}$ en facteur.`, { 1: "C'est un produit : $u'v + uv'$." }))];
export const fiche = {
  idee: "Dériver l'extérieur en gardant l'intérieur, puis multiplier par la dérivée de l'intérieur.",
  cours: [["Composée", r`$(v \circ u)(x) = v(u(x))$ : $u$ travaille en premier.`], ["Règle", r`$$(v \circ u)' = u' \times (v' \circ u)$$`], ["Formules", r`$(u^n)' = n\,u'\,u^{n-1}$` + "\n\n" + r`$(\mathrm e^u)' = u'\,\mathrm e^u$` + "\n\n" + r`$(\sqrt u)' = \dfrac{u'}{2\sqrt u}$` + "\n\n" + r`$\left(\dfrac{1}{u}\right)' = -\dfrac{u'}{u^2}$`]],
  methodes: [["Dériver une composée", ["Repère l'intérieur $u$ : ce qu'on calcule en premier.", "Calcule $u'$.", "Applique la formule qui correspond à l'extérieur.", "Simplifie."], r`$(2x + 1)^4$ : $u' = 2$, donc $4 \times 2 \times (2x+1)^3 = 8(2x + 1)^3$.`]],
  pieges: [["Oublier $u'$.", "C'est l'erreur la plus fréquente. Cherche-le toujours."], [r`$(\mathrm e^{x^2})' = \mathrm e^{2x}$`, r`$2x\,\mathrm e^{x^2}$ : l'intérieur reste.`], [r`Confondre $\mathrm e^{3x}$ et $3\mathrm e^x$.`, "Dans le second, 3 est un simple nombre devant."]],
  test: [[r`Dérivée de $\mathrm e^{3x}$ ?`, r`$3\,\mathrm e^{3x}$`], ["Dérivée de $(x^2 + 1)^2$ ?", "$4x(x^2 + 1)$"], [r`Dérivée de $\sqrt{2x + 1}$ ?`, r`$\dfrac{2}{2\sqrt{2x + 1}} = \dfrac{1}{\sqrt{2x + 1}}$`]],
};
export const cartes = [
  formule(r`Dérivée de $v \circ u$`, r`$u' \times (v' \circ u)$`),
  formule("Dérivée de $u^n$", "$n\\,u'\\,u^{n-1}$"),
  formule(r`Dérivée de $\mathrm e^u$`, r`$u'\,\mathrm e^u$`),
  formule(r`Dérivée de $\sqrt u$`, r`$\dfrac{u'}{2\sqrt u}$`),
  formule(r`Dérivée de $\dfrac{1}{u}$`, r`$-\dfrac{u'}{u^2}$`),
  methode("Dériver une fonction composée", ["Je repère l'intérieur $u$ et je calcule $u'$", "Je dérive l'extérieur en gardant $u$", "Je multiplie par $u'$"]),
];
export const retenir = [r`$(v \circ u)' = u' \times (v' \circ u)$`, r`$(u^n)' = n\,u'u^{n-1}$, $(\mathrm e^u)' = u'\mathrm e^u$, $(\sqrt u)' = \dfrac{u'}{2\sqrt u}$`, "Toujours multiplier par la dérivée de l'intérieur."];
export const labo = pente;
