import { r, E, choix, nombre, but, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { V, G, O, TRAIT, lin, plus, fleche } from "./outils.js";


const eq = (a, b, c) => `${a ? lin(a, 0) : ""} ${b ? (a ? plus(b, "y") : lin(b, 0, "y")) : ""} ${plus(c)} = 0`;
const droite = (d, a, b, c, col = V) => { if (b) d.courbe((x) => (-c - a * x) / b, col); else if (a) d.seg(-c / a, -20, -c / a, 20, col, { "stroke-width": 2.5 }); };
const glisse = ["repere", { x: [-6, 6], y: [-5, 5], h: 285, init: { t: 1 }, curseurs: { t: { nom: "Nombre de pas", min: -2, max: 2 } }, courbes: [{ f: (x) => (x + 1) / 2, c: TRAIT }], plus: (d, s) => { fleche(d, -5, 2, -3, 3, O, "u"); if (s.t) fleche(d, -1, 0, -1 + 2 * s.t, s.t, O); d.pt(-1, 0, "A", V); d.pt(-1 + 2 * s.t, s.t, "", G); }, lecture: (s) => `On arrive en $(${-1 + 2 * s.t}\\,;${s.t})$` }];
const regle = ["repere", { x: [-6, 6], y: [-5, 5], h: 285, init: { a: 1, b: -2, c: 2 }, curseurs: { a: { nom: "$a$", min: -3, max: 3 }, b: { nom: "$b$", min: -3, max: 3 }, c: { nom: "$c$", min: -6, max: 6 } }, plus: (d, s) => { droite(d, s.a, s.b, s.c); if (s.a || s.b) fleche(d, 0, 0, -s.b, s.a, O, "u"); }, lecture: (s) => s.a || s.b ? `$${eq(s.a, s.b, s.c)}$, avec $\\vec u(${-s.b || 0}\\,;${s.a})$` : "Il faut $a$ ou $b$ non nul" }];
const surDr = ["repere", { x: [-3, 8], y: [-3, 5], h: 260, courbes: [{ f: (x) => (6 - x) / 2 }], points: [{ nom: "M", x: 1, y: 1 }], lecture: (s) => { const v = s.M.x + 2 * s.M.y - 6; return `$${s.M.x} + 2 \\times ${s.M.y < 0 ? `(${s.M.y})` : s.M.y} - 6 = ${v}$${v ? "" : " : **sur la droite**"}`; } }];

export const intro = {
  pourquoi: "L'équation $y = mx + p$ a un défaut : elle ne marche pas pour les droites verticales. Il existe une autre écriture, valable pour **toutes** les droites, qui se lit très bien avec les vecteurs.",
  savoir: ["utiliser un vecteur directeur ;", "tester si un point est sur une droite ;", "écrire l'équation d'une droite avec un point et un vecteur."],
  avant: [r`Deux vecteurs sont colinéaires quand $xy' - x'y = 0$.`, r`$\overrightarrow{AB}(x_B - x_A\,;y_B - y_A)$`],
};
export const etapes = [
  ...partie("1. La direction d'une droite", [
    { titre: "Un pas, deux pas", ...E(r`On part de $A$ et on avance avec $\vec u(2\,;1)$ : un pas, deux pas, ou à reculons.`, glisse, choix("Où arrive-t-on toujours ?", ["Sur la droite", "Au-dessus de la droite", "Au même point"], 0, r`$\vec u$ donne la **direction** de la droite. On l'appelle un **vecteur directeur**.`)) },
    cours("Vecteur directeur", r`Un vecteur directeur d'une droite est un vecteur non nul qui a la même direction qu'elle.` + "\n\n" + r`Si $A$ et $B$ sont deux points de la droite, $\overrightarrow{AB}$ convient.` + "\n\n" + r`Il y en a une infinité : si $\vec u(2\,;1)$ convient, $(4\,;2)$ et $(-2\,;-1)$ aussi. Ils sont tous colinéaires.` + "\n\nLa droite $y = mx + p$ a pour vecteur directeur $(1\\,;m)$ : on avance de 1, on monte de $m$."),
    { titre: "À toi", ...E(r`Une droite passe par $A(1\,;4)$ et $B(3\,;1)$.`, null, tri("Ces vecteurs dirigent-ils la droite $(AB)$ ?", ["Oui", "Non"], [["$(2\\,;-3)$", 0], ["$(-2\\,;3)$", 0], ["$(2\\,;3)$", 1], ["$(4\\,;-6)$", 0], ["$(3\\,;1)$", 1]], r`$\overrightarrow{AB}(2\,;-3)$, et tous ses multiples. $(3\,;1)$ est la position de $B$, pas une direction.`)) },
  ]),
  ...partie("2. L'équation cartésienne", [
    { titre: "Zéro, et c'est dessus", ...E(r`Voici la droite d'équation $x + 2y - 6 = 0$. Pour tester un point, on remplace $x$ et $y$ par ses coordonnées.`, surDr, but("Amène M sur la droite.", (s) => s.M.x + 2 * s.M.y === 6, { M: { x: 2, y: 2 } }, "Le calcul donne 0 exactement quand le point est sur la droite.")) },
    cours("La forme générale", r`Toute droite a une équation de la forme :` + "\n\n$$ax + by + c = 0$$\n\n" + r`On l'appelle **équation cartésienne**, du nom de Descartes. $a$ et $b$ ne sont pas nuls tous les deux.` + "\n\n" + r`Un vecteur directeur se lit dedans : $\vec u(-b\,;a)$.` + "\n\n" + r`Exemple : $3x + 2y - 7 = 0$ a pour vecteur directeur $(-2\,;3)$.`),
    { titre: "Lire la direction", ...E("Change $a$, $b$ et $c$, et compare avec les coordonnées de la flèche.", regle, but(r`Obtiens une droite **verticale**.`, (s) => s.b === 0 && s.a !== 0, { a: 1, b: 0, c: 2 }, "Avec $b = 0$, il ne reste que $x$. Par exemple $x + 2 = 0$, c'est-à-dire $x = -2$.", r`La flèche $(-b\,;a)$ doit être verticale : son premier nombre est nul.`)) },
    { titre: "À toi", ...E(r`La droite a pour équation $5x - 3y + 1 = 0$.`, null, choix("Lequel est un vecteur directeur ?", ["$(3\\,;5)$", "$(5\\,;-3)$", "$(-3\\,;5)$"], 0, "$a = 5$ et $b = -3$, donc $-b = 3$ : $(3\\,;5)$.", { 1: "On échange les places, et on change un signe.", 2: "$-b = -(-3) = 3$." })) },
  ]),
  ...partie("3. Trouver l'équation", [
    exemple("Avec un point et un vecteur", r`La droite passe par $A(2\,;1)$ et a pour vecteur directeur $\vec u(3\,;4)$.`, [[r`$\vec u(-b\,;a)$ donc $a = 4$ et $b = -3$`, "On lit à l'envers : $-b = 3$ et $a = 4$."], ["$4x - 3y + c = 0$", "Il manque $c$."], [r`$4 \times 2 - 3 \times 1 + c = 0$`, "$A$ est sur la droite : ses coordonnées donnent 0."], ["$c = -5$", "Car $8 - 3 = 5$."], ["$4x - 3y - 5 = 0$", r`On vérifie en faisant un pas : $(2 + 3\,;1 + 4) = (5\,;5)$ et $20 - 15 - 5 = 0$.`]]),
    { titre: "À toi", ...E(r`La droite passe par $A(1\,;3)$ et a pour vecteur directeur $\vec u(2\,;5)$.`, null, pas("Trouve une équation.", [[r`$\vec u(2\,;5) = (-b\,;a)$`, [["$a = 5$ et $b = -2$", true], ["$a = 2$ et $b = 5$", false, "$a$ est le second nombre, et $-b$ le premier."]], "Lis $a$ et $b$."], ["$5x - 2y + c = 0$, avec $A(1\\,;3)$", [["$5 - 6 + c = 0$, donc $c = 1$", true], ["$5 - 6 + c = 0$, donc $c = -1$", false, "$-1 + c = 0$ donne $c = 1$."]], "Trouve $c$."]], "$5x - 2y + 1 = 0$", "")) },
    { titre: "Avec deux points", ...E(r`On commence par calculer $\overrightarrow{AB}$ : c'est un vecteur directeur, et on retombe sur la méthode précédente.`, null, choix("$A(0\\,;2)$ et $B(3\\,;3)$. Quelle équation convient ?", ["$x - 3y + 6 = 0$", "$3x - y + 2 = 0$", "$x + 3y - 6 = 0$"], 0, r`On teste les deux points. $A$ : $0 - 6 + 6 = 0$. $B$ : $3 - 9 + 6 = 0$. Les autres échouent en $B$.`)) },
  ]),
  ...partie("4. Passer d'une forme à l'autre", [
    exemple("Isoler $y$", "Écrire $4x - 2y + 6 = 0$ sous la forme $y = mx + p$.", [["$-2y = -4x - 6$", "On garde les $y$ à gauche."], ["$y = 2x + 3$", "On divise tout par $-2$."], ["Pente 2, ordonnée à l'origine 3", "Si $b = 0$, c'est impossible : la droite est verticale."]]),
    { titre: "Parallèles ?", ...E("On compare les vecteurs directeurs, ou les pentes.", null, choix("$2x + y - 1 = 0$ et $4x + 2y + 5 = 0$ sont-elles parallèles ?", ["Oui", "Non"], 0, r`Vecteurs directeurs : $(-1\,;2)$ et $(-2\,;4)$. Le second est le double du premier.`)) },
  ]),
];
export const defi = [E("**Défi.** Des droites parallèles peuvent s'écrire avec les mêmes $a$ et $b$.", null, nombre("La parallèle à $3x + 2y - 7 = 0$ passant par $(2\\,;-1)$ s'écrit $3x + 2y + c = 0$. Combien vaut $c$ ?", -4, "$3 \\times 2 + 2 \\times (-1) + c = 0$, donc $4 + c = 0$ et $c = -4$."))];
export const fiche = {
  idee: "$ax + by + c = 0$ décrit toutes les droites. On y lit une direction : $(-b\\,;a)$.",
  cours: [["Vecteur directeur", r`Un vecteur non nul qui a la direction de la droite, par exemple $\overrightarrow{AB}$.`], ["Équation cartésienne", "$ax + by + c = 0$, avec $a$ et $b$ non nuls tous les deux à la fois."], ["Lien", r`$\vec u(-b\,;a)$ est un vecteur directeur.`], ["Avec $y = mx + p$", r`$\vec u(1\,;m)$ est un vecteur directeur.`]],
  methodes: [["Trouver une équation", [r`Prends un vecteur directeur $\vec u$, ou calcule $\overrightarrow{AB}$.`, r`Lis $a$ et $b$ : $\vec u(-b\,;a)$.`, "Remplace avec un point pour trouver $c$."], r`$A(2\,;1)$, $\vec u(3\,;4)$ : $4x - 3y - 5 = 0$`], ["Tracer la droite", ["Choisis deux valeurs de $x$ et calcule $y$.", "Place les deux points et relie."], ""]],
  pieges: [["Lire $(a\\,;b)$ comme vecteur directeur.", r`C'est $(-b\,;a)$. $(a\,;b)$ est perpendiculaire à la droite.`], ["Croire qu'il n'y a qu'une équation.", "On peut tout multiplier par un même nombre non nul : c'est la même droite."], ["Oublier le signe : $b = -3$ donne $-b = 3$.", ""]],
  test: [["Vecteur directeur de $x - 4y + 2 = 0$ ?", "$(4\\,;1)$"], ["$(1\\,;1)$ est-il sur $2x + 3y - 5 = 0$ ?", "Oui : $2 + 3 - 5 = 0$."], ["Vecteur directeur de $y = 3x - 1$ ?", "$(1\\,;3)$"]],
};
fiche.pieges[2] = ["$b = -3$, donc $-b = -3$.", "$-b = 3$ : moins par moins donne plus."];
export const cartes = [
  formule("Vecteur directeur de $ax + by + c = 0$", r`$\vec u(-b\,;a)$`),
  formule("Vecteur directeur de $y = mx + p$", r`$\vec u(1\,;m)$`),
  formule("Comment tester si un point est sur la droite $ax + by + c = 0$ ?", "Je remplace $x$ et $y$ par ses coordonnées : je dois trouver 0"),
  methode("Trouver une équation avec un point et un vecteur directeur", [r`Je lis $a$ et $b$ dans $\vec u(-b\,;a)$`, "J'écris $ax + by + c = 0$", "Je remplace avec le point pour trouver $c$"]),
];
export const retenir = [r`$ax + by + c = 0$ a pour vecteur directeur $(-b\,;a)$.`, "Un point est sur la droite quand le calcul donne 0.", "Pour trouver $c$, on remplace avec un point de la droite."];
export const labo = regle;
