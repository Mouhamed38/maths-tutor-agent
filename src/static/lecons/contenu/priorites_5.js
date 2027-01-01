import { r, E, choix, nombre, but, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { V, O, DOUX, NOIR } from "./outils.js";


const pop = ["libre", { w: 360, h: 120, init: { p: 2, b: 3 }, curseurs: { p: { nom: "Places à 5 €", min: 1, max: 5 }, b: { nom: "Cornets à 2 €", min: 0, max: 5 } }, dessine: (sc, s, x) => { for (let i = 0; i < s.p; i++) { sc.rect(10 + 66 * i, 14, 58, 36, V, { rx: 5 }); sc.txt(39 + 66 * i, 38, "5 €", NOIR, { "font-weight": 700 }); } for (let i = 0; i < s.b; i++) { sc.poly([[14 + 66 * i, 66], [64 + 66 * i, 66], [56 + 66 * i, 106], [22 + 66 * i, 106]], O); sc.txt(39 + 66 * i, 92, "2 €", NOIR, { "font-weight": 700 }); } x.lire(`$${s.p} \\times 5 + ${s.b} \\times 2 = ${5 * s.p} + ${2 * s.b} = \\mathbf{${5 * s.p + 2 * s.b}}$ €`); } }];
const par = ["libre", { w: 360, h: 120, init: { z: 0 }, choix: "z", boutons: [["Sans parenthèses", 0], ["Avec parenthèses", 1]], dessine: (sc, s, x) => { const n = s.z ? 3 : 1; for (let i = 0; i < 3; i++) { sc.rect(40 + 100 * i, 20, 40, 40, V, { rx: 5 }); sc.txt(60 + 100 * i, 46, "4", NOIR, { "font-weight": 700 }); const q = s.z ? i : 2.55; if (i < n) { sc.rect(82 + 100 * q, 20, 20, 40, O, { rx: 5 }); sc.txt(92 + 100 * q, 46, "2", NOIR, { "font-weight": 700 }); } } sc.txt(180, 100, s.z ? "3 paquets de (4 + 2)" : "3 paquets de 4, puis 2 en plus", DOUX, { "font-size": 15 }); x.lire(s.z ? "$3 \\times (4 + 2) = 3 \\times 6 = \\mathbf{18}$" : "$3 \\times 4 + 2 = 12 + 2 = \\mathbf{14}$"); } }];

export const intro = {
  pourquoi: "Combien font $2 + 3 \\times 4$ ? Une personne répond 20, une autre 14. Une seule a raison ! Pour que tout le monde trouve la même chose, on a choisi des règles de priorité, comme sur la route.",
  savoir: ["savoir quelle opération faire en premier ;", "utiliser des parenthèses ;", "traduire une phrase en calcul, et l'inverse."],
  avant: ["Les quatre opérations."],
};
export const etapes = [
  ...partie("1. Qui passe en premier ?", [
    { titre: "Au cinéma", ...E("Tu achètes des places à 5 € et des cornets de pop-corn à 2 €. Règle la commande et regarde le calcul.", pop, but("Commande **3 places** et **4 cornets**.", (s) => s.p === 3 && s.b === 4, { p: 3, b: 4 }, "$3 \\times 5 + 4 \\times 2 = 15 + 8 = 23$ €. On calcule d'abord le prix des places et celui des cornets, **puis** on additionne. Les multiplications passent avant.")) },
    cours("La règle", "Sans parenthèses :\n\n1. d'abord les **multiplications** et les **divisions** ;\n\n2. ensuite les **additions** et les **soustractions**.\n\nSi les opérations sont de même niveau, on va **de gauche à droite** : $10 - 4 + 3 = 6 + 3 = 9$."),
    exemple("Ligne après ligne", "$20 - 3 \\times 4 + 5$", [["$20 - \\underline{3 \\times 4} + 5$", "On souligne l'opération prioritaire."], ["$20 - 12 + 5$", "On recopie tout le reste, sans rien oublier."], ["$8 + 5$", "Même niveau : de gauche à droite."], ["$13$", ""]]),
    { titre: "À toi", ...E("", null, nombre("$2 + 3 \\times 4$", 14, "$3 \\times 4 = 12$ d'abord, puis $2 + 12 = 14$. Trouver 20, c'est avoir additionné trop tôt.")) },
    { titre: "De gauche à droite", ...E("", null, nombre("$24 \\div 4 \\times 2$", 12, "$24 \\div 4 = 6$, puis $6 \\times 2 = 12$. Division et multiplication sont de même niveau.", { i: "Même niveau : commence par la gauche." })) },
  ]),
  ...partie("2. Les parenthèses", [
    { titre: "Changer l'ordre", ...E("Compare les deux calculs.", par, choix("À quoi servent les parenthèses ?", ["À dire : calcule ceci en premier", "À multiplier plus vite", "À rien, c'est décoratif"], 0, "$3 \\times (4 + 2)$ : on veut 3 fois **tout** le paquet.")) },
    { titre: "Plusieurs étages", ...E("On commence par les parenthèses les plus **à l'intérieur**.", null, pas("Calcule $2 \\times (15 - (4 + 3))$.", [["Par quoi commencer ?", [["$4 + 3 = 7$", true], ["$2 \\times 15 = 30$", false, "Une parenthèse attend."], ["$15 - 4 = 11$", false, "Il y a des parenthèses encore plus à l'intérieur."]], "Choisis."], ["$2 \\times (15 - 7)$", [["$2 \\times 8$", true], ["$30 - 7$", false, "On finit d'abord la parenthèse."]], "Continue."]], "$2 \\times 8 = 16$", "")) },
    { titre: "Un trait de fraction", ...E(r`Dans $\dfrac{10 + 8}{4 + 5}$, le trait joue le rôle de parenthèses : $(10 + 8) \div (4 + 5)$.`, null, nombre("Combien cela vaut-il ?", 2, "$18 \\div 9 = 2$.", { i: "Calcule le haut, puis le bas." })) },
  ]),
  ...partie("3. Des mots aux calculs", [
    cours("Le nom vient de la dernière opération", "Le résultat d'une addition est une **somme**, d'une soustraction une **différence**, d'une multiplication un **produit**, d'une division un **quotient**.\n\nPour nommer un calcul entier, on regarde l'opération faite **en dernier**.\n\n$3 \\times (4 + 2)$ : la dernière est la multiplication. C'est le **produit** de 3 par la somme de 4 et 2."),
    { titre: "Traduire", ...E("", null, paires("Associe.", [["La somme de 5 et du produit de 2 par 3", "$5 + 2 \\times 3$"], ["Le produit de 5 par la somme de 2 et 3", "$5 \\times (2 + 3)$"], ["La différence de 5 et de 2, divisée par 3", "$(5 - 2) \\div 3$"], ["Le produit de la somme de 5 et 2 par 3", "$(5 + 2) \\times 3$"]], "Le premier mot donne la dernière opération.")) },
    { titre: "Un problème, un seul calcul", ...E("Tu as 50 €. Tu achètes 3 BD à 9 € et un livre à 12 €.", null, choix("Quel calcul donne ce qu'il te reste ?", ["$50 - (3 \\times 9 + 12)$", "$50 - 3 \\times 9 + 12$", "$(50 - 3) \\times 9 + 12$"], 0, "On enlève **tout** ce qui est dépensé : les parenthèses sont nécessaires. Il reste $50 - 39 = 11$ €.", { 1: "Ici, on **ajouterait** les 12 € au lieu de les enlever." })) },
  ]),
];
export const defi = [E("**Défi.** Place une seule paire de parenthèses dans $4 + 2 \\times 6 - 1$ pour trouver **35**.", null, choix("Où les mettre ?", ["$(4 + 2) \\times 6 - 1$", "$4 + 2 \\times (6 - 1)$", "$4 + (2 \\times 6) - 1$"], 0, "$6 \\times 6 - 1 = 35$. Les autres donnent 14 et 15."))];
export const fiche = {
  idee: "Parenthèses, puis × et ÷, puis + et −. À égalité, de gauche à droite.",
  cours: [["Ordre", "1. Parenthèses. 2. × et ÷. 3. + et −."], ["Trait de fraction", "Il remplace des parenthèses en haut et en bas."], ["Vocabulaire", "Somme, différence, produit, quotient : le nom vient de la dernière opération."]],
  methodes: [["Calculer une expression", ["Souligne l'opération prioritaire.", "Calcule-la, recopie tout le reste.", "Recommence à la ligne suivante."], "$20 - 3 \\times 4 + 5 = 20 - 12 + 5 = 8 + 5 = 13$"]],
  pieges: [["$2 + 3 \\times 4 = 20$", "La multiplication d'abord : 14."], ["$10 - 4 + 3 = 3$", "De gauche à droite : 9."]],
  test: [["$7 \\times 2 + 6$ ?", "20"], ["$7 \\times (2 + 6)$ ?", "56"], ["$18 - 6 \\div 2$ ?", "15"]],
};
export const cartes = [
  formule("L'ordre des priorités", "1. Les parenthèses\n2. × et ÷\n3. + et −\nÀ égalité : de gauche à droite"),
  formule("$2 + 3 \\times 4 =$ ?", "14"),
  formule("Somme, différence, produit, quotient", "Résultats de + , − , × , ÷"),
  methode("Calculer une longue expression", ["Je souligne l'opération prioritaire", "Je la calcule et je recopie le reste", "Je recommence à la ligne"]),
];
export const retenir = ["Parenthèses, puis × et ÷, puis + et −.", "À égalité, de gauche à droite."];
export const labo = pop;
