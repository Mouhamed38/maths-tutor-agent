import { r, E, choix, nombre, but, tri, paires, ordre, pas, proche, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { B, plus } from "./outils.js";


const loupe = ["droite", { min: 2, max: 3, grad: .1, pas: .1, etiq: (v) => (Number.isInteger(v) ? fr(v) : ""), points: [{ nom: "A", x: 2.2 }], lecture: (s) => `A est à **${fr(s.A)}**` }];
const fin = ["droite", { min: 4.5, max: 4.6, grad: .01, pas: .01, etiq: (v) => (Math.round(v * 100) % 10 ? "" : fr(v)), points: [{ nom: "B", x: 4.51 }], lecture: (s) => `B est à **${fr(s.B)}**` }];
const arr = ["droite", { min: 7, max: 8, grad: .1, pas: .1, etiq: (v) => (Number.isInteger(v) ? fr(v) : ""), points: [{ nom: "C", x: 7.2 }], lecture: (s) => `${fr(s.C)} est à ${fr(s.C - 7)} de 7 et à ${fr(8 - s.C)} de 8` }];

export const intro = {
  pourquoi: "Au saut en hauteur, 1,8 m et 1,75 m : qui a gagné ? Beaucoup de gens se trompent, parce que 75 paraît plus grand que 8. Une droite graduée va tout éclaircir.",
  savoir: ["placer un nombre décimal sur une droite graduée ;", "comparer et ranger des décimaux ;", "donner un arrondi."],
  avant: ["Après la virgule : dixièmes, centièmes, millièmes.", "3,5 = 3,50"],
};
export const etapes = [
  ...partie("1. Sur la droite", [
    { titre: "Couper en dix", ...E("Entre 2 et 3, il y a 10 petits intervalles. Chacun vaut donc 1 dixième : 0,1.", loupe, but("Place A à **2,7**.", (s) => proche(s.A, 2.7), { A: 2.7 }, "On part de 2 et on avance de 7 petits traits. Le nombre qui repère un point s'appelle son **abscisse**.")) },
    { titre: "Zoomer", ...E("On zoome entre 4,5 et 4,6. De nouveau 10 intervalles : chacun vaut 1 centième, 0,01.", fin, but("Place B à **4,58**.", (s) => proche(s.B, 4.58), { B: 4.58 }, "4,5 puis 8 centièmes. On peut toujours zoomer : entre deux nombres décimaux, il y en a toujours d'autres.")) },
    { titre: "Lire la graduation", ...E("Avant de lire, on cherche combien vaut **un** petit intervalle. Entre 10 et 11, il y a 5 intervalles égaux.", null, nombre("Combien vaut un intervalle ?", .2, r`1 partagé en 5 : 0,2. Les traits sont à 10,2 ; 10,4 ; 10,6 ; 10,8.`, { i: "Cherche un nombre qui, répété 5 fois, fait 1." })) },
  ]),
  ...partie("2. Comparer", [
    { titre: "Le piège", ...E("1,8 et 1,75. Pour comparer facilement, on écrit **autant de chiffres** après la virgule : 1,80 et 1,75.", null, choix("Quel est le plus grand ?", ["1,8", "1,75", "Ils sont égaux"], 0, "80 centièmes, c'est plus que 75 centièmes. Ou bien : aux dixièmes, 8 est plus grand que 7.", { 1: "Compare d'abord les dixièmes : 8 et 7." })) },
    cours("La méthode", "1. On compare les **parties entières**. La plus grande gagne.\n\n2. Si elles sont égales, on compare les **dixièmes**.\n\n3. Puis les **centièmes**, et ainsi de suite.\n\nLes signes : $<$ se lit « plus petit que », $>$ se lit « plus grand que ». La pointe est du côté du petit : $2 < 5$."),
    { titre: "Vrai ou faux ?", ...E("", null, tri("Range ces comparaisons.", ["Vrai", "Faux"], [["$4,3 > 4,28$", 0], ["$0,09 > 0,1$", 1], ["$12,5 = 12,50$", 0], ["$7,04 > 7,4$", 1], ["$3,999 < 4$", 0]], "0,09, c'est 0 dixième : plus petit que 0,1. Et 7,04 a 0 dixième, 7,4 en a 4.")) },
    { titre: "Ranger", ...E("", null, ordre("Range du plus petit au plus grand.", ["5,06", "5,1", "5,16", "5,6"], [], "Aux dixièmes : 0, puis 1, puis 1 encore (5,10 et 5,16), puis 6.")) },
    { titre: "Entre les deux", ...E("**Intercaler**, c'est trouver un nombre entre deux autres.", null, choix("Lequel est entre 3,4 et 3,5 ?", ["3,42", "3,6", "3,05", "Il n'y en a pas"], 0, "3,40 < 3,42 < 3,50. Il y en a même une infinité.")) },
  ]),
  ...partie("3. Arrondir", [
    { titre: "Le plus proche", ...E("**Arrondir à l'unité**, c'est choisir le nombre entier le plus proche.", arr, but("Place C à un endroit où il est plus proche de **8**.", (s) => s.C > 7.5, { C: 7.7 }, "À partir de 7,6, on est plus près de 8. Pour 7,5, pile au milieu, on a décidé de prendre le plus grand : 8.")) },
    cours("La règle", "On regarde le chiffre juste **à droite** de là où on coupe.\n\n0, 1, 2, 3 ou 4 : on ne change rien.\n\n5, 6, 7, 8 ou 9 : on ajoute 1.\n\n6,83 arrondi au dixième : après le 8, il y a un 3, donc **6,8**.\n\n6,87 arrondi au dixième : après le 8, il y a un 7, donc **6,9**."),
    { titre: "À toi", ...E("", null, paires("Arrondis 14,276.", [["à l'unité", "14"], ["au dixième", "14,3"], ["au centième", "14,28"]], "À l'unité, on regarde le 2. Au dixième, le 7. Au centième, le 6.")) },
  ]),
];
export const defi = [E("**Défi.** Un nombre a deux chiffres après la virgule. Arrondi au dixième, il donne 2,5.", null, nombre("Quel est le **plus petit** nombre possible ?", 2.45, "2,45 s'arrondit à 2,5, mais 2,44 s'arrondit à 2,4.", { i: "Quel chiffre des centièmes fait monter ?" }))];
export const fiche = {
  idee: "On compare rang par rang, de gauche à droite. Le nombre de chiffres après la virgule ne dit rien.",
  cours: [["Comparer", "Partie entière, puis dixièmes, puis centièmes..."], ["Encadrer", "$3 < 3,42 < 4$ : encadrement entre deux entiers."], ["Arrondir", "On prend le nombre le plus proche. Chiffre suivant 5 ou plus : on monte."]],
  methodes: [["Comparer 1,8 et 1,75", ["Écris autant de chiffres après la virgule : 1,80 et 1,75.", "Compare : 80 centièmes contre 75."], "$1,8 > 1,75$"], ["Arrondir au dixième", ["Repère le chiffre des dixièmes.", "Regarde le chiffre juste après.", "5 ou plus : ajoute 1 aux dixièmes."], "6,87 donne 6,9"]],
  pieges: [["1,75 > 1,8 car 75 > 8", "8 dixièmes, c'est 80 centièmes."], ["Dire qu'il n'y a rien entre 3,4 et 3,5.", "3,41 ; 3,42 ; 3,457... il y en a une infinité."]],
  test: [["Compare 0,3 et 0,27.", "$0,3 > 0,27$"], ["Arrondi à l'unité de 9,5 ?", "10"], ["Un nombre entre 6 et 6,1 ?", "6,05 par exemple"]],
};
export const cartes = [
  methode("Comparer deux nombres décimaux", ["Je compare les parties entières", "Si elles sont égales : les dixièmes, puis les centièmes"]),
  formule("1,8 ou 1,75 : lequel est le plus grand ?", "1,8, car 1,80 > 1,75"),
  formule("Que veulent dire $<$ et $>$ ?", "$<$ : plus petit que\n$>$ : plus grand que\nLa pointe est du côté du petit"),
  methode("Arrondir un nombre", ["Je regarde le chiffre juste à droite de là où je coupe", "0 à 4 : je ne change rien", "5 à 9 : j'ajoute 1"]),
];
export const retenir = ["On compare de gauche à droite, rang par rang.", "1,8 = 1,80 : on peut compléter avec des zéros.", "Arrondir : si le chiffre suivant est 5 ou plus, on monte."];
export const labo = loupe;
