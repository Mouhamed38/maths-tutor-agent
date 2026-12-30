import { r, E, choix, nombre, but, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, TRAIT, ENCRE, plus } from "./outils.js";


const n = (v) => (v < 0 ? `(${v})` : v);
const dist = ["repere", { x: [-4, 7], y: [-3, 6], h: 280, points: [{ nom: "A", x: -1, y: 1, c: V }, { nom: "B", x: 4, y: 3 }], avant: (d, s) => { const { A, B: b } = s; d.seg(A.x, A.y, b.x, A.y, G, { "stroke-width": 3 }); d.seg(b.x, A.y, b.x, b.y, B, { "stroke-width": 3 }); d.seg(A.x, A.y, b.x, b.y, O, { "stroke-width": 3 }); }, lecture: (s) => { const a = Math.abs(s.B.x - s.A.x), b = Math.abs(s.B.y - s.A.y), c = a * a + b * b, q = Math.sqrt(c); return `$AB^2 = ${a}^2 + ${b}^2 = ${c}$, donc $AB ${Number.isInteger(q) ? `= ${q}` : `= \\sqrt{${c}} \\approx ${fr(q)}`}$`; } }];
const mil = ["repere", { x: [-5, 7], y: [-4, 6], h: 285, points: [{ nom: "A", x: -2, y: 1, c: V, }, { nom: "B", x: 4, y: 3, c: B }, { nom: "M", x: 0, y: 4 }], avant: (d, s) => { d.seg(s.A.x, s.A.y, s.B.x, s.B.y, TRAIT); }, lecture: (s) => `$A(${s.A.x}\\,;${s.A.y})$, $B(${s.B.x}\\,;${s.B.y})$, $M(${s.M.x}\\,;${s.M.y})$` }];
const quadri = ["repere", { x: [-2, 8], y: [-2, 7], h: 285, plus: (d) => { d.poly([[0, 1], [4, 0], [6, 4], [2, 5]], "rgba(154,143,255,.15)", { stroke: V, "stroke-width": 2 }); d.seg(0, 1, 6, 4, O, { "stroke-dasharray": "5 4" }); d.seg(4, 0, 2, 5, B, { "stroke-dasharray": "5 4" }); d.pt(0, 1, "A", ENCRE); d.pt(4, 0, "B", ENCRE); d.pt(6, 4, "C", ENCRE); d.pt(2, 5, "D", ENCRE); } }];

export const intro = {
  pourquoi: "Sur une carte, deux amis veulent se retrouver à mi-chemin. Où est le milieu ? Et quelle distance vont-ils parcourir ? Avec les coordonnées des deux points, deux petites formules répondent.",
  savoir: ["calculer la distance entre deux points ;", "calculer les coordonnées d'un milieu ;", "prouver la nature d'une figure."],
  avant: ["Pythagore : dans un triangle rectangle, le carré du grand côté est la somme des deux autres carrés.", "Lire les coordonnées d'un point."],
};
export const etapes = [
  ...partie("1. La distance", [
    { titre: "Un triangle rectangle caché", ...E("Pour aller de A à B, on avance (vert) puis on monte (bleu). Déplace les points.", dist, choix("Quel théorème donne la longueur orange ?", ["Pythagore", "Thalès", "Aucun, il faut mesurer"], 0, "Vert et bleu forment un angle droit. Orange est le grand côté, l'hypoténuse.")) },
    cours("La formule", r`Dans un repère orthonormé (axes perpendiculaires, même unité) :` + "\n\n" + r`$$AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$$` + "\n\nOn lit : racine de « différence des $x$ au carré, plus différence des $y$ au carré ». C'est juste Pythagore."),
    exemple("Fait ensemble", "$A(1\\,;2)$ et $B(7\\,;10)$.", [["$7 - 1 = 6$ et $10 - 2 = 8$", "Les deux déplacements."], [r`$6^2 + 8^2 = 36 + 64 = 100$`, "On met au carré et on ajoute."], [r`$AB = \sqrt{100} = 10$`, "On n'oublie pas la racine."]]),
    { titre: "À toi", ...E("$C(-2\\,;3)$ et $D(1\\,;-1)$.", null, nombre("Calcule $CD$.", 5, r`$1 - (-2) = 3$ et $-1 - 3 = -4$. $\sqrt{9 + 16} = 5$.`, { i: "Le carré de $-4$ est 16." })) },
    { titre: "Garder la valeur exacte", ...E("$E(0\\,;0)$ et $F(2\\,;4)$.", null, choix("Combien vaut $EF$ ?", [r`$\sqrt{20}$`, "$20$", "$6$", r`$\sqrt 6$`], 0, r`$2^2 + 4^2 = 20$. On laisse $\sqrt{20}$, ou $2\sqrt 5$. C'est environ 4,47.`, { 1: "C'est $EF^2$.", 2: r`$\sqrt{4 + 16}$ n'est pas $2 + 4$.` })) },
  ]),
  ...partie("2. Le milieu", [
    { titre: "Juste entre les deux", ...E("Le milieu de deux nombres, c'est leur **moyenne**. Entre 2 et 8, c'est 5.", mil, but("Place $M$ au milieu de $[AB]$.", (s) => 2 * s.M.x === s.A.x + s.B.x && 2 * s.M.y === s.A.y + s.B.y, { M: { x: 1, y: 2 } }, r`Pour $A(-2\,;1)$ et $B(4\,;3)$ : la moyenne des $x$ est 1, celle des $y$ est 2.`, "Fais la moyenne des $x$, puis la moyenne des $y$.")) },
    cours("La formule", r`$$M\left(\dfrac{x_A + x_B}{2}\,;\dfrac{y_A + y_B}{2}\right)$$` + "\n\nOn **additionne** et on divise par 2 : c'est une moyenne.\n\nÀ ne pas confondre avec le vecteur ou la distance, où l'on **soustrait**."),
    { titre: "À toi", ...E("$A(-3\\,;4)$ et $B(5\\,;1)$.", null, choix("Quel est le milieu de $[AB]$ ?", ["$(1\\,;2,5)$", "$(4\\,;-1,5)$", "$(2\\,;5)$"], 0, r`$\dfrac{-3 + 5}{2} = 1$ et $\dfrac{4 + 1}{2} = 2,5$.`, { 1: "Tu as soustrait.", 2: "Il faut diviser par 2." })) },
    { titre: "Le problème à l'envers", ...E("$M(2\\,;1)$ est le milieu de $[AB]$, et $A(-1\\,;3)$. Le trajet de $A$ à $M$ est le même que celui de $M$ à $B$.", null, choix("Quelles sont les coordonnées de $B$ ?", ["$(5\\,;-1)$", "$(0,5\\,;2)$", "$(3\\,;-2)$"], 0, "De $A$ à $M$ : 3 à droite et 2 en bas. On recommence à partir de $M$ : $(5\\,;-1)$.", { 1: "Ça, c'est le milieu de $[AM]$." })) },
  ]),
  ...partie("3. Reconnaître une figure", [
    cours("Les preuves classiques", "**Parallélogramme** : les diagonales ont le **même milieu**.\n\n**Rectangle** : parallélogramme dont les diagonales ont la même longueur.\n\n**Losange** : parallélogramme avec deux côtés voisins égaux.\n\n**Triangle isocèle** : deux côtés égaux.\n\n**Triangle rectangle** : réciproque de Pythagore."),
    { titre: "Un quadrilatère", ...E("$A(0\\,;1)$, $B(4\\,;0)$, $C(6\\,;4)$, $D(2\\,;5)$. Les diagonales sont $[AC]$ et $[BD]$.", quadri, pas("$ABCD$ est-il un parallélogramme ?", [["Milieu de $[AC]$", [["$(3\\,;2,5)$", true], ["$(6\\,;3)$", false, "On fait la moyenne."]], "Calcule."], ["Milieu de $[BD]$", [["$(3\\,;2,5)$", true], ["$(1\\,;2,5)$", false, r`$\dfrac{4 + 2}{2} = 3$.`]], "Calcule."], ["Les deux milieux sont les mêmes", [["C'est un parallélogramme", true], ["C'est un carré", false, "Pour un carré, il faudrait aussi des longueurs égales et un angle droit."]], "Conclus."]], "$ABCD$ est un parallélogramme.", "")) },
    { titre: "Un triangle", ...E("Dans un triangle, $AB^2 = 20$, $AC^2 = 5$ et $BC^2 = 25$.", null, choix("Que peut-on conclure ?", ["Il est rectangle en $A$", "Il est rectangle en $B$", "Il est isocèle"], 0, "$20 + 5 = 25$. Le grand côté est $[BC]$, donc l'angle droit est en face : en $A$. Pas besoin de calculer les racines !")) },
  ]),
];
export const defi = [E("**Défi.** Un cercle a pour centre $K(1\\,;2)$ et passe par $A(4\\,;6)$.", null, choix("Le point $P(6\\,;2)$ est-il sur ce cercle ?", ["Oui", "Non, il est à l'intérieur", "Non, il est à l'extérieur"], 0, r`$KA = \sqrt{9 + 16} = 5$ et $KP = \sqrt{25 + 0} = 5$ : même distance au centre.`))];
export const fiche = {
  idee: "La distance vient de Pythagore. Le milieu est une moyenne.",
  cours: [["Distance (repère orthonormé)", r`$$AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$$`], ["Milieu de $[AB]$", r`$$M\left(\dfrac{x_A + x_B}{2}\,;\dfrac{y_A + y_B}{2}\right)$$`]],
  methodes: [["Prouver que $ABCD$ est un parallélogramme", ["Calcule le milieu de $[AC]$.", "Calcule le milieu de $[BD]$.", "Même point : c'est un parallélogramme."], ""], ["Prouver qu'un triangle est rectangle", ["Calcule les trois carrés de longueurs.", "Le plus grand est-il la somme des deux autres ?"], "$25 = 20 + 5$"]],
  pieges: [["Soustraire pour le milieu.", "On **additionne** et on divise par 2."], ["Oublier la racine.", "Le calcul donne $AB^2$."], [r`$\sqrt{36 + 64} = 6 + 8$`, r`$\sqrt{100} = 10$`]],
  test: [["Distance entre $(0\\,;0)$ et $(5\\,;12)$ ?", "13"], ["Milieu de $(2\\,;-4)$ et $(6\\,;0)$ ?", "$(4\\,;-2)$"], ["Diagonales de même milieu et de même longueur ?", "Un rectangle."]],
};
export const cartes = [
  formule("Distance $AB$ avec les coordonnées", r`$\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$`),
  formule("Coordonnées du milieu de $[AB]$", r`$\left(\dfrac{x_A + x_B}{2}\,;\dfrac{y_A + y_B}{2}\right)$` + "\nC'est une moyenne"),
  methode("Prouver que $ABCD$ est un parallélogramme avec des milieux", ["Je calcule le milieu de $[AC]$", "Je calcule le milieu de $[BD]$", "C'est le même : $ABCD$ est un parallélogramme"]),
  methode("Prouver qu'un triangle est rectangle avec des coordonnées", ["Je calcule les carrés des trois longueurs", "J'additionne les deux plus petits", "Si je trouve le plus grand, il est rectangle"]),
];
export const retenir = [r`$AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$ : on soustrait.`, r`Milieu : $\left(\dfrac{x_A + x_B}{2}\,;\dfrac{y_A + y_B}{2}\right)$ : on additionne.`];
export const labo = dist;
