import { E, choix, nombre, but, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { V, B, G, FOND, NOIR } from "./outils.js";
import { espace, cube } from "./espace.js";


const pave = ["solide", { types: ["pave"], init: { L: 3, l: 2, h: 1 } }];
const pile = (H) => ["libre", { w: 360, h: 190, init: { v: 0 }, boutons: [["Vu en perspective", 0], ["Vu de dessus", 1]], choix: "v", dessine: (sc, s, x) => {
  const e = 30; if (s.v) { H.forEach((l, j) => l.forEach((n, i) => { if (!n) return; sc.rect(130 + 34 * i, 50 + 34 * j, 32, 32, V, { rx: 3 }); sc.txt(146 + 34 * i, 72 + 34 * j, n, NOIR, { "font-weight": 700 }); })); x.lire("Chaque nombre dit combien de cubes sont empilés."); return; }
  const P = (i, j, k) => [180 + (i - j) * 26, 118 + (i + j) * 13 - k * e];
  for (let j = 0; j < H.length; j++) for (let i = 0; i < H[j].length; i++) for (let k = 0; k < H[j][i]; k++) { sc.poly([P(i, j, k + 1), P(i + 1, j, k + 1), P(i + 1, j + 1, k + 1), P(i, j + 1, k + 1)], G, { stroke: FOND }); sc.poly([P(i, j + 1, k + 1), P(i + 1, j + 1, k + 1), P(i + 1, j + 1, k), P(i, j + 1, k)], V, { stroke: FOND }); sc.poly([P(i + 1, j, k + 1), P(i + 1, j + 1, k + 1), P(i + 1, j + 1, k), P(i + 1, j, k)], B, { stroke: FOND }); }
  x.lire("Attention aux cubes cachés !");
} }];

export const intro = {
  pourquoi: "Combien de petits cubes dans cette construction ? Combien de litres d'eau dans un aquarium ? On ne mesure plus un tour, ni une surface : on mesure la place dans **l'espace**. C'est le volume.",
  savoir: ["compter les cubes d'un assemblage, même cachés ;", "calculer le volume d'une boîte ;", "passer des litres aux dm³."],
  avant: ["Aire d'un rectangle : longueur × largeur."],
};
export const etapes = [
  ...partie("1. Compter des cubes", [
    { titre: "Les cubes cachés", ...E("Les cubes ne flottent pas : sous un cube en hauteur, il y en a forcément un autre. Regarde les deux vues.", pile([[3, 2, 1], [1, 1, 0]]), nombre("Combien de cubes dans cette construction ?", 8, "$3 + 2 + 1 + 1 + 1 = 8$. La vue de dessus, avec les hauteurs, évite d'en oublier.")) },
    { titre: "Compléter", ...E("On veut en faire un gros cube de 2 cubes de côté.", pile([[2, 1], [1, 1]]), nombre("Combien de cubes faut-il **ajouter** ?", 3, "Un cube de côté 2 contient $2 \\times 2 \\times 2 = 8$ cubes. Il y en a déjà 5.", { i: "Combien de cubes dans le gros cube complet ?" })) },
    cours("Le volume", "Le **volume**, c'est la place occupée dans l'espace. On le mesure en cubes.\n\nUn **centimètre cube**, $1\\ \\text{cm}^3$, c'est un cube de 1 cm d'arête (un petit dé).\n\nUn **mètre cube**, $1\\ \\text{m}^3$, c'est un cube de 1 m d'arête : assez grand pour s'y cacher !"),
  ]),
  ...partie("2. Les boîtes", [
    { titre: "Couche par couche", ...E("Cette boîte s'appelle un **pavé droit**. On la remplit par couches. Change les dimensions.", pave, but("Fabrique une boîte de **4** sur **3**, avec **2** couches.", (s) => s.L === 4 && s.l === 3 && s.h === 2, { L: 4, l: 3, h: 2 }, "Une couche : $4 \\times 3 = 12$ cubes. Deux couches : 24 cubes.")) },
    cours("La formule", "Volume du pavé droit :\n\n$$\\text{longueur} \\times \\text{largeur} \\times \\text{hauteur}$$\n\nVolume du cube : $\\text{arête} \\times \\text{arête} \\times \\text{arête}$."),
    { titre: "À toi", ...E("Une boîte à chaussures mesure 30 cm sur 20 cm, et 10 cm de haut.", null, nombre("Quel est son volume ?", 6000, "$30 \\times 20 = 600$ pour une couche, et 10 couches : 6 000.", { u: "cm³" })) },
  ]),
  ...partie("3. Des litres et des cubes", [
    cours("Un litre est un cube", "Remplis d'eau un cube de 1 dm (10 cm) d'arête : tu as exactement **1 litre**.\n\n$$1\\ \\text{L} = 1\\ \\text{dm}^3$$\n\nEt $1\\ \\text{dm}^3 = 10 \\times 10 \\times 10 = 1\\,000\\ \\text{cm}^3$. Donc $1\\ \\text{mL} = 1\\ \\text{cm}^3$.\n\nEnfin, $1\\ \\text{m}^3 = 1\\,000\\ \\text{L}$."),
    { titre: "Les contenances", ...E("L, dL, cL, mL : chaque unité vaut 10 fois la suivante.", ["unites", { unites: ["L", "dL", "cL", "mL"], depart: 0, valeur: 1.5 }], but("Lis 1,5 L en **centilitres**.", (s) => s.u === 2, { u: 2 }, "1,5 L = 150 cL.")) },
    { titre: "À toi", ...E("", null, paires("Associe ce qui est égal.", [["1 dm³", "1 L"], ["1 cm³", "1 mL"], ["1 m³", "1 000 L"], ["50 cL", "0,5 L"]], "Retiens surtout 1 dm³ = 1 L.")) },
    exemple("L'aquarium", "Un aquarium mesure 50 cm sur 30 cm, et 40 cm de haut. Combien de litres contient-il ?", [["5 dm, 3 dm et 4 dm", "On passe en décimètres, pour trouver directement des litres."], ["$5 \\times 3 \\times 4 = 60\\ \\text{dm}^3$", "Longueur × largeur × hauteur."], ["60 litres", "Car 1 dm³ = 1 L."]]),
  ]),
];
export const defi = [E("**Défi.** Un gros cube est fait de 27 petits cubes. On peint **tout l'extérieur**, puis on le démonte.", null, nombre("Combien de petits cubes n'ont aucune face peinte ?", 1, "C'est un cube de 3 sur 3 sur 3. Seul le petit cube tout au centre n'est pas touché par la peinture.", { i: "$3 \\times 3 \\times 3 = 27$. Lesquels ne touchent pas le bord ?" }))];
export const fiche = {
  idee: "Le volume mesure la place dans l'espace, avec des petits cubes.",
  cours: [["Pavé droit", "Volume = longueur × largeur × hauteur"], ["Cube", "Volume = arête × arête × arête"], ["Contenances", "1 dm³ = 1 L, 1 cm³ = 1 mL, 1 m³ = 1 000 L"]],
  methodes: [["Compter des cubes", ["Dessine la vue de dessus.", "Écris la hauteur de chaque pile.", "Additionne."], ""], ["Trouver des litres", ["Mets les dimensions en dm.", "Multiplie les trois.", "1 dm³, c'est 1 L."], "$5 \\times 3 \\times 4 = 60$ L"]],
  pieges: [["Oublier les cubes cachés.", "Sous un cube, il y a toujours un cube."], ["Mélanger cm et dm.", "Même unité avant de multiplier."], ["1 dm³ = 10 cm³", "C'est 1 000 cm³."]],
  test: [["Cube d'arête 3 cm ?", "27 cm³"], ["Boîte 5 × 2 × 4 ?", "40"], ["2 L en cm³ ?", "2 000 cm³"]],
};
export const cartes = [
  formule("Volume d'un pavé droit", "longueur × largeur × hauteur"),
  formule("1 litre, c'est quel cube ?", "1 dm³ : un cube de 10 cm d'arête"),
  formule("1 m³ = combien de litres ? 1 cm³ = combien de mL ?", "1 m³ = 1 000 L\n1 cm³ = 1 mL"),
  methode("Compter les cubes d'un assemblage", ["Je dessine la vue de dessus", "J'écris la hauteur de chaque pile", "J'additionne"]),
];
export const retenir = ["Volume d'une boîte : une couche × le nombre de couches.", "1 dm³ = 1 L.", "N'oublie pas les cubes cachés."];
export const labo = pave;
