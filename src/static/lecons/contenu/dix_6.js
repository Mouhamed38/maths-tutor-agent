import { r, E, choix, nombre, but, tri, paires, pas, partie, cours, formule } from "../dsl.js";
import { numeration } from "./outils_college.js";


const jeu = (c, r, p) => numeration(c, r, { max: 3, min: -3, ...p });

export const intro = {
  pourquoi: "Multiplier par 10, par 100, par 1 000 : ce sont les calculs les plus faciles... à condition d'avoir compris. On entend souvent « on ajoute un zéro ». C'est faux dès qu'il y a une virgule !",
  savoir: ["multiplier et diviser par 10, 100, 1 000 ;", "multiplier par 0,1, 0,01 et 0,001."],
  avant: ["Chaque rang vaut 10 fois celui de droite.", "Après la virgule : dixièmes, centièmes, millièmes."],
};
export const etapes = [
  ...partie("1. Les chiffres se déplacent", [
    { titre: "Une machine à glisser", ...E("Voici 3,42. Appuie sur « × 10 ».", jeu("342", -2), but("Obtiens **342**.", (s) => s.d === 2, { d: 2 }, "Deux fois × 10, c'est × 100. Chaque chiffre a avancé de 2 rangs : les 3 unités sont devenues 3 centaines. La virgule, elle, n'a pas bougé.")) },
    { titre: "Dans l'autre sens", ...E("Voici 75. Appuie sur « ÷ 10 ».", jeu("75", 0), but("Obtiens **0,75**.", (s) => s.d === -2, { d: -2 }, "$75 \\div 100 = 0,75$. Chaque chiffre est devenu 100 fois plus petit.")) },
    cours("La règle", "**× 10** : chaque chiffre avance d'un rang vers la gauche, il vaut 10 fois plus.\n\n**× 100** : deux rangs. **× 1 000** : trois rangs.\n\n**÷ 10, ÷ 100, ÷ 1 000** : pareil, mais vers la droite.\n\nOn met des zéros seulement s'il y a des places vides : $4,5 \\times 100 = 450$."),
    { titre: "Ajouter un zéro ?", ...E("« Pour multiplier par 10, on ajoute un zéro. » Essayons avec 2,5.", null, choix("$2,5 \\times 10 =$ ?", ["25", "2,50", "20,5"], 0, "2,50, c'est encore 2,5 ! Le 2 devient 2 dizaines et le 5 devient 5 unités : 25.")) },
    { titre: "À toi", ...E("", null, paires("Associe.", [["$0,36 \\times 10$", "3,6"], ["$0,36 \\times 1\\,000$", "360"], ["$36 \\div 100$", "0,36"], ["$36 \\div 1\\,000$", "0,036"]], "Compte les zéros : c'est le nombre de rangs.")) },
  ]),
  ...partie("2. Multiplier par 0,1", [
    { titre: "Un dixième de", ...E(r`0,1, c'est un dixième : $\dfrac{1}{10}$. Prendre un dixième d'un gâteau, c'est le couper en 10.`, null, choix("$40 \\times 0,1$, c'est donc...", ["$40 \\div 10 = 4$", "$40 \\times 10 = 400$", "$40 - 10 = 30$"], 0, "Multiplier par 0,1, c'est **diviser par 10**. Eh oui, une multiplication peut rendre plus petit !")) },
    cours("Le résumé", "$\\times\\ 0,1$, c'est comme $\\div\\ 10$.\n\n$\\times\\ 0,01$, c'est comme $\\div\\ 100$.\n\n$\\times\\ 0,001$, c'est comme $\\div\\ 1\\,000$."),
    { titre: "Plus grand ou plus petit ?", ...E("Sans calculer.", null, tri("Le résultat est-il plus grand ou plus petit que 52 ?", ["Plus grand", "Plus petit"], [["$52 \\times 100$", 0], ["$52 \\times 0,1$", 1], ["$52 \\div 10$", 1], ["$52 \\times 0,01$", 1]], "Multiplier par un nombre plus petit que 1 donne un résultat plus petit.")) },
    { titre: "À toi", ...E("", jeu("68", 0), nombre("$68 \\times 0,01$", .68, "Comme $68 \\div 100$.", { i: "0,01, c'est un centième. Sers-toi de la figure." })) },
  ]),
];
export const defi = [E("**Défi.** Trouve le nombre manquant.", null, nombre("$4,7 \\times \\ldots = 4\\,700$", 1000, "Les 4 unités deviennent 4 milliers : trois rangs, donc × 1 000."))];
export const fiche = {
  idee: "Multiplier par 10 rend chaque chiffre 10 fois plus grand : il change de colonne. La virgule ne bouge pas, ce sont les chiffres qui glissent.",
  cours: [["Multiplier", "× 10 : 1 rang vers la gauche. × 100 : 2 rangs. × 1 000 : 3 rangs."], ["Diviser", "Même chose vers la droite."], ["Par 0,1 ; 0,01 ; 0,001", "C'est diviser par 10 ; 100 ; 1 000."]],
  methodes: [["Calculer $0,36 \\times 1\\,000$", ["3 zéros : 3 rangs.", "3 dixièmes deviennent 3 centaines, 6 centièmes deviennent 6 dizaines.", "On complète la place vide avec un zéro."], "360"]],
  pieges: [["$2,5 \\times 10 = 2,50$", "C'est 25."], ["$40 \\times 0,1 = 400$", "C'est 4 : un dixième de 40."]],
  test: [["$7,03 \\times 100$ ?", "703"], ["$5 \\div 1\\,000$ ?", "0,005"], ["$320 \\times 0,1$ ?", "32"]],
};
export const cartes = [
  formule("Multiplier par 0,1, c'est comme...", "Diviser par 10"),
  formule("$2,5 \\times 10 =$ ?", "25, et pas 2,50"),
  formule("Multiplier par 100 : que font les chiffres ?", "Ils avancent de 2 rangs vers la gauche : chacun vaut 100 fois plus"),
  formule("$36 \\div 1\\,000 =$ ?", "0,036"),
];
export const retenir = ["Les chiffres changent de rang : autant de rangs que de zéros.", "× 0,1, c'est ÷ 10."];
export const labo = jeu("342", -2);
