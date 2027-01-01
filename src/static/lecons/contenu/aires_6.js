import { E, choix, nombre, but, tri, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, O, FOND, plan } from "./outils.js";


const rect = ["libre", { w: 360, h: 200, init: { a: 3, b: 2 }, curseurs: { a: { nom: "Longueur", min: 1, max: 9 }, b: { nom: "Largeur", min: 1, max: 6 } }, dessine: (sc, s, x) => {
  const e = 30, o = 180 - s.a * e / 2, y = 97 - s.b * e / 2; for (let i = 0; i < s.a; i++) for (let j = 0; j < s.b; j++) sc.rect(o + e * i + 1, y + e * j + 1, e - 2, e - 2, j % 2 ? V : B, { rx: 3 });
  x.lire(`Aire : $${s.a} \\times ${s.b} = ${s.a * s.b}$ carreaux. Périmètre : $${2 * (s.a + s.b)}$`);
} }];
const plier = ["libre", { w: 360, h: 185, init: { t: 0 }, curseurs: { t: { nom: "Déplacer le morceau", min: 0, max: 100, pas: 5, fmt: () => "" } }, dessine: (sc, s, x) => {
  const e = 30, o = 60, y = 30, t = s.t / 100; sc.poly([[o + 60, y], [o + 180, y], [o + 180, y + 120], [o + 60, y + 120]], V, { opacity: .8 }); const d = 180 * t; sc.poly([[o + 60 + d, y], [o + d, y + 120], [o + 60 + d, y + 120]], O, { opacity: .85 }); sc.poly([[o + 180, y], [o + 240, y], [o + 180, y + 120]], V, { opacity: .8 });
  for (let i = 0; i <= 8; i++) sc.seg(o + e * i, y, o + e * i, y + 120, FOND, { opacity: .35 }); for (let j = 0; j <= 4; j++) sc.seg(o, y + e * j, o + 240, y + e * j, FOND, { opacity: .35 });
  x.lire(s.t === 100 ? "C'est devenu un rectangle de 6 sur 4 : **24** carreaux." : "Coupe le triangle orange et glisse-le de l'autre côté.");
} }];
const demi = plan({ pts: { S: [9, 7, O] }, w: 15, h: 9, avant: (d, s) => { const A = { x: 3, y: 1 }, B2 = { x: s.S.x, y: 1 }, H = { x: 3, y: s.S.y }; d.poly([A, B2, s.S, H], "rgba(78,161,255,.15)", { stroke: B, "stroke-dasharray": "5 4" }); d.poly([A, B2, s.S], V, { opacity: .7 }); }, lecture: (s) => { const a = Math.abs(s.S.x - 3), b = s.S.y - 1; return `Rectangle : $${a} \\times ${b} = ${a * b}$. Triangle : la moitié, **${fr(a * b / 2)}**`; } });

export const intro = {
  pourquoi: "Pour peindre un mur ou poser du carrelage, le tour ne suffit pas. Il faut savoir combien de place ça prend **à l'intérieur**. Cette place s'appelle l'aire, et on la mesure avec des petits carrés.",
  savoir: ["mesurer une aire avec des carreaux ;", "calculer l'aire d'un carré, d'un rectangle ;", "ne plus confondre aire et périmètre ;", "changer d'unité d'aire."],
  avant: ["Le périmètre est la longueur du tour."],
};
export const etapes = [
  ...partie("1. Compter des carreaux", [
    { titre: "Le carrelage", ...E("Une pièce rectangulaire est couverte de carreaux.", rect, but("Fabrique un rectangle de **24** carreaux.", (s) => s.a * s.b === 24, { a: 6, b: 4 }, "Une rangée de 6 carreaux, répétée 4 fois. Pas besoin de compter un par un : $6 \\times 4 = 24$.")) },
    cours("L'aire", "L'**aire**, c'est la place qu'occupe une figure, à l'intérieur.\n\nOn la mesure en carrés. Un **centimètre carré**, $1\\ \\text{cm}^2$, c'est un carré de 1 cm de côté. Un **mètre carré**, $1\\ \\text{m}^2$, c'est un carré de 1 m de côté.\n\nRectangle : $\\text{longueur} \\times \\text{largeur}$.\n\nCarré : $\\text{côté} \\times \\text{côté}$."),
    { titre: "Même aire, même tour ?", ...E("Essaie avec 12 carreaux : 6 sur 2, puis 4 sur 3. Regarde le périmètre.", rect, choix("Deux rectangles de même aire ont-ils toujours le même périmètre ?", ["Non", "Oui"], 0, "6 sur 2 : tour de 16. 4 sur 3 : tour de 14. L'aire et le périmètre sont deux choses **différentes**.")) },
    { titre: "Aire ou périmètre ?", ...E("Le tour, ou l'intérieur ?", null, tri("De quoi a-t-on besoin ?", ["Aire", "Périmètre"], [["Peindre un plafond", 0], ["Poser une clôture", 1], ["Semer du gazon", 0], ["Encadrer une photo", 1], ["Acheter de la moquette", 0]], "On recouvre : c'est une aire. On entoure : c'est un périmètre.")) },
  ]),
  ...partie("2. Découper et recoller", [
    { titre: "Un penché devenu droit", ...E("Cette figure penchée n'est pas un rectangle. Mais on peut couper un bout et le recoller.", plier, but("Fabrique un rectangle.", (s) => s.t === 100, { t: 100 }, "Rien n'est ajouté, rien n'est enlevé : l'aire n'a pas changé. Elle vaut 24 carreaux.")) },
    { titre: "La moitié d'un rectangle", ...E("Une diagonale coupe un rectangle en deux triangles identiques. Déplace S.", demi, but("Fabrique un triangle d'aire **12** carreaux.", (s) => Math.abs(s.S.x - 3) * (s.S.y - 1) === 24, { S: { x: 9, y: 5 } }, "Le rectangle autour a 24 carreaux, le triangle en a la moitié.")) },
    { titre: "Une figure composée", ...E("Un salon en forme de L : un rectangle de 5 m sur 4 m, collé à un carré de 2 m de côté.", null, nombre("Quelle est l'aire du salon ?", 24, "$5 \\times 4 = 20$ et $2 \\times 2 = 4$. En tout : 24.", { u: "m²", i: "Calcule chaque morceau séparément." })) },
  ]),
  ...partie("3. Changer d'unité", [
    { titre: "Combien de cm² dans 1 dm² ?", ...E("1 dm, c'est 10 cm. Un carré de 1 dm de côté contient donc 10 rangées de 10 petits carrés.", ["grille", { cols: 10, ligs: 10, nomN: "cm²", init: { n: 10 }, lecture: (s) => `**${s.n}** cm²` }], nombre("Combien y a-t-il de cm² dans 1 dm² ?", 100, "$10 \\times 10 = 100$. Pour les aires, chaque unité vaut **100 fois** la suivante, et pas 10.")) },
    { titre: "Lire dans le tableau", ...E("Il y a **deux** colonnes par unité. Touche une unité.", ["unites", { unites: ["m²", "dm²", "cm²"], depart: 0, valeur: 3.5, dim: 2 }], but("Lis 3,5 m² en dm².", (s) => s.u === 1, { u: 1 }, "3,5 m² = 350 dm².")) },
    { titre: "À toi", ...E("", null, paires("Associe.", [["2 m²", "200 dm²"], ["2 dm²", "200 cm²"], ["0,2 dm²", "20 cm²"], ["2 m² en cm²", "20 000 cm²"]], "De m² à cm², on saute deux rangs : $\\times 100$, puis $\\times 100$ encore.")) },
  ]),
];
export const defi = [E("**Défi.** On double la longueur **et** la largeur d'un rectangle.", rect, choix("Que devient son aire ?", ["Elle est multipliée par 4", "Elle double", "Elle est multipliée par 8"], 0, "Par exemple, 3 sur 2 devient 6 sur 4 : 6 carreaux, puis 24."))];
export const fiche = {
  idee: "L'aire mesure la place à l'intérieur, avec des petits carrés. Le périmètre mesure le tour.",
  cours: [["Rectangle", "Aire = longueur × largeur"], ["Carré", "Aire = côté × côté"], ["Triangle rectangle", "La moitié du rectangle."], ["Unités", "$1\\ \\text{m}^2 = 100\\ \\text{dm}^2$ et $1\\ \\text{dm}^2 = 100\\ \\text{cm}^2$"]],
  methodes: [["Figure compliquée", ["Découpe en rectangles et en triangles.", "Calcule l'aire de chaque morceau.", "Additionne."], "$5 \\times 4 + 2 \\times 2 = 24$"]],
  pieges: [["Confondre aire et périmètre.", "Recouvrir : aire. Entourer : périmètre."], ["$1\\ \\text{m}^2 = 10\\ \\text{dm}^2$", "C'est 100."], ["Carré de côté 5 : $5 \\times 2$.", "$5 \\times 5 = 25$"]],
  test: [["Rectangle 8 cm sur 3 cm : aire ?", "24 cm²"], ["Même rectangle : périmètre ?", "22 cm"], ["500 cm² en dm² ?", "5 dm²"]],
};
export const cartes = [
  formule("Aire d'un rectangle, aire d'un carré", "Rectangle : longueur × largeur\nCarré : côté × côté"),
  formule("Aire ou périmètre : comment choisir ?", "Recouvrir l'intérieur : aire\nFaire le tour : périmètre"),
  formule("1 m² = combien de dm² ? Et 1 dm² en cm² ?", "100 et 100"),
  methode("Calculer l'aire d'une figure compliquée", ["Je découpe en rectangles et triangles", "Je calcule chaque aire", "J'additionne"]),
];
export const retenir = ["Aire : l'intérieur. Périmètre : le tour.", "Rectangle : longueur × largeur.", "Pour les aires, on change d'unité par 100."];
export const labo = rect;
