import { r, E, choix, nombre, but, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, R, plus } from "./outils.js";
export const sous = (d, f, a, b, col = V, g = () => 0) => { const p = []; for (let i = 0; i <= 60; i++) { const x = a + (b - a) * i / 60; p.push([x, f(x)]); } for (let i = 60; i >= 0; i--) { const x = a + (b - a) * i / 60; p.push([x, g(x)]); } d.poly(p, col, { opacity: .35 }); };
const q = (x) => x * x;
const riemann = ["repere", { x: [-.2, 3.4], y: [-.5, 10], h: 320, init: { n: 3 }, curseurs: { n: { nom: "Rectangles", min: 1, max: 30 } }, avant: (d, s) => { const h = 3 / s.n; for (let k = 0; k < s.n; k++) { const a = k * h; d.poly([[a, 0], [a + h, 0], [a + h, q(a + h)], [a, q(a + h)]], G, { opacity: .25, stroke: G }); d.poly([[a, 0], [a + h, 0], [a + h, q(a)], [a, q(a)]], B, { opacity: .55, stroke: B }); } }, courbes: [{ f: q }], lecture: (s) => { const h = 3 / s.n; let i = 0, S = 0; for (let k = 0; k < s.n; k++) { i += h * q(k * h); S += h * q((k + 1) * h); } return `Entre **${fr(i)}** et **${fr(S)}**`; } }];
const aire = ["repere", { x: [-1, 7], y: [-1, 5], h: 270, init: { b: 1 }, curseurs: { b: { nom: "$b$", max: 6 } }, avant: (d, s) => sous(d, (x) => x / 2 + 1, 0, s.b), courbes: [{ f: (x) => x / 2 + 1 }], lecture: (s) => r`$\displaystyle\int_0^{${s.b}} \left(\tfrac{x}{2} + 1\right)\mathrm dx = ${fr(s.b * s.b / 4 + s.b)}$` }];

export const intro = {
  pourquoi: "L'aire d'un rectangle, facile. Mais l'aire sous une courbe ? On peut la découper en rectangles minuscules, ou utiliser un raccourci extraordinaire : les primitives.",
  savoir: ["comprendre ce que mesure une intégrale ;", "la calculer avec une primitive ;", "calculer l'aire entre deux courbes."],
  avant: ["Une primitive de $f$ est une fonction $F$ dont la dérivée est $f$.", r`$x^2$ a pour primitive $\dfrac{x^3}{3}$.`],
};
export const etapes = [
  ...partie("1. L'aire sous une courbe", [
    { titre: "Colorier", ...E("La zone colorée est entre la droite et l'axe horizontal, de 0 jusqu'à $b$. Un petit carreau de 1 sur 1 vaut une aire de 1. Déplace $b$.", aire, but("Règle $b$ pour obtenir une aire de **8**.", (s) => s.b === 4, { b: 4 }, r`C'est un trapèze : $\dfrac{(1 + 3) \times 4}{2} = 8$.`)) },
    cours("La notation", "L'aire entre la courbe de $f$ et l'axe horizontal, de $a$ jusqu'à $b$, se note\n\n" + r`$$\int_a^b f(x)\,\mathrm dx$$` + "\n\nOn lit « **intégrale** de $a$ à $b$ de $f$ ».\n\n" + r`$a$ et $b$ sont les **bornes** : le début en bas, la fin en haut. $\mathrm dx$ dit que la variable est $x$.` + "\n\nPour l'instant, $f$ est positive : la courbe est au-dessus de l'axe."),
    { titre: "Avec des rectangles", ...E("La courbe de $x^2$ n'est pas droite : aucune formule de géométrie. On encadre donc avec des rectangles. Les bleus sont trop petits, les verts trop grands.", riemann, nombre("Augmente le nombre de rectangles. De quel **entier** s'approche l'aire, entre 0 et 3 ?", 9, "Avec 30 rectangles, on est environ entre $8,5$ et $9,5$. Avec toujours plus de rectangles, on trouve exactement 9.", { i: "Mets 30 rectangles et regarde l'encadrement." })) },
  ]),
  ...partie("2. Le raccourci", [
    exemple("Le grand théorème", r`On calcule $\displaystyle\int_0^3 x^2\,\mathrm dx$ sans un seul rectangle.`, [[r`$F(x) = \dfrac{x^3}{3}$`, "On cherche une primitive de $x^2$."], [r`$F(3) = \dfrac{27}{3} = 9$`, "On remplace $x$ par la borne du haut."], ["$F(0) = 0$", "Puis par la borne du bas."], ["$F(3) - F(0) = 9$", "Haut moins bas. On retrouve l'aire des rectangles !"]]),
    cours("À retenir", "Si $F$ est une primitive de $f$ :\n\n" + r`$$\int_a^b f(x)\,\mathrm dx = F(b) - F(a)$$` + "\n\n" + r`On écrit souvent $\Big[F(x)\Big]_a^b$ avant de remplacer.` + "\n\nN'importe quelle primitive convient : la constante $c$ disparaît dans la soustraction."),
    { titre: "Pas à pas", ...E("", null, pas(r`Calcule $\displaystyle\int_1^3 (4x - 1)\,\mathrm dx$.`, [["$f(x) = 4x - 1$", [["$F(x) = 2x^2 - x$", true], ["$F(x) = 4$", false, "Il faut une primitive, pas la dérivée."]], "Une primitive ?"], [r`$\Big[2x^2 - x\Big]_1^3$`, [["$F(3) - F(1)$", true], ["$F(1) - F(3)$", false, "Borne du haut **moins** borne du bas."]], "Que calcule-t-on ?"], ["$F(3) = 15$ et $F(1) = 1$", [["$14$", true], ["$16$", false, "On soustrait."]], "Résultat ?"]], "$14$", "")) },
    { titre: "À toi", ...E("", null, choix(r`Calcule $\displaystyle\int_1^{\mathrm e} \dfrac{1}{x}\,\mathrm dx$.`, ["$1$", r`$\mathrm e - 1$`, "$0$"], 0, r`Une primitive est $\ln x$ : $\ln \mathrm e - \ln 1 = 1 - 0 = 1$.`, { 1: r`La primitive de $\dfrac{1}{x}$ est $\ln x$ : remplace dans $\ln$.` })) },
  ]),
  ...partie("3. Les règles", [
    { titre: "Sous l'axe", ...E("Quand la courbe est **sous** l'axe, l'intégrale compte l'aire en négatif. Le vert compte en plus, le rouge en moins.", ["repere", { x: [-.5, 4.5], y: [-3, 3], h: 250, avant: (d) => { sous(d, (x) => 2 - x, 0, 2, G); sous(d, (x) => 2 - x, 2, 4, R); }, courbes: [{ f: (x) => 2 - x }] }], nombre(r`Que vaut $\displaystyle\int_0^4 (2 - x)\,\mathrm dx$ ?`, 0, "Chaque triangle a une aire de 2 : $+2$ et $-2$. L'intégrale est nulle, alors que l'aire coloriée ne l'est pas.", { i: "Calcule l'aire de chaque triangle, puis tiens compte du signe." })) },
    { titre: "Coller deux morceaux", ...E("L'aire de 0 à 2, plus l'aire de 2 à 5, c'est l'aire de 0 à 5. Cela s'appelle la **relation de Chasles**.", null, nombre(r`$\displaystyle\int_0^2 f = 3$ et $\displaystyle\int_0^5 f = 10$. Que vaut $\displaystyle\int_2^5 f$ ?`, 7, "$10 - 3 = 7$.", { i: "Le tout moins le premier morceau." })) },
    { titre: "Les autres règles", ...E("", null, paires("Associe.", [[r`$\displaystyle\int_a^b (f + g)$`, r`$\displaystyle\int_a^b f + \int_a^b g$`], [r`$\displaystyle\int_a^b 5f$`, r`$5\displaystyle\int_a^b f$`], [r`$\displaystyle\int_b^a f$`, r`$-\displaystyle\int_a^b f$`], [r`$\displaystyle\int_a^a f$`, "$0$"]], "Échanger les bornes change le signe. Et de $a$ à $a$, il n'y a pas de largeur.")) },
    { titre: "Comparer sans calculer", ...E("Si une courbe est en dessous d'une autre, son intégrale est plus petite.", null, choix(r`Entre 0 et 1, on a $0 \leqslant \mathrm e^{-x^2} \leqslant 1$. Que dire de $\displaystyle\int_0^1 \mathrm e^{-x^2}\,\mathrm dx$ ?`, ["Elle est comprise entre 0 et 1", "Elle est plus grande que 1", "Elle est négative"], 0, "La zone tient dans un carré de côté 1. On sait l'encadrer sans connaître de primitive.")) },
  ]),
  ...partie("4. Entre deux courbes", [
    { titre: "Dessus moins dessous", ...E("L'aire entre deux courbes est l'aire sous celle du **dessus**, moins l'aire sous celle du **dessous**.", ["repere", { x: [-1, 4], y: [-1, 7], h: 290, avant: (d) => sous(d, (x) => 2 * x, 0, 2, G, q), courbes: [{ f: (x) => 2 * x, c: B }, { f: q }] }], pas("Aire entre la droite $y = 2x$ et la courbe $y = x^2$.", [["Elles se coupent quand $x^2 = 2x$", [["$x = 0$ et $x = 2$", true], ["$x = 2$ seulement", false, "Regarde la figure : elles se coupent aussi en 0."]], "Où sont les bornes ?"], ["Entre 0 et 2, la droite est au-dessus", [[r`$\displaystyle\int_0^2 (2x - x^2)\,\mathrm dx$`, true], [r`$\displaystyle\int_0^2 (x^2 - 2x)\,\mathrm dx$`, false, "Tu obtiendrais une aire négative."]], "Quelle intégrale ?"], [r`$\left[x^2 - \dfrac{x^3}{3}\right]_0^2$`, [[r`$4 - \dfrac{8}{3} = \dfrac{4}{3}$`, true], [r`$4 - 8 = -4$`, false, "N'oublie pas de diviser par 3."]], "Calcule."]], r`$\dfrac{4}{3}$ unités d'aire`, "")) },
  ]),
];
export const defi = [E(r`**Défi.** $\displaystyle\int_0^a 3x^2\,\mathrm dx = 64$.`, null, nombre("Que vaut $a$ ?", 4, r`$\left[x^3\right]_0^a = a^3 = 64$, donc $a = 4$.`, { i: "Une primitive de $3x^2$ est $x^3$." }))];
export const fiche = {
  idee: "Une intégrale mesure une aire sous une courbe. On la calcule avec une primitive.",
  cours: [["Calcul", r`$$\int_a^b f(x)\,\mathrm dx = F(b) - F(a), \text{ avec } F' = f$$`], ["Aire", "$f$ positive : l'intégrale est l'aire sous la courbe. $f$ négative : l'aire avec un signe moins."], ["Règles", r`Chasles : $\displaystyle\int_a^b f + \int_b^c f = \int_a^c f$` + "\n\n" + r`Linéarité : $\displaystyle\int_a^b (kf + g) = k\int_a^b f + \int_a^b g$` + "\n\n" + r`Ordre (avec $a \leqslant b$) : si $f \leqslant g$, alors $\displaystyle\int_a^b f \leqslant \int_a^b g$`], ["Entre deux courbes", r`$\displaystyle\int_a^b (\text{dessus} - \text{dessous})$`]],
  methodes: [["Calculer une intégrale", ["Trouve une primitive $F$.", r`Écris $\Big[F(x)\Big]_a^b$.`, "Calcule $F(b)$, puis $F(a)$, puis soustrais."], r`$\displaystyle\int_0^3 x^2\,\mathrm dx = \dfrac{27}{3} - 0 = 9$`], ["Aire entre deux courbes", ["Trouve les points d'intersection : ce sont les bornes.", "Regarde qui est au-dessus.", "Intègre dessus moins dessous."], r`$2x$ et $x^2$ : $\dfrac{4}{3}$.`]],
  pieges: [["Dériver au lieu de chercher une primitive.", r`$x^2 \to \dfrac{x^3}{3}$`], ["$F(a) - F(b)$", "Haut moins bas : $F(b) - F(a)$."], ["Oublier que l'intégrale peut être négative.", "Une aire, elle, est toujours positive."]],
  test: [[r`$\displaystyle\int_0^2 3x^2\,\mathrm dx$ ?`, "$[x^3]$ : $8 - 0 = 8$"], [r`$\displaystyle\int_0^1 \mathrm e^x\,\mathrm dx$ ?`, r`$\mathrm e - 1$`], [r`$\displaystyle\int_4^4 f$ ?`, "0"]],
};
export const cartes = [
  formule(r`$\displaystyle\int_a^b f(x)\,\mathrm dx =$ ?`, "$F(b) - F(a)$, où $F' = f$"),
  formule("Relation de Chasles pour les intégrales", r`$\displaystyle\int_a^b f + \int_b^c f = \int_a^c f$`),
  formule("Aire entre deux courbes", r`$\displaystyle\int_a^b (\text{dessus} - \text{dessous})$`),
  formule("Que vaut l'intégrale quand la courbe est sous l'axe ?", "L'aire, avec un signe moins"),
  methode("Calculer une intégrale", ["Je trouve une primitive $F$", r`J'écris $\Big[F(x)\Big]_a^b$`, "Je calcule $F(b) - F(a)$"]),
];
export const retenir = [r`$\displaystyle\int_a^b f(x)\,\mathrm dx = F(b) - F(a)$, où $F' = f$`, r`Chasles : $\displaystyle\int_a^b f + \int_b^c f = \int_a^c f$`, "Aire entre deux courbes : intégrale de (dessus moins dessous)."];
export const labo = riemann;
