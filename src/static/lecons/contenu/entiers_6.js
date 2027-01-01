import { E, choix, nombre, but, paires, ordre, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O } from "./outils.js";
import { numeration } from "./outils_college.js";


const glisse = numeration("47", 0, { max: 6 - 2, min: 0 });
const abaque = ["libre", { w: 360, h: 150, init: { c: 0, d: 0, u: 0, m: 0 }, curseurs: { m: { nom: "Milliers", min: 0, max: 9 }, c: { nom: "Centaines", min: 0, max: 9 }, d: { nom: "Dizaines", min: 0, max: 15 }, u: { nom: "Unités", min: 0, max: 9 } }, dessine: (sc, s, x) => {
  [["m", "1 000", V], ["c", "100", B], ["d", "10", G], ["u", "1", O]].forEach(([k, t, c], i) => { const X = 46 + 90 * i; sc.txt(X, 145, t, c, { "font-weight": 700 }); for (let j = 0; j < s[k]; j++) sc.rect(X - 32 + 23 * (j % 3), 112 - 21 * Math.floor(j / 3), 20, 18, c, { rx: 4 }); });
  const n = 1000 * s.m + 100 * s.c + 10 * s.d + s.u; x.lire(`Le nombre est **${fr(n)}**`);
} }];

export const intro = {
  pourquoi: "Population de la France : 68 millions. Distance de la Terre au Soleil : 150 millions de kilomètres. Avec seulement dix chiffres, on peut écrire tous ces nombres. Le secret, c'est la **place** de chaque chiffre.",
  savoir: ["lire et écrire les grands nombres ;", "savoir ce que vaut chaque chiffre ;", "faire la différence entre chiffre et nombre."],
  avant: ["10 unités font 1 dizaine. 10 dizaines font 1 centaine."],
};
export const etapes = [
  ...partie("1. La place des chiffres", [
    { titre: "Des paquets de dix", ...E("Un petit carré orange vaut 1. Un vert vaut 10, un bleu vaut 100, un violet vaut 1 000. Ajoute des carrés et regarde le nombre.", abaque, but("Fabrique le nombre **3 205**.", (s) => 1000 * s.m + 100 * s.c + 10 * s.d + s.u === 3205, { m: 3, c: 2, d: 0, u: 5 }, "3 milliers, 2 centaines, aucune dizaine et 5 unités. Le **0** est indispensable : il garde la place des dizaines vide.")) },
    { titre: "Trop de dizaines ?", ...E("Mets **12** dizaines, et rien d'autre.", abaque, nombre("Quel nombre lis-tu ?", 120, "12 dizaines, c'est 120 : 10 dizaines font 1 centaine, et il en reste 2.")) },
    cours("Chiffre ou nombre ?", "Il y a 10 **chiffres** : 0, 1, 2, 3, 4, 5, 6, 7, 8 et 9. Ce sont comme les lettres.\n\nUn **nombre** s'écrit avec des chiffres, comme un mot avec des lettres.\n\nDans 4 725 :\n\nle **chiffre** des centaines est 7 : c'est juste celui qu'on voit à cette place ;\n\nle **nombre** de centaines est 47 : dans 4 725, on peut faire 47 paquets de cent."),
    { titre: "À toi", ...E("Regarde le nombre **8 364**.", null, paires("Associe.", [["Chiffre des dizaines", "6"], ["Nombre de dizaines", "836"], ["Chiffre des centaines", "3"], ["Nombre de centaines", "83"]], "Pour le **nombre de** dizaines, on garde tout ce qui est à gauche, dizaines comprises : 836.")) },
  ]),
  ...partie("2. Lire les grands nombres", [
    cours("Des groupes de trois", "Pour lire un grand nombre, on le coupe en tranches de trois chiffres, **en partant de la droite**.\n\n$$52\\,307\\,418$$\n\n52 **millions** 307 **mille** 418.\n\nAprès les millions viennent les **milliards** : 1 milliard, c'est 1 000 millions."),
    { titre: "De la parole à l'écrit", ...E("« Trois millions quarante mille cinq ». Chaque tranche doit avoir **trois** chiffres, sauf la première.", null, choix("Comment l'écrit-on ?", ["3 040 005", "3 40 5", "3 400 005", "3 040 500"], 0, "3 millions, puis 040 mille, puis 005. Les zéros gardent les places.", { 1: "Il manque des zéros : une tranche a trois chiffres." })) },
    { titre: "Décomposer", ...E("On peut écrire un nombre comme une addition : $4\\,072 = 4 \\times 1\\,000 + 7 \\times 10 + 2$.", null, nombre("Quel nombre est égal à $6 \\times 1\\,000 + 5 \\times 100 + 9$ ?", 6509, "6 milliers, 5 centaines, 0 dizaine, 9 unités.", { i: "N'oublie pas la place des dizaines." })) },
  ]),
  ...partie("3. Ranger", [
    { titre: "Lequel est le plus grand ?", ...E("D'abord, on compte les chiffres : celui qui en a le plus est le plus grand. S'il y en a autant, on compare de gauche à droite.", null, choix("Quel est le plus grand nombre ?", ["1 002 300", "998 999", "1 001 999"], 0, "Deux nombres ont 7 chiffres. Aux milliers, 2 est plus grand que 1.", { 1: "Il n'a que 6 chiffres." })) },
    { titre: "Du plus petit au plus grand", ...E("", null, ordre("Range dans l'ordre **croissant**, du plus petit au plus grand.", ["9 980", "10 089", "10 890", "10 908"], [], "Un seul a 4 chiffres : il est le premier. Ensuite, on compare les centaines.")) },
    { titre: "Encadrer", ...E("**Encadrer** un nombre, c'est trouver un nombre juste avant et un juste après.", null, choix("Encadre 4 370 entre deux centaines qui se suivent.", ["4 300 et 4 400", "4 000 et 5 000", "4 360 et 4 380"], 0, "4 370, c'est entre 43 centaines et 44 centaines.", { 1: "Ce sont des milliers.", 2: "Ce sont des dizaines." })) },
  ]),
];
export const defi = [E("**Défi.** Je suis un nombre de 4 chiffres. J'ai 25 centaines. Mon chiffre des unités est 7. La somme de mes quatre chiffres est 18.", null, nombre("Qui suis-je ?", 2547, "25 centaines : 25_ _. $2 + 5 + 7 = 14$, il manque 4 pour les dizaines.", { i: "Écris 2 5 _ 7." }))];
export const fiche = {
  idee: "Un chiffre ne vaut pas la même chose selon sa place. Dans 505, le premier 5 vaut 500, le dernier vaut 5.",
  cours: [["Les rangs", "unités, dizaines, centaines, milliers... Chaque rang vaut 10 fois celui de droite."], ["Lire un grand nombre", "On coupe en tranches de trois à partir de la droite : milliards, millions, mille, unités."], ["Chiffre ou nombre de", "Dans 4 725, le chiffre des centaines est 7. Le nombre de centaines est 47."]],
  methodes: [["Comparer deux nombres entiers", ["Compte les chiffres : le plus long est le plus grand.", "S'ils ont la même longueur, compare de gauche à droite."], "10 890 et 10 908 : aux centaines, 8 est plus petit que 9."]],
  pieges: [["Oublier un zéro : trois mille cinq écrit 35.", "3 005 : il faut garder les places vides."], ["Confondre le chiffre et le nombre de dizaines.", "Dans 364 : chiffre 6, nombre 36."]],
  test: [["Écris « deux millions six mille ».", "2 006 000"], ["Nombre de centaines dans 7 812 ?", "78"], ["Plus grand : 99 999 ou 100 002 ?", "100 002"]],
};
export const cartes = [
  formule("Différence entre « chiffre des centaines » et « nombre de centaines » dans 4 725", "Chiffre des centaines : 7\nNombre de centaines : 47"),
  formule("1 million = combien de milliers ? 1 milliard = combien de millions ?", "1 million = 1 000 milliers\n1 milliard = 1 000 millions"),
  methode("Lire un grand nombre", ["Je coupe en tranches de trois, à partir de la droite", "Je lis chaque tranche : milliards, millions, mille, unités"]),
  methode("Comparer deux nombres entiers", ["Je compte les chiffres", "Même longueur : je compare de gauche à droite"]),
];
export const retenir = ["La valeur d'un chiffre dépend de sa place.", "On lit les grands nombres par tranches de trois.", "Le zéro garde la place vide."];
export const labo = abaque;
