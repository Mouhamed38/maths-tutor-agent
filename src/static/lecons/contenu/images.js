import { r, E, choix, nombre, but, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { plus } from "./outils.js";
export const f = (x) => (x ** 3 - 2 * x ** 2 - 5 * x + 6) / 4 + 1; // f = 1 en -2, 1 et 3
const O = "#ffb648", V = "#35d399";
const antecedents = (g, k, a, b) => { const l = []; for (let i = 0; i < 700; i++) { const x = a + (b - a) * i / 700, z = a + (b - a) * (i + 1) / 700, u = g(x) - k, v = g(z) - k; if (Math.abs(u) < 1e-9) l.push(x); else if (u * v < 0) l.push((x + z) / 2); } if (Math.abs(g(b) - k) < 1e-9) l.push(b); return l; };
const image = (plus = {}) => ["repere", { x: [-4, 5], y: [-6, 8], gradY: 2, courbes: [{ f, dom: [-3, 4] }], points: [{ nom: "a", x: -2, y: 0, axe: "x", dom: [-3, 4] }], plus: (d, s) => { const x = s.a.x; d.seg(x, 0, x, f(x), O, { "stroke-dasharray": "5 4" }); d.seg(x, f(x), 0, f(x), V, { "stroke-dasharray": "5 4" }); d.pt(0, f(x), "f(a)", V); }, lecture: (s) => `$f(${fr(s.a.x)}) = ${fr(f(s.a.x))}$`, ...plus }];
const ante = (plus = {}) => ["repere", { x: [-4, 5], y: [-6, 8], gradY: 2, pas: .5, courbes: [{ f, dom: [-3, 4] }], points: [{ nom: "k", x: 0, y: 4, axe: "y" }], plus: (d, s) => { d.seg(-4, s.k.y, 5, s.k.y, O, { "stroke-dasharray": "5 4" }); for (const x of antecedents(f, s.k.y, -3, 4)) { d.pt(x, s.k.y, "", V); d.seg(x, s.k.y, x, 0, V, { "stroke-dasharray": "3 4" }); } }, lecture: (s) => { const l = antecedents(f, s.k.y, -3, 4); return `$${fr(s.k.y)}$ a **${l.length}** antécédent${l.length > 1 ? "s" : ""}` + (l.length ? " : environ " + l.map((x) => fr(x, 1)).join(" ; ") : ""); }, ...plus }];

export const intro = {
  pourquoi: "Une fonction est une machine : on y met un nombre, il en sort un autre. Avec une courbe, on voit d'un coup tout ce que la machine sait faire. Encore faut-il savoir la lire dans le bon sens.",
  savoir: ["comprendre $f(x)$ ;", "lire une image et des antécédents sur une courbe ;", "les trouver par le calcul."],
  avant: [r`Lire les coordonnées d'un point : $(3\,;5)$, on avance de 3 et on monte de 5.`, "Résoudre une équation simple."],
};
export const etapes = [
  ...partie("1. La machine", [
    cours("Une fonction", "La machine $f$ prend un nombre, le double, puis ajoute 1. On l'écrit\n\n$$f(x) = 2x + 1$$\n\nOn lit « f de x ». Attention, ce n'est pas $f \\times x$ : les parenthèses contiennent le nombre qui **entre** dans la machine.\n\nSi on met 3, il sort $f(3) = 2 \\times 3 + 1 = 7$."),
    cours("Deux mots", "$f(3) = 7$ se dit de deux façons :\n\n7 est l'**image** de 3 : c'est ce qui sort.\n\n3 est un **antécédent** de 7 : c'est ce qui est entré avant. « Antécédent » veut dire « qui vient avant »."),
    { titre: "À toi", ...E("On sait que $f(2) = 5$.", null, tri("Vrai ou faux ?", ["Vrai", "Faux"], [["5 est l'image de 2", 0], ["2 est l'image de 5", 1], ["2 est un antécédent de 5", 0], ["5 est un antécédent de 2", 1]], "Entre parenthèses : l'antécédent. Après le signe égal : l'image.")) },
    { titre: "Remplacer x", ...E("$f(x) = -2x + 5$. Pour calculer une image, on remplace $x$. Mets des parenthèses autour d'un nombre négatif.", null, choix("Calcule $f(-3)$.", ["11", "−1", "−11"], 0, r`$-2 \times (-3) + 5 = 6 + 5 = 11$.`, { 1: r`$-2 \times (-3) = +6$.` })) },
  ]),
  ...partie("2. Lire une image sur une courbe", [
    { titre: "Monter, puis tourner", ...E("Pars de $a$ sur l'axe **horizontal**. Monte ou descends jusqu'à la courbe (trait orange). Puis va lire sur l'axe **vertical** (trait vert).", image({ init: { a: { x: 3, y: 0 } } }), nombre("Quelle est l'image de $-1$ ?", 3, "On part de $-1$, on rejoint la courbe, on lit 3 : $f(-1) = 3$.", { i: "Place $a$ sur $-1$." })) },
    { titre: "Une seule image", ...E("", image(), but("Trouve un nombre entier dont l'image est 0.", (s) => s.a.x === 2, { a: { x: 2, y: 0 } }, "$f(2) = 0$. Au-dessus ou en dessous de chaque nombre, la courbe ne passe qu'une fois : un nombre n'a jamais deux images.", "Où la courbe touche-t-elle l'axe horizontal ?")) },
  ]),
  ...partie("3. Lire des antécédents", [
    { titre: "Dans l'autre sens", ...E("Cette fois, on connaît ce qui sort. Pars de l'axe **vertical**, avance à l'horizontale, et relève **tous** les points où tu touches la courbe.", ante({ init: { k: { x: 0, y: 5 } } }), but("Trouve une valeur qui a **trois** antécédents.", (s) => antecedents(f, s.k.y, -3, 4).length === 3, { k: { x: 0, y: 1 } }, "Par exemple 1 : ses antécédents sont $-2$, 1 et 3. Trois nombres différents peuvent donner le même résultat.")) },
    { titre: "Ou aucun", ...E("", ante({ init: { k: { x: 0, y: 1 } } }), but("Trouve une valeur qui n'a **aucun** antécédent.", (s) => antecedents(f, s.k.y, -3, 4).length === 0, { k: { x: 0, y: 7 } }, "La ligne horizontale ne touche plus la courbe : la machine ne fabrique jamais ce nombre.")) },
    { titre: "Par quel axe commencer ?", ...E("", null, tri("De quel axe part-on ?", ["Axe horizontal", "Axe vertical"], [["Image de 3", 0], ["Antécédents de 3", 1], ["$f(2)$", 0], ["Résoudre $f(x) = 2$", 1]], "L'image part de $x$, en bas. L'antécédent part du résultat, à gauche. Et « résoudre $f(x) = 2$ », c'est chercher les antécédents de 2.")) },
  ]),
  ...partie("4. Trouver un antécédent par le calcul", [
    exemple("Résoudre une équation", "$f(x) = 3x - 4$. Quel est l'antécédent de 11 ?", [["On cherche $x$ tel que $f(x) = 11$", "11 est ce qui sort."], ["$3x - 4 = 11$", "On remplace $f(x)$ par sa formule."], ["$3x = 15$, donc $x = 5$", "On résout."], [r`Vérification : $f(5) = 15 - 4 = 11$`, "C'est bon."]]),
    { titre: "À toi", ...E("", null, pas("Trouve l'antécédent de $-1$ par $f(x) = 4x - 9$.", [["$f(x) = 4x - 9$", [["Résoudre $4x - 9 = -1$", true], [r`Calculer $4 \times (-1) - 9$`, false, "Ça, c'est l'**image** de $-1$."]], "Par où commencer ?"], ["$4x - 9 = -1$", [["$4x = 8$", true], ["$4x = -10$", false, "On ajoute 9 : $-1 + 9$."]], "Isole."]], "$x = 2$", "")) },
  ]),
];
export const defi = [
  E("**Défi.**", null, choix("Quels sont les antécédents de 9 par $f(x) = (x - 1)^2$ ?", ["−2 et 4", "4 seulement", "−4 et 2", "64"], 0, "$x - 1 = 3$ ou $x - 1 = -3$.", { 1: "Et si $x - 1 = -3$ ?", 3: "Ça, c'est l'image de 9." })),
  E("**Défi.**", null, nombre(r`$f(x) = \dfrac{x+1}{x-2}$. Quel est l'antécédent de 2 ?`, 5, "$x + 1 = 2(x - 2)$, soit $x + 1 = 2x - 4$, donc $x = 5$.", { i: "Produit en croix." })),
];
export const fiche = {
  idee: "Une fonction transforme un nombre en un autre. Ce qui entre est l'antécédent, ce qui sort est l'image.",
  cours: [["Vocabulaire", "$f(3) = 7$ : 7 est l'image de 3, et 3 est un antécédent de 7."], ["Combien ?", "Un nombre a une seule image. Un nombre peut avoir zéro, un ou plusieurs antécédents."]],
  methodes: [["Lire une image sur la courbe", ["Pars de l'axe horizontal.", "Rejoins la courbe.", "Lis sur l'axe vertical."], "$f(-1)$ : on part de $-1$, on lit 3."], ["Lire des antécédents", ["Pars de l'axe vertical.", "Trace une ligne horizontale.", "Relève **tous** les points de la courbe, et lis en bas."], "Antécédents de 1 : $-2$, 1 et 3."], ["Par le calcul", ["Image : remplace $x$ par le nombre.", "Antécédent : résous $f(x) = $ le nombre."], "$3x - 4 = 11$ donne $x = 5$."]],
  pieges: [["Confondre les axes.", "Image : on part du bas. Antécédent : on part de la gauche."], ["Donner un seul antécédent.", "La ligne horizontale peut toucher la courbe plusieurs fois."], [r`$f(-3)$ avec $f(x) = x^2$ : $-9$.`, "$(-3)^2 = 9$ : mets des parenthèses."]],
  test: [["$f(x) = 5x - 2$ : image de 3 ?", "13"], ["Même fonction : antécédent de 8 ?", "$5x - 2 = 8$, $x = 2$"], ["$f(4) = 0$ : complète. 4 est … de 0.", "un antécédent"]],
};
export const cartes = [
  formule("$f(3) = 7$ : qui est l'image, qui est l'antécédent ?", "7 est l'image de 3\n3 est un antécédent de 7"),
  methode("Lire une image sur une courbe", ["Je pars de l'axe horizontal", "Je rejoins la courbe", "Je lis sur l'axe vertical"]),
  methode("Lire des antécédents sur une courbe", ["Je pars de l'axe vertical", "Je trace une ligne horizontale", "Je relève tous les points et je lis en bas"]),
  formule("Trouver un antécédent de 11 par le calcul", "Je résous l'équation $f(x) = 11$"),
  formule("Combien d'images ? Combien d'antécédents ?", "Une seule image\nZéro, un ou plusieurs antécédents"),
];
export const retenir = ["**Image** : on part de l'axe horizontal. Il y en a une seule.", "**Antécédents** : on part de l'axe vertical. Zéro, un ou plusieurs.", "Par le calcul : pour l'image, on remplace ; pour l'antécédent, on résout."];
export const labo = ante();
