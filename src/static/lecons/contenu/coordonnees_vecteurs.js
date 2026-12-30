import { r, E, choix, nombre, but, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, fleche, trajet } from "./outils.js";


const co = (a, b) => r`\begin{pmatrix} ${fr(a)} \\ ${fr(b)} \end{pmatrix}`, par = (v) => (v < 0 ? `(${v})` : v);
const lit = ["repere", { x: [-5, 6], y: [-4, 5], h: 280, points: [{ nom: "v", x: 3, y: 2, etiq: "" }], avant: (d, s) => { d.seg(0, 0, s.v.x, 0, G, { "stroke-width": 4 }); d.seg(s.v.x, 0, s.v.x, s.v.y, B, { "stroke-width": 4 }); fleche(d, 0, 0, s.v.x, s.v.y, O); }, lecture: (s) => `$\\vec u${co(s.v.x, s.v.y)}$ : ${trajet(s.v.x, s.v.y)}` }];
const ab = (p = {}) => ["repere", { x: [-5, 6], y: [-4, 5], h: 280, points: [{ nom: "A", x: -2, y: 1, c: V }, { nom: "B", x: 3, y: 3 }], avant: (d, s) => { d.seg(s.A.x, s.A.y, s.B.x, s.A.y, G, { "stroke-dasharray": "4 4" }); d.seg(s.B.x, s.A.y, s.B.x, s.B.y, B, { "stroke-dasharray": "4 4" }); fleche(d, s.A.x, s.A.y, s.B.x, s.B.y, O); }, lecture: (s) => r`$x$ : $${s.B.x} - ${par(s.A.x)} = ${s.B.x - s.A.x}$ et $y$ : $${s.B.y} - ${par(s.A.y)} = ${s.B.y - s.A.y}$` + "<br>" + r`$\overrightarrow{AB}${co(s.B.x - s.A.x, s.B.y - s.A.y)}$`, ...p }];
const add = ["repere", { x: [-2, 9], y: [-3, 6], h: 280, points: [{ nom: "u", x: 4, y: 1, etiq: "", c: V }, { nom: "v", x: 1, y: 3, etiq: "", c: B }], avant: (d, s) => { fleche(d, 0, 0, s.u.x, s.u.y, V, "u"); fleche(d, 0, 0, s.v.x, s.v.y, B, "v"); d.seg(s.u.x, s.u.y, s.u.x + s.v.x, s.u.y + s.v.y, B, { "stroke-dasharray": "5 4" }); fleche(d, 0, 0, s.u.x + s.v.x, s.u.y + s.v.y, O); }, lecture: (s) => r`$\vec u${co(s.u.x, s.u.y)} + \vec v${co(s.v.x, s.v.y)} = ${co(s.u.x + s.v.x, s.u.y + s.v.y)}$` }];

export const intro = {
  pourquoi: "Dans un jeu vidéo, l'ordinateur ne voit pas de flèches : il ne connaît que des nombres. « 3 à droite et 2 en haut » devient tout simplement (3 ; 2). Avec ces deux nombres, tous les calculs sur les vecteurs deviennent faciles.",
  savoir: ["lire et calculer les coordonnées d'un vecteur ;", "additionner et multiplier avec les coordonnées ;", "calculer une longueur, la norme."],
  avant: ["Un vecteur est un déplacement.", "Lire les coordonnées d'un point : d'abord horizontalement, puis verticalement.", "Pythagore : dans un triangle rectangle, le carré du grand côté est la somme des deux autres carrés."],
};
export const etapes = [
  ...partie("1. Deux nombres pour un déplacement", [
    { titre: "Lire une flèche", ...E("Déplace le bout de la flèche. Vert : le déplacement horizontal. Bleu : le déplacement vertical.", lit, but(r`Fabrique le vecteur $\vec u\begin{pmatrix} -2 \\ 4 \end{pmatrix}$.`, (s) => s.v.x === -2 && s.v.y === 4, { v: { x: -2, y: 4 } }, "2 vers la gauche et 4 vers le haut.", "Le nombre du haut, c'est l'horizontal. Négatif : vers la gauche.")) },
    cours("La notation", r`On écrit les deux nombres l'un au-dessus de l'autre : $\vec u\begin{pmatrix} 3 \\ 2 \end{pmatrix}$, ou sur une ligne : $\vec u(3\,;2)$.` + "\n\nEn haut : l'horizontal (positif vers la droite).\n\nEn bas : le vertical (positif vers le haut).\n\nDeux vecteurs sont égaux quand ils ont les **mêmes coordonnées**."),
    { titre: "Lire sans partir de l'origine", ...E("Une flèche va du point $(2\\,;1)$ au point $(6\\,;4)$.", null, choix("Quelles sont ses coordonnées ?", [r`$\begin{pmatrix} 4 \\ 3 \end{pmatrix}$`, r`$\begin{pmatrix} 6 \\ 4 \end{pmatrix}$`, r`$\begin{pmatrix} 8 \\ 5 \end{pmatrix}$`], 0, "De 2 à 6 : 4 vers la droite. De 1 à 4 : 3 vers le haut.", { 1: "Ça, c'est l'arrivée. On cherche le déplacement." })) },
  ]),
  ...partie("2. Avec deux points", [
    { titre: "Arrivée moins départ", ...E("Déplace A et B et regarde le calcul.", ab(), choix("Comment trouve-t-on les coordonnées du vecteur ?", ["Coordonnées de B moins celles de A", "Coordonnées de A moins celles de B", "On additionne les coordonnées"], 0, "Pour savoir de combien on a avancé : là où on **arrive**, moins là où on était au **départ**.")) },
    cours("La formule", r`$$\overrightarrow{AB}\begin{pmatrix} x_B - x_A \\ y_B - y_A \end{pmatrix}$$` + "\n\n" + r`$x_B$ se lit « x de B » : c'est la première coordonnée de $B$.`),
    exemple("Fait ensemble", "$A(5\\,;-1)$ et $B(2\\,;3)$.", [["$x_B - x_A = 2 - 5 = -3$", "On recule de 3."], ["$y_B - y_A = 3 - (-1) = 4$", "Moins un négatif : on ajoute. On monte de 4."], [r`$\overrightarrow{AB}\begin{pmatrix} -3 \\ 4 \end{pmatrix}$`, "On vérifie en partant de A : $5 - 3 = 2$ et $-1 + 4 = 3$. On arrive bien en B."]]),
    { titre: "À toi", ...E("$C(-2\\,;4)$ et $D(3\\,;1)$.", null, choix(r`Quelles sont les coordonnées de $\overrightarrow{CD}$ ?`, [r`$\begin{pmatrix} 5 \\ -3 \end{pmatrix}$`, r`$\begin{pmatrix} -5 \\ 3 \end{pmatrix}$`, r`$\begin{pmatrix} 1 \\ 5 \end{pmatrix}$`], 0, "$3 - (-2) = 5$ et $1 - 4 = -3$.", { 1: "Tu as fait départ moins arrivée.", 2: "On soustrait, on n'additionne pas." })) },
    { titre: "Trouver un quatrième sommet", ...E(r`$A(0\,;0)$, $B(4\,;1)$, $C(6\,;4)$. On veut que $ABCD$ soit un parallélogramme, donc $\overrightarrow{AD} = \overrightarrow{BC}$.`, null, choix("Quelles sont les coordonnées de $D$ ?", ["$(2\\,;3)$", "$(10\\,;5)$", "$(-2\\,;-3)$"], 0, r`$\overrightarrow{BC}\begin{pmatrix} 2 \\ 3 \end{pmatrix}$. En partant de $A(0\,;0)$, on arrive en $(2\,;3)$.`)) },
  ]),
  ...partie("3. Calculer", [
    { titre: "Additionner", ...E("Violet plus bleu donne orange. Déplace les flèches.", add, choix("Comment additionne-t-on deux vecteurs avec leurs coordonnées ?", ["On additionne les premières ensemble, les secondes ensemble", "On additionne tout", "On multiplie"], 0, "Avancer de 4 puis de 1, c'est avancer de 5. Et on fait pareil verticalement.")) },
    cours("Multiplier par un nombre", r`Trois fois « 2 à droite et 1 en haut », c'est « 6 à droite et 3 en haut » :` + "\n\n" + r`$$3 \times \begin{pmatrix} 2 \\ 1 \end{pmatrix} = \begin{pmatrix} 6 \\ 3 \end{pmatrix}$$` + "\n\nOn multiplie **les deux** coordonnées."),
    { titre: "À toi", ...E(r`$\vec u\begin{pmatrix} 3 \\ -1 \end{pmatrix}$ et $\vec v\begin{pmatrix} 2 \\ 5 \end{pmatrix}$.`, null, pas(r`Calcule $2\vec u - \vec v$.`, [[r`$2\vec u$`, [[r`$\begin{pmatrix} 6 \\ -2 \end{pmatrix}$`, true], [r`$\begin{pmatrix} 6 \\ -1 \end{pmatrix}$`, false, "On multiplie les deux coordonnées."]], "Multiplie."], [r`$\begin{pmatrix} 6 \\ -2 \end{pmatrix} - \begin{pmatrix} 2 \\ 5 \end{pmatrix}$`, [[r`$\begin{pmatrix} 4 \\ -7 \end{pmatrix}$`, true], [r`$\begin{pmatrix} 4 \\ 3 \end{pmatrix}$`, false, "$-2 - 5 = -7$."]], "Soustrais."]], r`$2\vec u - \vec v$ a pour coordonnées $(4\,;-7)$.`, "")) },
  ]),
  ...partie("4. La norme", [
    cours("La longueur d'une flèche", r`La longueur de $\vec u$ s'appelle sa **norme** et se note $\|\vec u\|$.` + "\n\nLes déplacements horizontal et vertical forment un angle droit avec la flèche pour grand côté. Pythagore donne :\n\n" + r`$$\|\vec u\| = \sqrt{x^2 + y^2}$$` + "\n\nIl faut un repère **orthonormé** : axes perpendiculaires et même unité.", lit),
    { titre: "À toi", ...E(r`$\vec u\begin{pmatrix} -3 \\ 4 \end{pmatrix}$`, null, nombre(r`Combien vaut $\|\vec u\|$ ?`, 5, r`$\sqrt{(-3)^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5$.`, { i: "Le carré de $-3$ est 9." })) },
  ]),
];
export const defi = [E(r`**Défi.** $A(1\,;2)$ et $B(4\,;3)$. On cherche $M(x\,;y)$ tel que $\overrightarrow{AM} = 3\overrightarrow{AB}$.`, null, choix("Quelles sont les coordonnées de $M$ ?", ["$(10\\,;5)$", "$(9\\,;3)$", "$(12\\,;9)$"], 0, r`$3\overrightarrow{AB}\begin{pmatrix} 9 \\ 3 \end{pmatrix}$, et on part de $A$ : $1 + 9 = 10$, $2 + 3 = 5$.`, { 1: "Ça, c'est le vecteur. Il faut partir de $A$." }))];
export const fiche = {
  idee: "Les coordonnées d'un vecteur disent de combien on avance et de combien on monte.",
  cours: [["Avec deux points", r`$$\overrightarrow{AB}\begin{pmatrix} x_B - x_A \\ y_B - y_A \end{pmatrix}$$`], ["Somme", r`$\begin{pmatrix} x \\ y \end{pmatrix} + \begin{pmatrix} x' \\ y' \end{pmatrix} = \begin{pmatrix} x + x' \\ y + y' \end{pmatrix}$`], ["Produit par $k$", r`$k\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} kx \\ ky \end{pmatrix}$`], ["Norme (repère orthonormé)", r`$\|\vec u\| = \sqrt{x^2 + y^2}$`]],
  methodes: [["Trouver le quatrième sommet d'un parallélogramme $ABCD$", [r`Écris $\overrightarrow{AD} = \overrightarrow{BC}$.`, r`Calcule $\overrightarrow{BC}$.`, "Pars de $A$ et ajoute ce déplacement."], r`$A(0\,;0)$, $\overrightarrow{BC}(2\,;3)$ : $D(2\,;3)$`]],
  pieges: [["Départ moins arrivée.", "C'est **arrivée moins départ**."], ["$3 - (-1) = 2$", "$3 + 1 = 4$"], ["Confondre un point et un vecteur.", "Un point est une position. Un vecteur est un déplacement."]],
  test: [[r`$A(1\,;1)$, $B(4\,;-1)$ : $\overrightarrow{AB}$ ?`, r`$(3\,;-2)$`], [r`$-2\begin{pmatrix} 1 \\ -5 \end{pmatrix}$ ?`, r`$\begin{pmatrix} -2 \\ 10 \end{pmatrix}$`], [r`Norme de $(6\,;8)$ ?`, "10"]],
};
export const cartes = [
  formule(r`Coordonnées de $\overrightarrow{AB}$`, r`$(x_B - x_A\,;y_B - y_A)$` + "\nArrivée moins départ"),
  formule(r`Norme de $\vec u(x\,;y)$`, r`$\sqrt{x^2 + y^2}$`),
  formule(r`Coordonnées de $\vec u + \vec v$ et de $k\vec u$`, r`$(x + x'\,;y + y')$` + "\n" + r`$(kx\,;ky)$`),
  methode("Trouver $D$ pour que $ABCD$ soit un parallélogramme", [r`J'écris $\overrightarrow{AD} = \overrightarrow{BC}$`, r`Je calcule $\overrightarrow{BC}$`, "Je pars de $A$ et j'ajoute"]),
];
export const retenir = [r`$\overrightarrow{AB}(x_B - x_A\,;y_B - y_A)$ : arrivée moins départ.`, "On additionne et on multiplie coordonnée par coordonnée.", r`$\|\vec u\| = \sqrt{x^2 + y^2}$`];
export const labo = ab();
