import { r, E, choix, nombre, but, tri, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { V, B, G, O, R, TRAIT, ENCRE, plan, trajet } from "./outils.js";


const P = (x, y) => ({ x, y });
const fois = (p = {}) => plan({ init: { k: 1 }, curseurs: { k: { nom: "$k$", min: -3, max: 3, pas: 1 } }, avant: (d, s) => { d.fl(P(5, 7), P(7, 8), V, "u"); d.fl(P(7, 4), P(7 + 2 * s.k, 4 + s.k), O); d.pt(P(7, 4), "", ENCRE); if (s.k) d.txt(P(7 + s.k + .5, 4 + s.k / 2 - .7), (s.k === 1 ? "" : s.k === -1 ? "−" : s.k) + "u", O, { "font-weight": 700, "font-size": 15 }); }, lecture: (s) => s.k ? `$${s.k === 1 ? "" : s.k === -1 ? "-" : s.k}\\vec u$ : ${trajet(2 * s.k, s.k)}` : r`$0 \times \vec u = \vec 0$`, ...p });
const cinq = plan({ avant: (d) => { d.fl(P(1, 6), P(3, 7), V, "u"); d.fl(P(5, 5), P(11, 8), B, "a"); d.fl(P(14, 6), P(12, 5), G, "b"); d.fl(P(1, 2), P(3, 4), O, "c"); d.fl(P(6, 2), P(10, 1), R, "d"); } });
const milieu = plan({ pts: { M: [4, 3, O] }, h: 8, avant: (d, s) => { const A = P(2, 2), C = P(12, 6); d.seg(A, C, TRAIT); d.pt(A, "A", ENCRE, -12, 5); d.pt(C, "B"); d.fl(A, s.M, O); d.fl(s.M, C, G); }, lecture: (s) => `De A à M : ${trajet(s.M.x - 2, s.M.y - 2)}.<br>De M à B : ${trajet(12 - s.M.x, 6 - s.M.y)}.` });
const decomp = plan({ init: { a: 1, b: 1 }, curseurs: { a: { nom: "$a$", min: -2, max: 3 }, b: { nom: "$b$", min: -2, max: 3 } }, h: 10, avant: (d, s) => { const o = P(4, 3), m = P(4 + 3 * s.a, 3 + s.a), f = P(m.x + s.b, m.y + 2 * s.b), but0 = P(12, 9); d.fl(P(1, 8), P(4, 9), V, "u"); d.fl(P(1, 5), P(2, 7), B, "v"); d.fl(o, but0, G, "w"); d.fl(o, m, V); d.fl(m, f, B); d.pt(o, "", ENCRE); }, lecture: (s) => `On arrive ${3 * s.a + s.b === 8 && s.a + 2 * s.b === 6 ? "**pile au bout de w**" : "ailleurs"} avec $${s.a}\\vec u ${s.b < 0 ? "-" : "+"} ${Math.abs(s.b)}\\vec v$` });

export const intro = {
  pourquoi: "Faire trois fois le même déplacement, reculer deux fois plus loin, s'arrêter à mi-chemin : tout cela, c'est **multiplier** un vecteur par un nombre. Et c'est l'outil idéal pour prouver que des droites sont parallèles.",
  savoir: ["multiplier un vecteur par un nombre ;", "reconnaître des vecteurs colinéaires ;", "caractériser un milieu, un alignement, un parallélisme."],
  avant: ["Un vecteur est un déplacement.", r`Chasles : $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$.`],
};
export const etapes = [
  ...partie("1. Plusieurs fois le même déplacement", [
    { titre: "Allonger, retourner", ...E(r`En violet, $\vec u$ : 2 à droite et 1 en haut. En orange, $k$ fois ce vecteur. Change $k$.`, fois(), choix("Que se passe-t-il quand $k$ est négatif ?", ["La flèche part dans l'autre sens", "La flèche tourne d'un quart de tour", "La flèche disparaît"], 0, r`La direction reste la même. Le nombre $k$ change la longueur, et son signe choisit le sens.`)) },
    cours("La règle", r`$3\vec u = \vec u + \vec u + \vec u$ : trois fois le déplacement.` + "\n\n" + r`$-2\vec u$ : deux fois le déplacement, dans l'autre sens.` + "\n\n" + r`$\dfrac{1}{2}\vec u$ : la moitié du chemin.` + "\n\n" + r`Les calculs ressemblent à ceux des lettres : $2\vec u + 3\vec u = 5\vec u$ et $2(\vec u + \vec v) = 2\vec u + 2\vec v$.`),
    { titre: "À toi", ...E("", null, choix(r`Réduis $5\vec u - 2(\vec u + \vec v)$.`, [r`$3\vec u - 2\vec v$`, r`$3\vec u + 2\vec v$`, r`$3\vec u + \vec v$`], 0, r`$5\vec u - 2\vec u - 2\vec v = 3\vec u - 2\vec v$.`, { 1: r`Le $-2$ multiplie aussi $\vec v$.` })) },
  ]),
  ...partie("2. Des vecteurs colinéaires", [
    cours("Le mot", r`Deux vecteurs sont **colinéaires** quand l'un est un multiple de l'autre : $\vec v = k\,\vec u$.` + "\n\nSur un dessin : leurs flèches sont **parallèles**. Le sens et la longueur peuvent changer.\n\n" + r`Le vecteur nul $\vec 0$ est colinéaire à tous les autres.`),
    { titre: "Les repérer", ...E("Compte les carreaux de chaque flèche et compare avec ceux de u.", cinq, tri(r`Ces vecteurs sont-ils colinéaires à $\vec u$ ?`, ["Colinéaire", "Pas colinéaire"], [[r`$\vec a$`, 0], [r`$\vec b$`, 0], [r`$\vec c$`, 1], [r`$\vec d$`, 1]], r`$\vec u$ : 2 à droite, 1 en haut. $\vec a$ : 6 et 3, donc $\vec a = 3\vec u$. $\vec b$ : $-2$ et $-1$, donc $\vec b = -\vec u$. $\vec c$ : 2 et 2, non. $\vec d$ : 4 et $-1$, non.`)) },
    cours("À quoi ça sert ?", r`**Parallèles** : si $\overrightarrow{AB}$ et $\overrightarrow{CD}$ sont colinéaires, les droites $(AB)$ et $(CD)$ sont parallèles.` + "\n\n" + r`**Alignés** : si $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires, les points $A$, $B$, $C$ sont sur une même droite. Les deux vecteurs partent du **même point** : c'est ce qui fait la différence.`),
    { titre: "Parallèles ou alignés ?", ...E("", null, paires("Associe chaque égalité à sa conclusion.", [[r`$\overrightarrow{AB} = 2\overrightarrow{AC}$`, "$A$, $B$, $C$ sont alignés"], [r`$\overrightarrow{AB} = 3\overrightarrow{CD}$`, "$(AB)$ et $(CD)$ sont parallèles"], [r`$\overrightarrow{AB} = \overrightarrow{DC}$`, "$ABCD$ est un parallélogramme"]], "Un point commun : alignement. Quatre points différents : parallélisme.")) },
  ]),
  ...partie("3. Le milieu", [
    { titre: "À mi-chemin", ...E("Déplace M pour que les deux flèches soient **égales**.", milieu, but("Place M au milieu de [AB].", (s) => s.M.x === 7 && s.M.y === 4, { M: { x: 7, y: 4 } }, r`De A à M : 5 à droite, 2 en haut. De M à B : pareil. $\overrightarrow{AM} = \overrightarrow{MB}$.`, "De A à B, il y a 10 à droite et 4 en haut. Fais la moitié.")) },
    cours("Trois façons de dire « M est le milieu de [AB] »", r`$\overrightarrow{AM} = \overrightarrow{MB}$ : on fait deux fois le même pas.` + "\n\n" + r`$\overrightarrow{AM} = \dfrac{1}{2}\overrightarrow{AB}$ : on s'arrête à la moitié.` + "\n\n" + r`$\overrightarrow{MA} + \overrightarrow{MB} = \vec 0$ : les deux flèches se compensent.` + "\n\n" + "Écrire $AM = MB$ sans flèche ne suffit pas : M pourrait être ailleurs, à égale distance."),
    { titre: "Placer un point", ...E(r`$[AB]$ est partagé en trois parts égales.`, null, choix(r`Où est le point $N$ tel que $\overrightarrow{AN} = \dfrac{2}{3}\overrightarrow{AB}$ ?`, ["Aux deux tiers, plus près de B", "Au premier tiers, plus près de A", "Après B"], 0, "On part de A et on fait deux parts sur trois en direction de B.")) },
  ]),
  ...partie("4. Tout fabriquer avec deux vecteurs", [
    { titre: "Atteindre la cible", ...E(r`On veut fabriquer $\vec w$ (vert) avec des $\vec u$ (violet) et des $\vec v$ (bleu). Règle combien on en prend.`, decomp, but("Arrive pile au bout de la flèche verte.", (s) => s.a === 2 && s.b === 2, { a: 2, b: 2 }, r`$\vec w = 2\vec u + 2\vec v$. Avec deux vecteurs **non colinéaires**, on peut fabriquer tous les vecteurs du plan, et d'une seule façon.`)) },
    exemple("Prouver un alignement", r`On sait que $\overrightarrow{AM} = \vec u + 2\vec v$ et $\overrightarrow{AN} = 3\vec u + 6\vec v$. Montrer que $A$, $M$, $N$ sont alignés.`, [[r`$3\vec u + 6\vec v = 3(\vec u + 2\vec v)$`, "On met 3 en facteur."], [r`$\overrightarrow{AN} = 3\overrightarrow{AM}$`, r`On reconnaît $\overrightarrow{AM}$.`], ["Les vecteurs sont colinéaires", "L'un est un multiple de l'autre."], ["$A$, $M$, $N$ sont alignés", "Ils partent tous les deux de $A$."]]),
  ]),
];
export const defi = [E(r`**Défi.** Dans un triangle $ABC$, $I$ est le milieu de $[AB]$ et $J$ celui de $[AC]$. Utilise $\overrightarrow{IJ} = \overrightarrow{IA} + \overrightarrow{AJ}$.`, null, choix(r`Que vaut $\overrightarrow{IJ}$ ?`, [r`$\dfrac{1}{2}\overrightarrow{BC}$`, r`$\overrightarrow{BC}$`, r`$\dfrac{1}{2}\overrightarrow{AB}$`], 0, r`$\dfrac{1}{2}\overrightarrow{BA} + \dfrac{1}{2}\overrightarrow{AC} = \dfrac{1}{2}\overrightarrow{BC}$. Donc $(IJ)$ est parallèle à $(BC)$ : c'est le théorème des milieux.`))];
export const fiche = {
  idee: r`Multiplier un vecteur par $k$ garde sa direction. Deux vecteurs multiples l'un de l'autre sont colinéaires.`,
  cours: [["Produit par un nombre", r`$k\vec u$ : même direction. Même sens si $k > 0$, sens contraire si $k < 0$. Longueur multipliée par $|k|$.`], ["Colinéaires", r`$\vec v = k\vec u$`], ["Parallélisme", r`$\overrightarrow{AB}$ et $\overrightarrow{CD}$ colinéaires : $(AB) \parallel (CD)$.`], ["Alignement", r`$\overrightarrow{AB}$ et $\overrightarrow{AC}$ colinéaires : $A$, $B$, $C$ alignés.`], ["Milieu", r`$M$ milieu de $[AB]$ : $\overrightarrow{AM} = \overrightarrow{MB}$, ou $\overrightarrow{AM} = \dfrac{1}{2}\overrightarrow{AB}$.`]],
  methodes: [["Prouver que trois points sont alignés", ["Choisis deux vecteurs qui partent du même point.", "Exprime-les avec les mêmes vecteurs.", "Montre que l'un est un multiple de l'autre."], r`$\overrightarrow{AN} = 3\overrightarrow{AM}$ : $A$, $M$, $N$ alignés.`], ["Placer un point", ["Pars du point connu.", "Suis le vecteur, multiplié par le nombre donné."], r`$\overrightarrow{AN} = \dfrac{2}{3}\overrightarrow{AB}$ : deux tiers du chemin de $A$ vers $B$.`]],
  pieges: [["Croire que « colinéaires » veut dire « de même sens ».", r`$\vec u$ et $-2\vec u$ sont colinéaires.`], ["$AM = MB$ donc $M$ est le milieu.", "Il faut les flèches, ou que $M$ soit sur $[AB]$."], [r`$2(\vec u + \vec v) = 2\vec u + \vec v$`, r`$2\vec u + 2\vec v$`]],
  test: [[r`$\vec v = -4\vec u$ : colinéaires ?`, "Oui, de sens contraires."], [r`$3\vec u - 5\vec u$ ?`, r`$-2\vec u$`], [r`$\overrightarrow{EF} = 2\overrightarrow{EG}$ : que dire ?`, "$E$, $F$, $G$ sont alignés, et $G$ est le milieu de $[EF]$."]],
};
export const cartes = [
  formule(r`Quand $\vec u$ et $\vec v$ sont-ils colinéaires ?`, r`Quand $\vec v = k\vec u$ : ils ont la même direction`),
  formule(r`$M$ est le milieu de $[AB]$ : écris-le avec des vecteurs`, r`$\overrightarrow{AM} = \overrightarrow{MB}$` + "\n" + r`ou $\overrightarrow{AM} = \dfrac{1}{2}\overrightarrow{AB}$`),
  formule(r`$\overrightarrow{AB}$ et $\overrightarrow{CD}$ colinéaires : conclusion ?`, "$(AB)$ et $(CD)$ sont parallèles"),
  methode("Prouver que $A$, $B$, $C$ sont alignés", [r`Je prends $\overrightarrow{AB}$ et $\overrightarrow{AC}$, qui partent de $A$`, "Je montre que l'un est un multiple de l'autre", "Ils sont colinéaires, donc les points sont alignés"]),
];
export const retenir = [r`$\vec u$ et $\vec v$ sont colinéaires quand $\vec v = k\vec u$.`, r`$\overrightarrow{AB}$ et $\overrightarrow{AC}$ colinéaires : $A$, $B$, $C$ alignés.`, r`$M$ milieu de $[AB]$ : $\overrightarrow{AM} = \dfrac{1}{2}\overrightarrow{AB}$.`];
export const labo = fois();
