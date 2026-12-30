import { r, E, choix, nombre, but, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, DOUX } from "./outils.js";
const compas = ["libre", { w: 340, h: 215, init: { t: 45 }, curseurs: { t: { nom: "Angle $\\widehat A$", min: 15, max: 165, pas: 15, fmt: (v) => v + "°" } }, dessine: (sc, s, x) => {
  const e = 30, t = s.t * Math.PI / 180, A = [140, 190], b = [140 + 5 * e, 190], c = [140 + 4 * e * Math.cos(t), 190 - 4 * e * Math.sin(t)];
  sc.poly([A, b, c], "rgba(154,143,255,.15)"); sc.seg(...A, ...b, B, { "stroke-width": 4 }); sc.seg(...A, ...c, G, { "stroke-width": 4 }); sc.seg(...b, ...c, O, { "stroke-width": 4 });
  sc.chemin(`M${A[0] + 26} 190A26 26 0 0 0 ${A[0] + 26 * Math.cos(t)} ${190 - 26 * Math.sin(t)}`, DOUX);
  sc.txt(215, 208, "c = 5", B); sc.txt((A[0] + c[0]) / 2 - 24, (190 + c[1]) / 2, "b = 4", G); sc.txt((b[0] + c[0]) / 2 + 12, (190 + c[1]) / 2 - 8, "a", O, { "font-weight": 700 }); sc.txt(128, 204, "A");
  const a2 = 41 - 40 * Math.cos(t); x.lire(r`$a^2 ${Number.isInteger(+a2.toFixed(6)) ? "=" : r`\approx`} ${fr(a2, 1)}$ et $b^2 + c^2 = 41$ : **${s.t === 90 ? "égalité" : s.t < 90 ? "a² est plus petit" : "a² est plus grand"}**`);
} }];
const thales = ["repere", { x: [-7, 7], y: [-6, 6], h: 291, init: { ok: [] }, points: [{ nom: "M", x: 1, y: 3 }], avant: (d, s) => {
  const { x, y } = s.M, z = x * x + y * y - 25; if (z === 0 && y && !s.ok.some(([a, b]) => a === x && b === y)) s.ok = [...s.ok, [x, y]];
  for (const [a, b] of s.ok) d.pt(a, b, "", G); d.seg(-5, 0, 5, 0, DOUX); d.seg(x, y, -5, 0, B, { "stroke-width": 2.5 }); d.seg(x, y, 5, 0, B, { "stroke-width": 2.5 }); d.pt(-5, 0, "A", V); d.pt(5, 0, "B", V);
}, lecture: (s) => r`$\overrightarrow{MA} \cdot \overrightarrow{MB} = ${fr(s.M.x ** 2 + s.M.y ** 2 - 25)}$` }];

const TRI = ["libre", { w: 300, h: 150, dessine: (sc) => { sc.poly([[40, 120], [250, 120], [110, 30]], "rgba(154,143,255,.15)"); sc.seg(40, 120, 250, 120, B, { "stroke-width": 3 }); sc.seg(40, 120, 110, 30, G, { "stroke-width": 3 }); sc.seg(250, 120, 110, 30, O, { "stroke-width": 3 }); sc.txt(28, 134, "A", V); sc.txt(262, 134, "B", V); sc.txt(108, 20, "C", V); sc.txt(145, 140, "c", B); sc.txt(60, 70, "b", G); sc.txt(192, 66, "a", O); } }];
export const intro = {
  pourquoi: "Pythagore calcule une longueur, mais seulement dans un triangle rectangle. Et quand il n'y a pas d'angle droit ? La formule d'**Al-Kashi**, un mathématicien persan du XVe siècle, marche dans tous les triangles.",
  savoir: ["calculer un côté avec deux côtés et un angle ;", "calculer un angle avec les trois côtés ;", "reconnaître un cercle caché derrière un angle droit."],
  avant: ["Pythagore : dans un triangle rectangle, le carré du grand côté est la somme des deux autres carrés.", r`$\cos 60° = 0,5$, $\cos 90° = 0$ et $\cos 120° = -0,5$.`, "Le produit scalaire (chapitre précédent)."],
};
export const etapes = [
  ...partie("1. Corriger Pythagore", [
    { titre: "Un compas qui s'ouvre", ...E("Deux branches fixes, de 4 et 5. Ouvre l'angle : le troisième côté, $a$, change. La ligne du bas compare $a^2$ avec $b^2 + c^2$.", compas, but("Trouve l'angle pour lequel les deux sont égaux.", (s) => s.t === 90, { t: 90 }, "À 90°, c'est Pythagore. En dessous, $a$ est plus petit que prévu. Au-dessus, il est plus grand. Il faut donc une **correction** qui dépend de l'angle.")) },
    cours("La formule d'Al-Kashi", "Les noms d'abord : le côté $a$ est **en face** de l'angle $A$. Les côtés $b$ et $c$ sont ceux qui **touchent** l'angle $A$.\n\n" + r`$$a^2 = b^2 + c^2 - 2bc\cos\widehat A$$` + "\n\n" + r`On reconnaît Pythagore, puis la correction : $2bc\cos\widehat A$.`, TRI),
    E(r`Regarde la correction $-2bc\cos\widehat A$ quand l'angle vaut 90°.`, null, choix("Que devient la formule ?", ["On retrouve Pythagore", "Elle ne marche plus", "$a = 0$"], 0, r`$\cos 90° = 0$, donc la correction vaut 0 et il reste $a^2 = b^2 + c^2$.`)),
    E(r`Quand l'angle dépasse 90°, son cosinus est négatif.`, compas, choix(r`Pourquoi $a^2$ devient-il plus **grand** que $b^2 + c^2$ ?`, ["Parce qu'enlever un nombre négatif, c'est ajouter", "Parce que $b$ et $c$ grandissent", "Parce que le cosinus dépasse 1"], 0, r`Les branches ne changent pas. Mais $-2bc \times (\text{négatif})$ donne un nombre positif.`)),
  ]),
  ...partie("2. Calculer un côté", [
    exemple("Fait ensemble", r`On connaît $AB = 3$, $AC = 8$ et $\widehat A = 60°$. On cherche $BC$, le côté en face de $A$.`, [[r`$BC^2 = AB^2 + AC^2 - 2 \times AB \times AC \times \cos\widehat A$`, "Le côté cherché est en face de l'angle connu : on peut utiliser la formule."], [r`$BC^2 = 9 + 64 - 2 \times 3 \times 8 \times 0,5$`, "On remplace."], [r`$BC^2 = 73 - 24 = 49$`, r`On calcule la correction **en entier** avant de soustraire : $2 \times 3 \times 8 \times 0,5 = 24$.`], ["$BC = 7$", "On finit avec la racine carrée."]]),
    { titre: "À toi", ...E(r`$AB = 5$, $AC = 8$ et $\widehat A = 60°$.`, null, pas("Calcule $BC$.", [[r`$BC^2 = AB^2 + AC^2 - 2 \times AB \times AC \times \cos\widehat A$`, [[r`$25 + 64 - 80 \times 0,5$`, true], [r`$25 + 64 - 40 \times 0,5$`, false, r`$2 \times 5 \times 8 = 80$.`]], "Remplace."], [r`$89 - 80 \times 0,5$`, [["$89 - 40 = 49$", true], [r`$9 \times 0,5 = 4,5$`, false, "La multiplication passe avant la soustraction."]], "Calcule."], ["$BC^2 = 49$", [["$BC = 7$", true], ["$BC = 49$", false, "N'oublie pas la racine carrée."]], "Termine."]], "$BC = 7$", "")) },
  ]),
  ...partie("3. Calculer un angle", [
    exemple("On connaît les trois côtés", r`Les côtés mesurent $a = 7$, $b = 5$ et $c = 3$. On cherche $\widehat A$, en face du côté 7.`, [[r`$49 = 25 + 9 - 2 \times 5 \times 3 \times \cos\widehat A$`, "On remplace dans la formule. L'inconnue est le cosinus."], [r`$49 = 34 - 30\cos\widehat A$`, r`On regroupe les nombres, sans toucher au 30 : il est collé au cosinus.`], [r`$30\cos\widehat A = 34 - 49 = -15$`, "On échange de côté."], [r`$\cos\widehat A = -0,5$`, "On divise par 30."], [r`$\widehat A = 120°$`, "Négatif : l'angle dépasse 90°. Sinon, on utilise la touche $\\cos^{-1}$ de la calculatrice."]]),
    { titre: "À toi", ...E(r`$a = 7$, $b = 8$ et $c = 5$.`, null, pas(r`Trouve $\widehat A$.`, [[r`$49 = 64 + 25 - 80\cos\widehat A$`, [[r`$80\cos\widehat A = 89 - 49 = 40$`, true], [r`$9\cos\widehat A = 49$`, false, "On ne peut pas faire $89 - 80$ : le 80 multiplie le cosinus."]], "Isole le cosinus."], [r`$\cos\widehat A = 0,5$`, [["60°", true], ["120°", false, "Le cosinus est positif : l'angle est plus petit que 90°."]], "Quel angle ?"]], r`$\widehat A = 60°$`, "")) },
    { titre: "Quel outil ?", ...E("", null, tri("Quel outil utiliser ?", ["Pythagore", "Al-Kashi", "Produit scalaire nul"], [["Deux côtés et l'angle de 50° entre eux", 1], ["Triangle rectangle, deux côtés connus", 0], ["Prouver un angle droit avec des coordonnées", 2], ["Trois côtés, trouver un angle", 1]], "Al-Kashi marche aussi dans les triangles rectangles, mais Pythagore est plus court.")) },
  ]),
  ...partie("4. Voir un segment à angle droit", [
    { titre: "Une chasse aux points", ...E(r`$A$ et $B$ sont fixes. On cherche les points $M$ d'où l'on voit $[AB]$ sous un **angle droit**, c'est-à-dire $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$. Chaque point trouvé reste en vert.`, thales, but("Trouve au moins **quatre** de ces points, en dehors de A et B.", (s) => s.ok.length >= 4, { ok: [[3, 4], [4, 3], [-3, 4], [0, 5]], M: { x: 0, y: 5 } }, "Les points verts dessinent un **cercle**.", (s) => s.ok.length ? `Déjà ${s.ok.length}. Pense aux symétries : si $(3\\,;4)$ marche, $(-3\\,;4)$ aussi.` : "Essaie $M(3\\,;4)$, puis ses reflets.")) },
    cours("Le cercle de diamètre [AB]", r`Les points $M$ tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$ forment le **cercle de diamètre** $[AB]$.` + "\n\n" + r`C'est utile dans les deux sens : un point sur ce cercle donne un angle droit, et un angle droit prouve que le point est sur le cercle.`),
    E(r`$[AB]$ mesure 10, et $I$ est son milieu. $M$ est un point tel que l'angle $\widehat{AMB}$ est droit.`, null, nombre("Quelle est la distance $MI$ ?", 5, "$M$ est sur le cercle de diamètre $[AB]$. Son centre est $I$ et son rayon la moitié de 10.", { i: "$MI$ est un rayon de ce cercle." })),
  ]),
];
export const defi = [E("**Défi.** Un triangle a pour côtés 4, 5 et 6.", null, choix("Que peut-on dire de son plus grand angle ?", ["Il est aigu", "Il est droit", "Il est obtus"], 0, r`En face de 6 : $\cos = \dfrac{16 + 25 - 36}{40} = \dfrac{1}{8} > 0$, donc l'angle fait moins de 90°.`, { 2: "Compare $6^2 = 36$ et $4^2 + 5^2 = 41$." })), E(r`**Défi.** Si $I$ est le milieu de $[AB]$, alors $\overrightarrow{MA} \cdot \overrightarrow{MB} = MI^2 - \dfrac{AB^2}{4}$.`, null, nombre(r`$AB = 6$ et $MI = 5$. Calcule $\overrightarrow{MA} \cdot \overrightarrow{MB}$.`, 16, r`$25 - \dfrac{36}{4} = 25 - 9 = 16$.`))];
export const fiche = {
  idee: "Al-Kashi, c'est Pythagore avec une correction qui dépend de l'angle. La formule marche dans tous les triangles.",
  cours: [["Al-Kashi", r`$$a^2 = b^2 + c^2 - 2bc\cos\widehat A$$` + "\n\n" + r`$a$ est en face de $\widehat A$ ; $b$ et $c$ touchent $\widehat A$.`], ["Angle droit et cercle", r`$\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$ exactement quand $M$ est sur le cercle de diamètre $[AB]$.`], ["Avec le milieu $I$ de $[AB]$", r`$\overrightarrow{MA} \cdot \overrightarrow{MB} = MI^2 - \dfrac{AB^2}{4}$`]],
  methodes: [["Calculer un côté", ["Repère l'angle connu : le côté cherché doit être en face.", "Remplace dans la formule.", "Calcule toute la correction, puis soustrais.", "Prends la racine carrée."], r`3, 8 et 60° : $9 + 64 - 24 = 49$, donc 7.`],
    ["Calculer un angle", ["Écris la formule avec le côté en face de l'angle.", "Isole le cosinus.", r`Utilise la touche $\cos^{-1}$.`], r`7, 5 et 3 : $49 = 34 - 30\cos\widehat A$, donc $\cos\widehat A = -0,5$ et $\widehat A = 120°$.`]],
  pieges: [[r`$89 - 80\cos\widehat A = 9\cos\widehat A$`, "Le 80 est collé au cosinus : on ne le soustrait pas à 89."], ["Oublier la racine carrée à la fin.", "La formule donne $a^2$, pas $a$."], ["Se tromper de côté.", "Le côté seul dans la formule est **en face** de l'angle."]],
  test: [[r`$b = 2$, $c = 3$, $\widehat A = 60°$ : $a^2$ ?`, "$4 + 9 - 6 = 7$"], [r`$b = 3$, $c = 5$, $\widehat A = 120°$ : $a$ ?`, "$9 + 25 + 15 = 49$, donc $a = 7$"], ["Quel est l'ensemble des points d'où l'on voit $[AB]$ sous un angle droit ?", "Le cercle de diamètre $[AB]$ (sans $A$ ni $B$)."]],
};
export const cartes = [
  formule("Formule d'Al-Kashi", r`$a^2 = b^2 + c^2 - 2bc\cos\widehat A$` + "\n$a$ est en face de l'angle $A$"),
  methode("Calculer un côté avec Al-Kashi", ["Le côté cherché est en face de l'angle connu", "Je remplace dans la formule", "Je calcule toute la correction, puis je soustrais", "Je prends la racine carrée"]),
  methode("Calculer un angle avec les trois côtés", ["J'écris la formule avec le côté en face de l'angle", "J'isole le cosinus", r`J'utilise la touche $\cos^{-1}$`]),
  formule(r`Quels points $M$ vérifient $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$ ?`, "Ceux du cercle de diamètre $[AB]$"),
  formule(r`$\overrightarrow{MA} \cdot \overrightarrow{MB}$ avec $I$, milieu de $[AB]$`, r`$MI^2 - \dfrac{AB^2}{4}$`),
];
export const retenir = [r`$a^2 = b^2 + c^2 - 2bc\cos\widehat A$, avec $a$ en face de $\widehat A$.`, r`$\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$ : cercle de diamètre $[AB]$.`];
export const labo = compas;
