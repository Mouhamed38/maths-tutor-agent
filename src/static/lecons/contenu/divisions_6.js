import { r, E, choix, nombre, but, tri, partie, exemple, cours, formule } from "../dsl.js";
import { fr, arrondi } from "../base.js";
import { V, B, O, R, ENCRE } from "./outils.js";


const partage = ["libre", { w: 360, h: 150, init: { e: 0, d: 0, c: 0 }, curseurs: { e: { nom: "Euros pour chacun", min: 0, max: 3 }, d: { nom: "Pièces de 10 centimes", min: 0, max: 9 } }, dessine: (sc, s, x) => {
  const v = s.e * 10 + s.d, r = 54 - 4 * v; for (let i = 0; i < 4; i++) { const X = 48 + 88 * i; sc.rond(X, 32, 15, V); for (let k = 0; k < s.e; k++) sc.rond(X - 22 + 22 * k, 72, 10, O); for (let k = 0; k < s.d; k++) sc.rond(X - 26 + 13 * (k % 5), 98 + 14 * Math.floor(k / 5), 5.5, B); }
  sc.txt(180, 142, r < 0 ? "Il n'y a pas assez d'argent !" : `Il reste ${fr(r / 10)} € à partager`, r < 0 ? R : ENCRE, { "font-weight": 700 }); x.lire(`Chacun reçoit **${fr(v / 10)} €**`);
} }];

export const intro = {
  pourquoi: "Quatre amis se partagent 5,40 €. Avec des billes, il y aurait un reste. Mais avec de l'argent, on peut faire de la monnaie : changer un euro en pièces de 10 centimes, puis en centimes. C'est l'idée de la division décimale.",
  savoir: ["continuer une division après la virgule ;", "diviser un nombre décimal par un entier ;", "choisir la bonne opération."],
  avant: ["Poser une division euclidienne.", "1 unité = 10 dixièmes = 100 centièmes."],
};
export const etapes = [
  ...partie("1. Faire de la monnaie", [
    { titre: "Partager 5,40 €", ...E("4 amis se partagent 5,40 €. Une pièce orange vaut 1 €, une bleue vaut 10 centimes.", partage, but("Donne le plus possible à chacun.", (s) => s.e === 1 && s.d === 3, { e: 1, d: 3 }, "1,30 € chacun, et il reste 0,20 € : encore 20 centimes, soit 5 centimes chacun. Au final, **1,35 €**. On a changé ce qui restait en plus petite monnaie.")) },
    cours("L'idée", "Quand il y a un reste, on le change en unités plus petites : 1 unité devient 10 dixièmes, 1 dixième devient 10 centièmes.\n\nEt on continue la division. Dès qu'on passe aux dixièmes, on **met la virgule** au quotient."),
  ]),
  ...partie("2. Poser la division", [
    exemple("Un entier divisé par un entier", "$7 \\div 4$", [["Dans 7, combien de fois 4 ? 1 fois, reste 3", "Il reste 3 unités."], ["3 unités = 30 dixièmes. Je mets la virgule", "$7 = 7,0$ : on abaisse un zéro."], ["Dans 30, combien de fois 4 ? 7 fois, reste 2", "$4 \\times 7 = 28$."], ["Dans 20, combien de fois 4 ? 5 fois, reste 0", "On abaisse encore un zéro : des centièmes. C'est fini."], ["$7 \\div 4 = 1,75$", "On vérifie : $4 \\times 1,75 = 7$."]]),
    exemple("Un décimal divisé par un entier", "$25,8 \\div 6$", [["Dans 25, combien de fois 6 ? 4 fois, reste 1", "On s'occupe d'abord des unités."], ["J'abaisse le 8 : c'est un dixième, donc je mets la virgule", "Dès qu'on franchit la virgule du nombre, on la met au quotient."], ["Dans 18, combien de fois 6 ? 3 fois, reste 0", "18 dixièmes."], ["$25,8 \\div 6 = 4,3$", "Ordre de grandeur : $24 \\div 6 = 4$. Cohérent."]]),
    { titre: "À toi", ...E("Pose la division sur une feuille.", null, nombre("$13,5 \\div 5$", 2.7, "Dans 13 : 2 fois, reste 3. J'abaisse le 5 et je mets la virgule : dans 35, 7 fois.", { i: "Mets la virgule quand tu abaisses le 5." })) },
    { titre: "Sans fin", ...E("$10 \\div 3$ : dans 10, 3 fois 3, reste 1. On abaisse un zéro : encore 10, 3 fois, reste 1...", null, choix("Que se passe-t-il ?", ["La division ne s'arrête jamais", "Elle s'arrête au dixième", "Le résultat est 3"], 0, r`$10 \div 3 = 3,333...$ sans fin. On écrit la valeur exacte avec une fraction, $\dfrac{10}{3}$, ou un arrondi : environ 3,33.`)) },
  ]),
  ...partie("3. Quelle opération ?", [
    { titre: "Multiplier ou diviser", ...E("Demande-toi : est-ce que je répète, ou est-ce que je partage ?", null, tri("Range ces problèmes.", ["Multiplication", "Division"], [["6 stylos à 1,20 € : prix total ?", 0], ["6 stylos coûtent 7,20 € : prix d'un stylo ?", 1], ["Un ruban de 3,5 m coupé en 5 : longueur d'un bout ?", 1], ["5 bouts de 0,7 m mis bout à bout : longueur ?", 0]], "On connaît le prix d'un et on en veut plusieurs : on multiplie. On connaît le tout et on veut une part : on divise.")) },
    { titre: "À toi", ...E("Un pack de 6 bouteilles d'eau coûte 2,70 €.", null, nombre("Combien coûte une bouteille ?", .45, "$2,70 \\div 6 = 0,45$ : 45 centimes.", { u: "€", i: "27 dixièmes partagés en 6 : 4, reste 3." })) },
  ]),
];
export const defi = [E("**Défi.** Compare les prix au kilo.", null, choix("3 kg de riz à 5,40 €, ou 5 kg à 8,50 € : lequel est le moins cher au kilo ?", ["Le sac de 5 kg", "Le sac de 3 kg", "C'est pareil"], 0, "$5,40 \\div 3 = 1,80$ et $8,50 \\div 5 = 1,70$."))];
export const fiche = {
  idee: "Dans une division décimale, on change le reste en dixièmes, puis en centièmes, et on continue à partager.",
  cours: [["La virgule", "On la met au quotient quand on abaisse le premier chiffre des dixièmes."], ["Division qui ne s'arrête pas", r`$10 \div 3$ : valeur exacte $\dfrac{10}{3}$, valeur approchée 3,33.`], ["Vérifier", "quotient × diviseur = dividende"]],
  methodes: [["Calculer $25,8 \\div 6$", ["Divise les unités : 25 par 6, 4 fois, reste 1.", "Abaisse le 8 et mets la virgule.", "18 par 6 : 3 fois."], "4,3"]],
  pieges: [["Oublier la virgule : $13,5 \\div 5 = 27$.", "Ordre de grandeur : $15 \\div 5 = 3$. C'est 2,7."], ["Oublier un zéro au quotient : $6,3 \\div 9 = 7$.", "Dans 6, il y a 0 fois 9 : on écrit 0,7."]],
  test: [["$9 \\div 2$ ?", "4,5"], ["$8,4 \\div 4$ ?", "2,1"], ["5 cahiers coûtent 6 € : prix d'un cahier ?", "1,20 €"]],
};
export const cartes = [
  formule("Dans une division, quand met-on la virgule au quotient ?", "Quand on abaisse le chiffre des dixièmes"),
  formule("$7 \\div 4$ et $1 \\div 4$", "1,75 et 0,25"),
  formule("Comment vérifier une division ?", "quotient × diviseur = dividende"),
  formule("Je connais le prix de 6 objets, je veux le prix d'un seul : quelle opération ?", "Une division par 6"),
];
export const retenir = ["Le reste se change en dixièmes, puis en centièmes.", "On met la virgule en abaissant les dixièmes.", "Certaines divisions ne s'arrêtent jamais."];
export const labo = partage;
