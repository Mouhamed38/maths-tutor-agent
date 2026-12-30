import { r, E, choix, nombre, but, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { V, B, O, ENCRE, fleche } from "./outils.js";


const n = (v) => (v < 0 ? `(${v})` : v);
const aire = (p = {}) => ["repere", { x: [-5, 7], y: [-4, 6], h: 285, points: [{ nom: "u", x: 4, y: 1, etiq: "", c: V }, { nom: "v", x: 1, y: 3, etiq: "" }], avant: (d, s) => { const { u, v } = s, D = u.x * v.y - u.y * v.x; d.poly([[0, 0], [u.x, u.y], [u.x + v.x, u.y + v.y], [v.x, v.y]], D ? "rgba(53,211,153,.2)" : "none"); fleche(d, 0, 0, u.x, u.y, V, "u"); fleche(d, 0, 0, v.x, v.y, O, "v"); }, lecture: (s) => { const { u, v } = s, D = u.x * v.y - u.y * v.x; return r`$\det(\vec u\,;\vec v) = ${n(u.x)} \times ${n(v.y)} - ${n(v.x)} \times ${n(u.y)} = ${D}$` + (D ? "" : " : **colinéaires**"); }, ...p }];
const troisPts = ["repere", { x: [-4, 8], y: [-3, 7], h: 285, points: [{ nom: "C", x: 5, y: 2 }], avant: (d, s) => { fleche(d, -2, -1, 1, 1, V); fleche(d, -2, -1, s.C.x, s.C.y, O); d.pt(-2, -1, "A", ENCRE); d.pt(1, 1, "B", V); }, lecture: (s) => { const a = s.C.x + 2, b = s.C.y + 1, D = 3 * b - 2 * a; return r`$\overrightarrow{AB}(3\,;2)$ et $\overrightarrow{AC}(${a}\,;${b})$ : déterminant $3 \times ${n(b)} - ${n(a)} \times 2 = ${D}$`; } }];

export const intro = {
  pourquoi: "Deux routes sont-elles parallèles ? Trois villes sont-elles alignées ? Sur un dessin, on peut se tromper d'un cheveu. Avec un petit calcul, on est certain de la réponse.",
  savoir: ["calculer le déterminant de deux vecteurs ;", "prouver que des points sont alignés ;", "prouver que des droites sont parallèles."],
  avant: [r`$\overrightarrow{AB}(x_B - x_A\,;y_B - y_A)$`, r`Deux vecteurs sont colinéaires quand l'un est un multiple de l'autre : même direction.`],
};
export const etapes = [
  ...partie("1. Un test pour la même direction", [
    { titre: "Proportionnels ?", ...E(r`$\vec u(2\,;3)$ et $\vec v(6\,;9)$ sont colinéaires : on multiplie les deux coordonnées par 3. Pour un cas moins évident, on se rappelle le **produit en croix**.`, null, tri(r`Ces vecteurs sont-ils colinéaires à $\vec u(2\,;3)$ ?`, ["Oui", "Non"], [["$(4\\,;6)$", 0], ["$(4\\,;5)$", 1], ["$(-2\\,;-3)$", 0], ["$(3\\,;4)$", 1]], r`$(4\,;6)$ : fois 2. $(-2\,;-3)$ : fois $-1$. Pour $(3\,;4)$, il faudrait multiplier par 1,5 en haut et par 1,33 en bas : ce n'est pas le même nombre.`)) },
    cours("Le déterminant", r`Pour $\vec u\begin{pmatrix} x \\ y \end{pmatrix}$ et $\vec v\begin{pmatrix} x' \\ y' \end{pmatrix}$, on calcule un nombre, le **déterminant** :` + "\n\n" + r`$$\det(\vec u\,;\vec v) = \begin{vmatrix} x & x' \\ y & y' \end{vmatrix} = xy' - x'y$$` + "\n\nOn range les vecteurs en colonnes. Puis on multiplie en croix : la diagonale qui **descend**, moins celle qui **monte**."),
    exemple("Fait ensemble", r`$\vec u(4\,;6)$ et $\vec v(10\,;15)$.`, [[r`$\begin{vmatrix} 4 & 10 \\ 6 & 15 \end{vmatrix}$`, "Un vecteur par colonne."], [r`$4 \times 15 - 10 \times 6$`, "Diagonale qui descend, moins diagonale qui monte."], ["$60 - 60 = 0$", "Le déterminant est nul."], [r`$\vec u$ et $\vec v$ sont colinéaires`, "Voici pourquoi c'est utile : 0 veut dire « même direction »."]]),
    { titre: "Le voir", ...E("Le déterminant mesure l'aire du parallélogramme vert (avec un signe). Quand les flèches ont la même direction, le parallélogramme est écrasé.", aire(), but("Déplace la flèche orange pour que le déterminant soit nul, sans l'amener sur $(0\\,;0)$.", (s) => s.u.x * s.v.y === s.u.y * s.v.x && (s.v.x !== 0 || s.v.y !== 0) && (s.u.x !== 0 || s.u.y !== 0), { u: { x: 4, y: 1 }, v: { x: -4, y: -1 } }, r`Déterminant nul : les vecteurs sont **colinéaires**. Et inversement.`, r`Mets-la dans la même direction que $\vec u$, ou à l'opposé.`)) },
    { titre: "À toi", ...E(r`$\vec u(3\,;-2)$ et $\vec v(5\,;1)$.`, null, nombre("Calcule leur déterminant.", 13, r`$3 \times 1 - 5 \times (-2) = 3 + 10 = 13$. Il n'est pas nul : les vecteurs ne sont pas colinéaires.`, { i: "Attention aux deux signes moins." })) },
  ]),
  ...partie("2. Trois points alignés", [
    { titre: "Le bon alignement", ...E("A et B sont fixes. Déplace C et surveille le déterminant.", troisPts, but("Aligne C avec A et B, plus loin que B.", (s) => 3 * (s.C.y + 1) === 2 * (s.C.x + 2) && s.C.x > 1, { C: { x: 4, y: 3 } }, r`Le déterminant de $\overrightarrow{AB}$ et $\overrightarrow{AC}$ vaut 0 : les trois points sont alignés.`, r`$\overrightarrow{AB}$ fait 3 à droite et 2 en haut. Continue à partir de B.`)) },
    exemple("La rédaction", "$A(1\\,;2)$, $B(3\\,;5)$, $C(7\\,;11)$ sont-ils alignés ?", [[r`$\overrightarrow{AB}(2\,;3)$ et $\overrightarrow{AC}(6\,;9)$`, "Deux vecteurs qui partent du même point."], [r`$\det = 2 \times 9 - 6 \times 3 = 0$`, "On calcule le déterminant."], [r`$\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires`, "Car le déterminant est nul."], ["$A$, $B$, $C$ sont alignés", "Car les vecteurs ont le point $A$ en commun."]]),
    { titre: "À toi", ...E("$A(0\\,;1)$, $B(2\\,;4)$ et $C(6\\,;9)$.", null, pas("Sont-ils alignés ?", [["Les vecteurs", [[r`$\overrightarrow{AB}(2\,;3)$ et $\overrightarrow{AC}(6\,;8)$`, true], [r`$\overrightarrow{AB}(2\,;3)$ et $\overrightarrow{AC}(6\,;10)$`, false, "$9 - 1 = 8$."]], "Calcule-les."], ["Le déterminant", [[r`$2 \times 8 - 6 \times 3 = -2$`, true], [r`$2 \times 3 - 6 \times 8 = -42$`, false, "On multiplie en croix."]], "Calcule-le."], ["$-2$", [["Pas alignés", true], ["Presque alignés, donc alignés", false, "Presque ne suffit pas : il faut exactement 0."]], "Conclus."]], "Les points ne sont pas alignés.", "Sur un dessin, on aurait pu s'y tromper !")) },
  ]),
  ...partie("3. Deux droites parallèles", [
    cours("Même idée, quatre points", r`$(AB)$ et $(CD)$ sont **parallèles** quand $\overrightarrow{AB}$ et $\overrightarrow{CD}$ sont colinéaires, donc quand leur déterminant est nul.` + "\n\nSi le déterminant n'est pas nul, les droites se croisent : elles sont **sécantes**."),
    { titre: "À toi", ...E("$A(0\\,;0)$, $B(4\\,;2)$, $C(1\\,;3)$ et $D(7\\,;6)$.", null, choix("Les droites $(AB)$ et $(CD)$ sont-elles parallèles ?", ["Oui, le déterminant vaut 0", "Non, le déterminant vaut 24", "Non, elles n'ont pas la même longueur"], 0, r`$\overrightarrow{AB}(4\,;2)$ et $\overrightarrow{CD}(6\,;3)$ : $4 \times 3 - 6 \times 2 = 0$.`)) },
    { titre: "Trouver une coordonnée", ...E(r`On veut que $\vec u(2\,;5)$ et $\vec v(x\,;15)$ soient colinéaires.`, null, nombre("Combien vaut $x$ ?", 6, r`$2 \times 15 - x \times 5 = 0$ donne $5x = 30$, donc $x = 6$.`, { i: "Écris que le déterminant vaut 0." })) },
  ]),
];
export const defi = [E("**Défi.** Un trapèze a deux côtés parallèles. $A(0\\,;0)$, $B(6\\,;0)$, $C(5\\,;3)$, $D(1\\,;3)$.", null, choix("$ABCD$ est-il un trapèze ? Un parallélogramme ?", ["Un trapèze, pas un parallélogramme", "Un parallélogramme", "Ni l'un ni l'autre"], 0, r`$\overrightarrow{AB}(6\,;0)$ et $\overrightarrow{DC}(4\,;0)$ : colinéaires, mais pas égaux.`))];
export const fiche = {
  idee: "Le déterminant est un test : s'il vaut 0, les deux vecteurs ont la même direction.",
  cours: [["Déterminant", r`$$\det(\vec u\,;\vec v) = \begin{vmatrix} x & x' \\ y & y' \end{vmatrix} = xy' - x'y$$`], ["Colinéarité", r`$\vec u$ et $\vec v$ colinéaires revient à $\det(\vec u\,;\vec v) = 0$.`], ["Alignement", r`$A$, $B$, $C$ alignés : $\det(\overrightarrow{AB}\,;\overrightarrow{AC}) = 0$`], ["Parallélisme", r`$(AB) \parallel (CD)$ : $\det(\overrightarrow{AB}\,;\overrightarrow{CD}) = 0$`]],
  methodes: [["Prouver un alignement", [r`Calcule $\overrightarrow{AB}$ et $\overrightarrow{AC}$.`, "Calcule leur déterminant.", "S'il vaut 0 : colinéaires, donc points alignés."], r`$\overrightarrow{AB}(2\,;3)$, $\overrightarrow{AC}(6\,;9)$ : $2 \times 9 - 6 \times 3 = 0$`]],
  pieges: [["Multiplier $x$ avec $x'$.", "On multiplie **en croix**."], ["Dire « à peu près 0 ».", "Il faut exactement 0."], [r`Prendre $\overrightarrow{AB}$ et $\overrightarrow{CD}$ pour un alignement.`, "Cela prouve seulement que les droites sont parallèles."]],
  test: [[r`$\det$ de $(1\,;2)$ et $(3\,;4)$ ?`, r`$1 \times 4 - 3 \times 2 = -2$`], [r`$(6\,;-9)$ et $(-2\,;3)$ colinéaires ?`, r`$6 \times 3 - (-2) \times (-9) = 0$ : oui.`], ["Que conclure si le déterminant vaut 1 ?", "Les vecteurs ne sont pas colinéaires."]],
};
export const cartes = [
  formule(r`Déterminant de $\vec u(x\,;y)$ et $\vec v(x'\,;y')$`, "$xy' - x'y$"),
  formule("Que veut dire un déterminant nul ?", "Les deux vecteurs sont colinéaires : même direction"),
  methode("Prouver que $A$, $B$, $C$ sont alignés avec des coordonnées", [r`Je calcule $\overrightarrow{AB}$ et $\overrightarrow{AC}$`, "Je calcule leur déterminant", "Il vaut 0 : les points sont alignés"]),
  methode("Prouver que $(AB)$ et $(CD)$ sont parallèles", [r`Je calcule $\overrightarrow{AB}$ et $\overrightarrow{CD}$`, "Je calcule leur déterminant", "Il vaut 0 : les droites sont parallèles"]),
];
export const retenir = [r`$\det(\vec u\,;\vec v) = xy' - x'y$`, "Déterminant nul : vecteurs colinéaires.", "Un point commun : alignés. Sinon : droites parallèles."];
export const labo = aire();
