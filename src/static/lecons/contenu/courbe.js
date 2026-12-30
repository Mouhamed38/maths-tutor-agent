import { r, E, choix, nombre, but, pas, proche, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { G } from "./outils.js";
const O = "#ffb648", V = "#35d399", B = "#4ea1ff";
const droite2 = (plus = {}) => ["repere", { x: [-5, 5], y: [-6, 6], points: [{ nom: "A", x: -1, y: -2 }, { nom: "B", x: 2, y: 1, c: B }], avant: (d, s) => { const { A, B: Q } = s; if (A.x !== Q.x) { const m = (Q.y - A.y) / (Q.x - A.x); d.courbe((x) => A.y + m * (x - A.x), "#7c6fff"); } }, plus: (d, s) => { const [G, D] = s.A.x <= s.B.x ? [s.A, s.B] : [s.B, s.A]; d.seg(G.x, G.y, D.x, G.y, V, { "stroke-width": 3 }); d.seg(D.x, G.y, D.x, D.y, O, { "stroke-width": 3 }); }, lecture: (s) => { const [G, D] = s.A.x <= s.B.x ? [s.A, s.B] : [s.B, s.A], h = D.x - G.x, v = D.y - G.y; return h ? `horizontal : ${fr(h)}, vertical : ${v > 0 ? "+" : ""}${fr(v)}, donc $m = \\dfrac{${fr(v)}}{${fr(h)}} = ${fr(v / h)}$` : "Droite verticale : pas de coefficient directeur."; }, ...plus }];
export const eq = (m, p) => `${m === 0 ? "" : (m === 1 ? "" : m === -1 ? "-" : fr(m)) + "x"}${p === 0 && m ? "" : (p < 0 ? "-" : m ? "+" : "") + fr(Math.abs(p))}`;
export const pente = (s) => (s.B.y - s.A.y) / (s.B.x - s.A.x);
const parab = (x) => x * x + 1;
const lect = (m, p, plus = {}) => ["repere", { x: [-5, 5], y: [-6, 6], curseurs: { m: { nom: "$m$", min: -3, max: 3, pas: .5 }, p: { nom: "$p$", min: -4, max: 4 } }, init: { m: 1, p: 0 }, courbes: [{ f: (x) => m * x + p, c: B }, { f: (x, s) => s.m * x + s.p, c: O }], lecture: (s) => `ta droite orange : $y = ${eq(s.m, s.p)}$`, ...plus }];

export const intro = {
  pourquoi: "Une droite dit beaucoup de choses d'un coup d'œil : où elle part et à quelle vitesse elle monte. Avec ces deux informations, on écrit son équation, et inversement.",
  savoir: ["dire si un point est sur une courbe sans la tracer ;", "calculer la pente d'une droite ;", "tracer une droite et lire son équation."],
  avant: ["$f(3)$ est l'image de 3 : on remplace $x$ par 3.", r`Placer un point : $(4\,;10)$, 4 vers la droite, 10 vers le haut.`],
};
export const etapes = [
  ...partie("1. Être sur la courbe", [
    { titre: "Sur la courbe ou à côté ?", ...E("Voici la courbe de $f(x) = x^2 + 1$. Déplace $M$ et compare les deux nombres écrits sous la figure.", ["repere", { x: [-4, 4], y: [-1, 11], gradY: 2, courbes: [{ f: parab }], points: [{ nom: "M", x: 2, y: 8 }], lecture: (s) => `$f(${fr(s.M.x)}) = ${fr(parab(s.M.x))}$, hauteur de $M$ : $${fr(s.M.y)}$ : ${s.M.y === parab(s.M.x) ? "**sur** la courbe ✓" : "pas sur la courbe"}` }], but("Pose $M$ sur la courbe, à droite de l'axe vertical.", (s) => s.M.x > 0 && s.M.y === parab(s.M.x), { M: { x: 2, y: 5 } }, r`$f(2) = 5$ et le point $(2\,;5)$ est sur la courbe. La hauteur du point est exactement l'image.`)) },
    cours("La règle", r`Un point $(x\,;y)$ est sur la courbe de $f$ quand $y = f(x)$.` + "\n\nOn peut donc le savoir par le calcul, sans dessin.\n\n" + r`$f(x) = 3x - 2$ et le point $(4\,;10)$ : $f(4) = 12 - 2 = 10$. C'est bon, il est dessus.`),
    { titre: "À toi", ...E("$f(x) = 2x + 1$.", null, choix("Quel point est sur la courbe ?", [r`$(3\,;7)$`, r`$(7\,;3)$`, r`$(0\,;2)$`], 0, r`$f(3) = 7$. Le premier nombre est toujours $x$.`, { 1: "$x$ vient en premier : $f(7) = 15$.", 2: "$f(0) = 1$." })) },
  ]),
  ...partie("2. La pente d'une droite", [
    { titre: "Un escalier", ...E("Déplace $A$ et $B$. En vert, de combien on **avance**. En orange, de combien on **monte**.", droite2(), choix("Quand la droite descend, que devient la pente $m$ ?", ["Négative", "Positive", "Nulle"], 0, "On avance, mais on descend : la hauteur diminue. Et une droite horizontale a une pente de 0.")) },
    cours("Le coefficient directeur", r`La pente d'une droite s'appelle son **coefficient directeur**, noté $m$. C'est de combien on monte quand on avance de 1.` + "\n\n" + r`$$m = \dfrac{\text{ce qu'on monte}}{\text{ce qu'on avance}} = \dfrac{y_B - y_A}{x_B - x_A}$$` + "\n\n" + r`$x_A$ et $y_A$ sont les coordonnées de $A$, $x_B$ et $y_B$ celles de $B$.`),
    { titre: "Sur la figure", ...E("", droite2(), but("Place $A$ et $B$ pour obtenir $m = -2$.", (s) => s.A.x !== s.B.x && proche(pente(s), -2), { A: { x: 0, y: 3 }, B: { x: 2, y: -1 } }, "Quand on avance de 1, on descend de 2.")) },
    exemple("Par le calcul", r`Droite passant par $A(1\,;2)$ et $B(3\,;8)$.`, [["$y_B - y_A = 8 - 2 = 6$", "On monte de 6."], ["$x_B - x_A = 3 - 1 = 2$", "On avance de 2."], [r`$m = \dfrac{6}{2} = 3$`, "Le vertical en haut, l'horizontal en bas. Toujours $B$ moins $A$, dans les deux lignes."]]),
    { titre: "À toi", ...E("", null, nombre(r`Calcule la pente de la droite passant par $A(2\,;7)$ et $B(5\,;1)$.`, -2, r`$m = \dfrac{1 - 7}{5 - 2} = \dfrac{-6}{3} = -2$.`, { i: "En haut : $1 - 7$. En bas : $5 - 2$." })) },
  ]),
  ...partie("3. L'équation d'une droite", [
    cours("Deux nombres suffisent", "Une droite (non verticale) s'écrit\n\n$$y = mx + p$$\n\n$p$ est la hauteur où la droite coupe l'axe vertical : c'est le **départ**. On l'appelle l'ordonnée à l'origine.\n\n$m$ est la pente : de combien on monte à **chaque pas**.\n\nExemple : $y = 2x - 3$ part de $-3$ et monte de 2 à chaque pas."),
    { titre: "Tracer", ...E("Pour $y = 2x - 3$, choisis deux valeurs de $x$, calcule les $y$ et place les deux points.", droite2({ init: { A: { x: -2, y: 1 }, B: { x: 3, y: 1 } }, lecture: (s) => `$A(${fr(s.A.x)}\\,;${fr(s.A.y)})$ et $B(${fr(s.B.x)}\\,;${fr(s.B.y)})$` }), but("Place $A$ et $B$ sur la droite $y = 2x - 3$.", (s) => s.A.x !== s.B.x && s.A.y === 2 * s.A.x - 3 && s.B.y === 2 * s.B.x - 3, { A: { x: 0, y: -3 }, B: { x: 2, y: 1 } }, "Par exemple $x = 0$ donne $-3$, et $x = 2$ donne 1. Deux points suffisent.", "Pour $x = 0$, combien vaut $y$ ?")) },
    { titre: "Lire", ...E("Recouvre la droite bleue avec la tienne, en orange. Règle d'abord le départ $p$, puis la pente $m$.", lect(-2, 3), but("Superpose les deux droites.", (s) => s.m === -2 && s.p === 3, { m: -2, p: 3 }, "Elle coupe l'axe vertical en 3 et descend de 2 à chaque pas : $y = -2x + 3$.", "Où la droite bleue coupe-t-elle l'axe vertical ?")) },
    { titre: "Une pente en fraction", ...E("Quand avancer de 1 ne tombe pas sur un croisement, avance plus loin. Déplace $P$ jusqu'à un point net de la droite.", ["repere", { x: [-4, 5], y: [-4, 4], courbes: [{ f: (x) => 2 * x / 3 - 1, c: B }], points: [{ nom: "P", x: 0, y: -1 }], plus: (d, s) => { d.seg(0, -1, s.P.x, -1, V, { "stroke-width": 3 }); d.seg(s.P.x, -1, s.P.x, s.P.y, O, { "stroke-width": 3 }); }, lecture: (s) => `depuis $(0\\,;-1)$ : ${fr(s.P.x)} vers la droite, ${fr(s.P.y + 1)} vers le haut` }], choix("Quelle est l'équation de cette droite ?", [r`$y = \dfrac{2}{3}x - 1$`, r`$y = \dfrac{3}{2}x - 1$`, r`$y = \dfrac{2}{3}x + 1$`], 0, r`On avance de 3 et on monte de 2 : $m = \dfrac{2}{3}$. Le départ est $-1$.`, { 1: "Ce qu'on monte en haut, ce qu'on avance en bas.", 2: "La droite coupe l'axe vertical en $-1$." })) },
  ]),
];
export const defi = [
  E(r`**Défi.** La droite passe par $A(-2\,;5)$ et $B(4\,;2)$.`, null, pas("Trouve son équation.", [[r`$A(-2\,;5)$, $B(4\,;2)$`, [[r`$m = \dfrac{2 - 5}{4 - (-2)} = -\dfrac{1}{2}$`, true], [r`$m = \dfrac{2 - 5}{4 - 2} = -\dfrac{3}{2}$`, false, "$4 - (-2) = 6$."]], "Calcule $m$."], [r`$y = -\dfrac{1}{2}x + p$`, [["$p = 4$", true], ["$p = 6$", false, "Avec $A$ : $5 = 1 + p$."]], "Remplace par les coordonnées de $A$."]], r`$y = -\dfrac{1}{2}x + 4$`, "")),
  E("**Défi.**", null, choix("La courbe de $f(x) = x^2 - 5x + 6$ coupe l'axe **vertical** en :", [r`$(0\,;6)$`, r`$(6\,;0)$`, r`$(2\,;0)$`], 0, "Sur l'axe vertical, $x = 0$ : $f(0) = 6$.", { 2: "Ça, c'est un point de l'axe horizontal." })),
];
export const fiche = {
  idee: "Un point est sur la courbe quand sa hauteur est l'image de son abscisse. Une droite est donnée par son départ $p$ et sa pente $m$.",
  cours: [["Point sur une courbe", r`$(x\,;y)$ est sur la courbe de $f$ quand $y = f(x)$.`], ["Coefficient directeur", r`$$m = \dfrac{y_B - y_A}{x_B - x_A}$$`], ["Équation d'une droite", "$y = mx + p$ : $p$ est la hauteur sur l'axe vertical, $m$ la pente."]],
  methodes: [["Tracer $y = mx + p$", ["Place $p$ sur l'axe vertical.", "Avance de 1, monte de $m$, place un second point.", "Trace la droite."], "$y = 2x - 3$ : on part de $-3$, puis on avance de 1 et on monte de 2."],
    ["Trouver l'équation avec deux points", ["Calcule $m$.", "Écris $y = mx + p$ et remplace par les coordonnées d'un point.", "Trouve $p$."], r`$A(1\,;2)$ et $B(3\,;8)$ : $m = 3$, puis $2 = 3 + p$, donc $p = -1$.`]],
  pieges: [["Mettre l'horizontal en haut.", r`$m = \dfrac{\text{vertical}}{\text{horizontal}}$`], ["Inverser les coordonnées.", "$x$ d'abord, $y$ ensuite."], [r`$4 - (-2) = 2$`, "$4 + 2 = 6$"]],
  test: [[r`$(2\,;3)$ est-il sur la courbe de $f(x) = x^2$ ?`, "$f(2) = 4$ : non."], [r`Pente par $(0\,;1)$ et $(4\,;9)$ ?`, "$8 \\div 4 = 2$"], ["Où la droite $y = -x + 5$ coupe-t-elle l'axe vertical ?", "En 5."]],
};
export const cartes = [
  formule(r`Quand un point $(x\,;y)$ est-il sur la courbe de $f$ ?`, "Quand $y = f(x)$"),
  formule("Coefficient directeur de la droite $(AB)$", r`$\dfrac{y_B - y_A}{x_B - x_A}$`),
  formule("Dans $y = mx + p$, que veulent dire $m$ et $p$ ?", "$p$ : hauteur sur l'axe vertical (le départ)\n$m$ : la pente (à chaque pas)"),
  methode("Tracer $y = 2x - 3$", ["Je place $-3$ sur l'axe vertical", "J'avance de 1, je monte de 2", "Je trace la droite"]),
  methode("Équation d'une droite avec deux points", ["Je calcule $m$", "Je remplace $x$ et $y$ par un point dans $y = mx + p$", "Je trouve $p$"]),
];
export const retenir = [r`$(x\,;y)$ est sur la courbe quand $y = f(x)$.`, r`$m = \dfrac{y_B - y_A}{x_B - x_A}$`, "$y = mx + p$ : on part de $p$, on monte de $m$ à chaque pas."];
export const labo = droite2();
