import { E, choix, nombre, but, tri, paires, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, O, cases } from "./outils.js";


const aire = ["libre", { w: 300, h: 260, init: { a: 2, b: 2 }, curseurs: { a: { nom: "Largeur (dixièmes)", min: 1, max: 10 }, b: { nom: "Hauteur (dixièmes)", min: 1, max: 10 } }, dessine: (sc, s, x) => {
  for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) sc.rect(30 + 24 * i, 10 + 24 * (9 - j), 23, 23, i < s.a && j < s.b ? O : "#1a1e38", { rx: 2 }); sc.rect(29, 9, 242, 242, "none", { stroke: V, "stroke-width": 2 });
  x.lire(`$${fr(s.a / 10)} \\times ${fr(s.b / 10)}$ : ${s.a * s.b} petits carrés sur 100, donc **${fr(s.a * s.b / 100)}**`);
} }];
const rect = ["rectangle", { haut: [["20", 6], ["3", 2.4]], gauche: [["10", 4], ["4", 2]], cases: [["200", "30"], ["80", "12"]], fin: "$200 + 30 + 80 + 12 = 322$" }];

export const intro = {
  pourquoi: "2,5 kg de pommes à 3,20 € le kilo : combien vas-tu payer ? Pour le savoir, il faut multiplier deux nombres à virgule. La bonne nouvelle : tu sais déjà presque le faire.",
  savoir: ["multiplier des nombres entiers et décimaux ;", "placer la virgule au bon endroit ;", "contrôler avec un ordre de grandeur."],
  avant: ["Les tables de multiplication.", "Multiplier et diviser par 10, 100, 1 000."],
};
export const etapes = [
  ...partie("1. Multiplier des entiers", [
    { titre: "Découper un rectangle", ...E("$23 \\times 14$, c'est l'aire d'un rectangle. On coupe 23 en 20 + 3, et 14 en 10 + 4. Touche les quatre morceaux.", rect, but("Découvre les quatre morceaux.", (s) => s.vues.length === 4, { vues: ["00", "01", "10", "11"] }, "Quatre multiplications faciles, puis une addition : 322. C'est exactement ce que fait l'opération posée.")) },
    { titre: "Des raccourcis", ...E("On peut changer l'ordre d'une multiplication. Cherche les paires amies : $2 \\times 5 = 10$, $4 \\times 25 = 100$.", null, nombre("$4 \\times 37 \\times 25$", 3700, "$4 \\times 25 = 100$, puis $100 \\times 37 = 3\\,700$.", { i: "Commence par $4 \\times 25$." })) },
  ]),
  ...partie("2. Avec des virgules", [
    { titre: "Un dixième de dixième", ...E("Le grand carré vaut 1. On fabrique un rectangle de 0,3 sur 0,4 et on compte les petits carrés. Chacun est un centième.", aire, but("Fabrique le rectangle $0,3 \\times 0,4$.", (s) => s.a * s.b === 12 && (s.a === 3 || s.a === 4), { a: 3, b: 4 }, "$3 \\times 4 = 12$ petits carrés, donc 12 centièmes : **0,12**. Et pas 1,2 ! Des dixièmes multipliés par des dixièmes donnent des **centièmes**.")) },
    cours("La méthode", "1. On multiplie **sans s'occuper des virgules**.\n\n2. On compte les chiffres après la virgule dans les deux nombres, **en tout**.\n\n3. On place la virgule pour avoir ce nombre de chiffres.\n\nContrairement à l'addition, on n'a pas besoin d'aligner les virgules."),
    exemple("Les pommes", "$2,5 \\times 3,2$", [["$25 \\times 32 = 800$", "On oublie les virgules."], ["1 chiffre + 1 chiffre = 2 chiffres", "Un chiffre après la virgule dans 2,5, un dans 3,2."], ["$8,00 = 8$", "On place la virgule. Les pommes coûtent 8 €."], ["Ordre de grandeur : $3 \\times 3 = 9$", "8 est proche de 9 : c'est cohérent."]]),
    { titre: "À toi", ...E("On sait que $47 \\times 23 = 1\\,081$.", null, paires("Place la virgule.", [["$4,7 \\times 23$", "108,1"], ["$4,7 \\times 2,3$", "10,81"], ["$0,47 \\times 2,3$", "1,081"], ["$47 \\times 2\\,300$", "108 100"]], "Compte les chiffres après la virgule : 1, puis 2, puis 3.")) },
    { titre: "Calcule", ...E("", null, nombre("$0,6 \\times 0,07$", .042, "$6 \\times 7 = 42$. Un chiffre plus deux chiffres : 3 chiffres après la virgule, donc 0,042.", { i: "Combien de chiffres après la virgule en tout ?" })) },
  ]),
  ...partie("3. Plus grand ou plus petit ?", [
    { titre: "Multiplier ne grandit pas toujours", ...E("$8 \\times 0,5$, c'est la moitié de 8.", null, tri("Le résultat est-il plus grand ou plus petit que 8 ?", ["Plus grand que 8", "Plus petit que 8"], [["$8 \\times 1,1$", 0], ["$8 \\times 0,9$", 1], ["$8 \\times 0,05$", 1], ["$8 \\times 2,5$", 0]], "On compare le multiplicateur à 1. Plus petit que 1 : on prend moins d'une fois 8.")) },
    { titre: "Repérer l'erreur", ...E("Sans poser l'opération.", null, choix("Lequel est le résultat de $19,8 \\times 5,1$ ?", ["100,98", "10,098", "1 009,8"], 0, "Environ $20 \\times 5 = 100$.")) },
  ]),
];
export const defi = [E("**Défi.** Utilise $1,5 = 1 + 0,5$.", null, nombre("Calcule de tête $48 \\times 1,5$.", 72, "48, plus la moitié de 48 : $48 + 24 = 72$."))];
export const fiche = {
  idee: "On multiplie comme des entiers, puis on place la virgule en comptant les chiffres après la virgule.",
  cours: [["Vocabulaire", "Le résultat d'une multiplication est un **produit**. Les nombres multipliés sont les **facteurs**."], ["Placer la virgule", "Nombre de chiffres après la virgule du produit : la somme de ceux des facteurs."], ["Comparer à 1", "Multiplier par un nombre plus petit que 1 donne un résultat plus petit."]],
  methodes: [["Calculer $2,5 \\times 3,2$", ["$25 \\times 32 = 800$", "$1 + 1 = 2$ chiffres après la virgule.", "8,00 = 8"], ""]],
  pieges: [["$0,3 \\times 0,4 = 1,2$", "C'est 0,12 : des centièmes."], ["Aligner les virgules pour multiplier.", "C'est pour l'addition. Ici, on les compte."]],
  test: [["$0,2 \\times 0,3$ ?", "0,06"], ["$1,2 \\times 5$ ?", "6"], ["$250 \\times 4$ ?", "1 000"]],
};
export const cartes = [
  formule("$0,3 \\times 0,4 =$ ?", "0,12, et pas 1,2"),
  methode("Multiplier deux nombres décimaux", ["Je multiplie sans les virgules", "Je compte les chiffres après la virgule, en tout", "Je place la virgule"]),
  formule("Multiplier par un nombre plus petit que 1 donne un résultat...", "Plus petit que le nombre de départ"),
  formule("$25 \\times 4$ et $125 \\times 8$", "$100$ et $1\\,000$"),
];
export const retenir = ["On multiplie sans les virgules, puis on compte les chiffres.", "Dixièmes × dixièmes = centièmes.", "On vérifie avec un ordre de grandeur."];
export const labo = aire;
