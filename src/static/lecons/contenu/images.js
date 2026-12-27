import { E, choix, nombre, but, tri, pas, r } from "../dsl.js";
import { fr } from "../base.js";
export const f = (x) => (x ** 3 - 2 * x ** 2 - 5 * x + 6) / 4 + 1; // f = 1 en -2, 1 et 3
const O = "#ffb648", V = "#35d399";
const antecedents = (g, k, a, b) => { const l = []; for (let i = 0; i < 700; i++) { const x = a + (b - a) * i / 700, z = a + (b - a) * (i + 1) / 700, u = g(x) - k, v = g(z) - k; if (Math.abs(u) < 1e-9) l.push(x); else if (u * v < 0) l.push((x + z) / 2); } if (Math.abs(g(b) - k) < 1e-9) l.push(b); return l; };
const image = (plus = {}) => ["repere", { x: [-4, 5], y: [-6, 8], gradY: 2, courbes: [{ f, dom: [-3, 4] }], points: [{ nom: "a", x: 0, y: 0, axe: "x", dom: [-3, 4] }], plus: (d, s) => { const x = s.a.x; d.seg(x, 0, x, f(x), O, { "stroke-dasharray": "5 4" }); d.seg(x, f(x), 0, f(x), V, { "stroke-dasharray": "5 4" }); d.pt(0, f(x), "f(a)", V); }, lecture: (s) => `$f(${fr(s.a.x)}) = ${fr(f(s.a.x))}$`, ...plus }];
const ante = (plus = {}) => ["repere", { x: [-4, 5], y: [-6, 8], gradY: 2, pas: .5, courbes: [{ f, dom: [-3, 4] }], points: [{ nom: "k", x: 0, y: 4, axe: "y" }], plus: (d, s) => { d.seg(-4, s.k.y, 5, s.k.y, O, { "stroke-dasharray": "5 4" }); for (const x of antecedents(f, s.k.y, -3, 4)) { d.pt(x, s.k.y, "", V); d.seg(x, s.k.y, x, 0, V, { "stroke-dasharray": "3 4" }); } }, lecture: (s) => { const l = antecedents(f, s.k.y, -3, 4); return `$${fr(s.k.y)}$ a **${l.length}** antécédent${l.length > 1 ? "s" : ""}` + (l.length ? " : environ " + l.map((x) => fr(x, 1)).join(" ; ") : ""); }, ...plus }];
export const etapes = [
  { titre: "Lire une image", ...E("Pars de $a$ sur l'axe **horizontal**, monte jusqu'à la courbe, puis va lire sur l'axe **vertical**. Déplace $a$.", image()) },
  E("", image({ lecture: () => "Lis sur l'axe vertical." }), nombre("Quelle est l'image de $-1$ ?", f(-1), "On part de $-1$, on rejoint la courbe, on lit $3$ : $f(-1) = 3$.", { i: "Place $a$ sur $-1$ et lis la hauteur du point vert." })),
  E("Une seule courbe au-dessus de chaque $a$ : un nombre a **au plus une image**.", image({ init: { a: { x: 3, y: 0 } } }), but("Trouve un nombre entier dont l'image est **2,5**.", (s) => s.a.x === 0, { a: { x: 0, y: 0 } }, "$f(0) = 2,5$. Tu viens de chercher un **antécédent** de 2,5.")),
  { titre: "Chercher les antécédents", ...E("Dans l'autre sens : pars de l'axe **vertical**, avance à l'horizontale, et relève **tous** les points de rencontre.", ante()) },
  E("", ante({ init: { k: { x: 0, y: 5 } } }), but("Trouve une valeur qui a **trois** antécédents.", (s) => antecedents(f, s.k.y, -3, 4).length === 3, { k: { x: 0, y: 1 } }, "Par exemple 1, qui a pour antécédents $-2$, $1$ et $3$.")),
  E("", ante({ init: { k: { x: 0, y: 1 } } }), but("Et une valeur qui n'en a **aucun** ?", (s) => antecedents(f, s.k.y, -3, 4).length === 0, { k: { x: 0, y: 7 } }, "La droite horizontale ne touche plus la courbe : pas d'antécédent.")),
  E("", null, tri("De quel côté regarde-t-on en premier ?", ["Axe horizontal", "Axe vertical"], [["Image de 3", 0], ["Antécédents de 3", 1], ["$f(2)$", 0], ["Résoudre $f(x) = 2$", 1]], "L'image part de $x$. L'antécédent part de $y$.")),
  { titre: "Par le calcul", ...E("$f(x) = -2x + 5$. Pour une **image**, on remplace $x$.", null, choix("Calcule $f(-3)$.", ["11", "−1", "−11", "4"], 0, "$-2 \\times (-3) + 5 = 6 + 5 = 11$. Mets toujours des parenthèses autour d'un nombre négatif.", { 1: "$-2 \\times (-3) = +6$." })) },
  E("Pour un **antécédent**, on résout $f(x) = b$.", null, pas("Trouve l'antécédent de $-1$ par $f(x) = 4x - 9$.", [["", [["Résoudre $4x - 9 = -1$", true], ["Calculer $4 \\times (-1) - 9$", false, "Ça, c'est l'**image** de $-1$."]], "Par où commencer ?"], ["$4x - 9 = -1$", [["$4x = 8$", true], ["$4x = -10$", false, "On ajoute 9 : $-1 + 9$."]], "Isole."]], "$x = 2$", "Vérification : $f(2) = 8 - 9 = -1$ ✓")),
];
export const defi = [
  E("**Défi de Première.**", null, choix("Quels sont les antécédents de 9 par $f(x) = (x - 1)^2$ ?", ["−2 et 4", "4 seulement", "−4 et 2", "64"], 0, "$x - 1 = 3$ ou $x - 1 = -3$.", { 1: "Et si $x - 1 = -3$ ?", 3: "Ça, c'est l'image de 9." })),
  E("", null, nombre("$f(x) = \\dfrac{x+1}{x-2}$. Quel est l'antécédent de 2 ?", 5, "$x + 1 = 2(x - 2) \\iff x + 1 = 2x - 4 \\iff x = 5$.", { i: "Produit en croix." })),
];
export const retenir = ["**Image** : de $x$ vers $y$, une seule.", "**Antécédents** : de $y$ vers $x$, aucun, un ou plusieurs.", "Par le calcul : image → on remplace, antécédent → on résout $f(x) = b$."];
export const labo = ante();
