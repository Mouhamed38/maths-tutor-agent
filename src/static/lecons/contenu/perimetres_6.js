import { E, nombre, but, paires, ordre, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { V, B, O, R, TRAIT, plan } from "./outils.js";


const reg = ["libre", { w: 360, h: 200, init: { a: 3, b: 2, m: 0 }, curseurs: { a: { nom: "Longueur", min: 1, max: 9, fmt: (v) => v + " m" }, b: { nom: "Largeur", min: 1, max: 5, fmt: (v) => v + " m" }, m: { nom: "Marcher", min: 0, max: 100, pas: 1, fmt: () => "" } }, dessine: (sc, s, x) => {
  const e = 30, o = 180 - s.a * e / 2, y = 95 - s.b * e / 2, L = s.a * e, H = s.b * e, P = 2 * (L + H), u = P * s.m / 100; sc.rect(o, y, L, H, "rgba(54,211,153,.15)", { stroke: TRAIT, "stroke-width": 3 });
  const pos = (t) => (t < L ? [o + t, y] : t < L + H ? [o + L, y + t - L] : t < 2 * L + H ? [o + L - (t - L - H), y + H] : [o, y + H - (t - 2 * L - H)]);
  const c = [0, L, L + H, 2 * L + H, P].filter((t) => t < u).concat(u); for (let i = 1; i < c.length; i++) sc.seg(...pos(c[i - 1]), ...(c[i] >= P ? [o, y] : pos(c[i])), O, { "stroke-width": 5, "stroke-linecap": "round" });
  sc.rond(...(u >= P ? [o, y] : pos(u)), 7, V); sc.txt(180, y - 12, s.a + " m", B); sc.txt(o - 18, 99, s.b + " m", B); sc.seg(20, 190, 20 + 300 * u / 840, 190, O, { "stroke-width": 5 });
  x.lire(s.m === 100 ? `Tour complet : $${s.a} + ${s.b} + ${s.a} + ${s.b} = ${2 * (s.a + s.b)}$ m` : "Fais le tour du jardin avec « Marcher ».");
} }];
const roue = ["cercle", {}];

export const intro = {
  pourquoi: "Tu veux mettre une guirlande tout autour de ta fenêtre, ou une clôture autour d'un jardin. Quelle longueur acheter ? Il faut connaître la longueur du **tour**. Et pour une roue, on fait comment ?",
  savoir: ["calculer le tour d'une figure ;", "calculer la longueur d'un cercle ;", "changer d'unité de longueur."],
  avant: ["Additionner et multiplier des nombres à virgule.", "Multiplier et diviser par 10, 100, 1 000."],
};
export const etapes = [
  ...partie("1. Faire le tour", [
    { titre: "Marcher autour", ...E("Voici un jardin. Règle ses dimensions, puis marche tout autour jusqu'au bout.", reg, but("Fabrique un jardin dont le tour mesure **22 m**, et fais le tour complet.", (s) => s.a + s.b === 11 && s.m === 100, { a: 7, b: 4, m: 100 }, "Une longueur et une largeur font la moitié du tour : 11 m. Il y a plusieurs jardins possibles : 7 et 4, 8 et 3, 9 et 2, 6 et 5.", "Longueur plus largeur doit faire la moitié de 22.")) },
    cours("Le périmètre", "Le **périmètre** d'une figure, c'est la longueur de son **tour**.\n\nPour une figure avec des côtés droits : on additionne **tous** les côtés.\n\nPour un rectangle : $2 \\times (\\text{longueur} + \\text{largeur})$.\n\nPour un carré : $4 \\times \\text{côté}$."),
    { titre: "Les côtés cachés", ...E("Dans cette figure en escalier, tous les angles sont droits. Certains côtés ne sont pas marqués.", plan({ w: 15, h: 8, avant: (d) => { d.poly([[3, 1], [12, 1], [12, 4], [8, 4], [8, 7], [3, 7]].map(([x, y]) => ({ x, y })), "rgba(124,111,255,.35)", { stroke: V, "stroke-width": 2.5 }); d.txt({ x: 7.5, y: .2 }, "9 cm", B); d.txt({ x: 1.9, y: 3.8 }, "6 cm", B); d.txt({ x: 13, y: 2.4 }, "3 cm", B); d.txt({ x: 5.5, y: 7.3 }, "5 cm", B); d.txt({ x: 10, y: 4.3 }, "?", O); d.txt({ x: 8.6, y: 5.4 }, "?", O); } }), nombre("Quel est son périmètre ?", 30, "Les deux côtés « ? » mesurent $9 - 5 = 4$ et $6 - 3 = 3$. Total : $9 + 3 + 4 + 3 + 5 + 6 = 30$.", { u: "cm", i: "En haut, les deux morceaux horizontaux font 9 cm en tout." })) },
  ]),
  ...partie("2. Le tour d'un cercle", [
    { titre: "Dérouler une roue", ...E("On ne peut pas mesurer un cercle avec une règle. Alors on le **déroule** ! Les repères montrent 1, 2 et 3 diamètres.", roue, but("Prends un rayon de 4 et déroule en entier.", (s) => s.R === 4 && s.d === 100, { R: 4, d: 100 }, "Le tour mesure un peu plus de **3 diamètres**. C'est vrai pour tous les cercles, petits ou grands !")) },
    cours("Le nombre pi", "« Un peu plus de 3 », c'est un nombre spécial : on l'appelle **pi** et on l'écrit $\\pi$.\n\n$$\\pi \\approx 3,14$$\n\nSon écriture ne s'arrête jamais, alors on utilise une valeur approchée. Le signe $\\approx$ se lit « environ égal à ».\n\n**Longueur du cercle** $= \\pi \\times \\text{diamètre}$\n\nLe diamètre, c'est 2 fois le rayon."),
    exemple("Une roue de vélo", "Son rayon mesure 30 cm. Quelle distance fait-elle en un tour ?", [["Diamètre : $2 \\times 30 = 60$ cm", "On cherche d'abord le diamètre."], ["$\\pi \\times 60$", "C'est la valeur exacte."], ["$3,14 \\times 60 = 188,4$ cm", "C'est une valeur approchée : environ 1,88 m."]]),
    { titre: "À toi", ...E("Une table ronde a un **diamètre** de 100 cm.", null, nombre("Avec $\\pi \\approx 3,14$, quelle est la longueur de son bord ?", 314, "$3,14 \\times 100 = 314$ cm. On avait déjà le diamètre : pas besoin de doubler.", { u: "cm" })) },
  ]),
  ...partie("3. Les unités", [
    { titre: "Du kilomètre au millimètre", ...E("Dans l'ordre : km, hm, dam, m, dm, cm, mm. Chaque unité vaut **10 fois** la suivante. Touche une unité pour lire la même longueur autrement.", ["unites", { unites: ["km", "hm", "dam", "m", "dm", "cm", "mm"], depart: 3, valeur: 2.5 }], but("Lis 2,5 m en **centimètres**.", (s) => s.u === 5, { u: 5 }, "2,5 m = 250 cm.")) },
    { titre: "À toi", ...E("Retiens : 1 km = 1 000 m, 1 m = 100 cm, 1 cm = 10 mm.", null, paires("Associe les longueurs égales.", [["3 km", "3 000 m"], ["30 cm", "0,3 m"], ["30 mm", "3 cm"], ["0,3 km", "300 m"]], "Pour passer au périmètre, tous les côtés doivent être dans la **même** unité.")) },
  ]),
];
export const defi = [E("**Défi.** Une piste est faite de deux lignes droites de 80 m et de deux demi-cercles de diamètre 50 m.", null, nombre("Quelle est la longueur d'un tour ? (prends 3,14)", 317, "Les deux demi-cercles font un cercle entier : $3,14 \\times 50 = 157$. Puis $157 + 80 + 80 = 317$.", { u: "m", i: "Deux demi-cercles font un cercle." }))];
export const fiche = {
  idee: "Le périmètre est la longueur du tour. C'est une longueur : elle se mesure en m, cm, km...",
  cours: [["Polygone", "On additionne tous les côtés."], ["Rectangle, carré", "$2 \\times (L + l)$ et $4 \\times c$"], ["Cercle", "$\\pi \\times \\text{diamètre}$, avec $\\pi \\approx 3,14$"], ["Unités", "km, hm, dam, m, dm, cm, mm : de 10 en 10."]],
  methodes: [["Périmètre d'un cercle", ["Trouve le diamètre (2 fois le rayon).", "Multiplie par $\\pi$.", "Remplace $\\pi$ par 3,14 si on veut une valeur approchée."], "Rayon 30 : $\\pi \\times 60 \\approx 188,4$"]],
  pieges: [["Oublier un côté sans nombre.", "Calcule-le d'abord, puis compte les côtés."], ["Multiplier $\\pi$ par le rayon.", "C'est par le **diamètre**."], ["Additionner des m et des cm.", "Même unité partout."]],
  test: [["Carré de côté 7 cm ?", "28 cm"], ["Cercle de diamètre 10 cm ?", "environ 31,4 cm"], ["450 cm en mètres ?", "4,5 m"]],
};
export const cartes = [
  formule("Qu'est-ce que le périmètre ?", "La longueur du tour d'une figure"),
  formule("Périmètre d'un rectangle", "$2 \\times (\\text{longueur} + \\text{largeur})$"),
  formule("Longueur d'un cercle", "$\\pi \\times \\text{diamètre}$\navec $\\pi \\approx 3,14$"),
  formule("1 km, 1 m, 1 cm : combien dans l'unité plus petite courante ?", "1 km = 1 000 m\n1 m = 100 cm\n1 cm = 10 mm"),
  methode("Périmètre d'un cercle quand on a le rayon", ["Diamètre = 2 × rayon", "Je multiplie par $\\pi$"]),
];
export const retenir = ["Le périmètre, c'est le tour.", "Cercle : un peu plus de 3 fois le diamètre.", "Même unité avant d'additionner."];
export const labo = reg;
