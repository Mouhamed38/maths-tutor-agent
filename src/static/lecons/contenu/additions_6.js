import { E, choix, nombre, but, paires, pas, proche, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, ENCRE } from "./outils.js";


const droite = (p) => ["droite", { min: 0, max: 5, grad: .5, pas: .1, etiq: (v) => (Number.isInteger(v) ? fr(v) : ""), points: [{ nom: "A", x: 2.4, fixe: true }, { nom: "B", x: 2.5 }], ...p }];
const pose = ["libre", { w: 360, h: 160, init: { k: 0 }, curseurs: { k: { nom: "Glisser 3,8", min: 0, max: 4, fmt: () => "" } }, dessine: (sc, s, x) => {
  const X = (i) => 110 + 34 * i, d = s.k - 1; [["1", 0], ["2", 1], [",", 1.5], ["4", 2], ["5", 3]].forEach(([c, i]) => sc.txt(X(i), 50, c, ENCRE, { "font-size": 26, "font-weight": 700 }));
  [["3", 0], [",", .5], ["8", 1]].forEach(([c, i]) => sc.txt(X(i + d), 92, c, s.k === 2 ? G : O, { "font-size": 26, "font-weight": 700 })); sc.txt(58, 92, "+", ENCRE, { "font-size": 26 }); sc.seg(50, 106, 260, 106, ENCRE, { "stroke-width": 2 }); sc.seg(X(1.5) + 1, 20, X(1.5) + 1, 145, V, { "stroke-dasharray": "4 4" });
  if (s.k === 2) [["1", 0], ["6", 1], [",", 1.5], ["2", 2], ["5", 3]].forEach(([c, i]) => sc.txt(X(i), 138, c, G, { "font-size": 26, "font-weight": 700 }));
  x.lire(s.k === 2 ? "Les virgules sont alignées : on peut additionner." : "Les unités doivent être sous les unités.");
} }];

export const intro = {
  pourquoi: "Un sandwich à 4,50 € et une boisson à 1,80 €. Combien en tout ? Combien va-t-on te rendre sur 10 € ? Additionner et soustraire des nombres à virgule, tu en as besoin tous les jours.",
  savoir: ["poser une addition et une soustraction à virgule ;", "calculer malin de tête ;", "vérifier avec un ordre de grandeur."],
  avant: ["10 dixièmes font 1 unité.", "3 = 3,00"],
};
export const etapes = [
  ...partie("1. Poser correctement", [
    { titre: "Chacun à sa place", ...E("On veut calculer $12,45 + 3,8$. On ne peut additionner que des choses pareilles : des unités avec des unités, des dixièmes avec des dixièmes.", pose, but("Glisse 3,8 au bon endroit.", (s) => s.k === 2, { k: 2 }, "Le 3 sous le 2 (unités), le 8 sous le 4 (dixièmes). Les **virgules sont l'une sous l'autre**.")) },
    exemple("L'addition posée", "$12,45 + 3,8$", [["$12,45 + 3,80$", "On complète avec un zéro : 3,8 = 3,80."], ["Centièmes : $5 + 0 = 5$", "On commence par la droite."], ["Dixièmes : $4 + 8 = 12$", "12 dixièmes, c'est 1 unité et 2 dixièmes : j'écris 2 et je **retiens** 1."], ["Unités : $2 + 3 + 1 = 6$", "On n'oublie pas la retenue. Et 1 dizaine."], ["$16,25$", "Vérification : $12 + 4 = 16$. C'est cohérent."]]),
    { titre: "À toi", ...E("Pose l'opération sur une feuille, en alignant les virgules.", null, nombre("$27,6 + 8,57$", 36.17, "$27,60 + 8,57$. Dixièmes : $6 + 5 = 11$, je retiens 1.", { i: "27,6 = 27,60" })) },
  ]),
  ...partie("2. Soustraire", [
    { titre: "L'écart", ...E("Soustraire, c'est aussi chercher **l'écart** entre deux nombres. De 2,4 à 4 : on avance jusqu'à 3, puis jusqu'à 4.", droite({ lecture: (s) => `De 2,4 à ${fr(s.B)}, il y a **${fr(s.B - 2.4)}**` }), but("Place B à 4 et lis l'écart.", (s) => proche(s.B, 4), { B: 4 }, "0,6 pour aller à 3, puis 1 pour aller à 4 : 1,6. Donc $4 - 2,4 = 1,6$. C'est comme cela qu'on rend la monnaie.")) },
    exemple("La soustraction posée", "$15 - 6,75$", [["$15,00 - 6,75$", "On ajoute les zéros qui manquent : c'est **le** piège."], ["Centièmes : $10 - 5 = 5$", "0 moins 5 est impossible : on prend 10 centièmes, et on ajoutera 1 en bas, aux dixièmes."], ["Dixièmes : $10 - 8 = 2$", "$7 + 1 = 8$ en bas. Encore une retenue."], ["Unités : $15 - 7 = 8$", "$6 + 1 = 7$."], ["$8,25$", "On vérifie en additionnant : $8,25 + 6,75 = 15$."]]),
    { titre: "À toi", ...E("Tu as un billet de 20 € et tu dépenses 12,35 €.", null, nombre("Combien te rend-on ?", 7.65, "$20,00 - 12,35 = 7,65$.", { u: "€", i: "Avance de 12,35 à 13, puis de 13 à 20." })) },
  ]),
  ...partie("3. Calculer malin", [
    { titre: "Des amis qui vont ensemble", ...E("Dans une addition, on peut changer l'ordre. On cherche des nombres qui font un compte rond : $2,7 + 5,4 + 1,3$.", null, nombre("Calcule de tête.", 9.4, "$2,7 + 1,3 = 4$, puis $4 + 5,4 = 9,4$.", { i: "Lesquels font un nombre entier ?" })) },
    { titre: "Complète à 1", ...E("", null, paires("Trouve ce qui manque pour faire 1.", [["0,3", "0,7"], ["0,45", "0,55"], ["0,08", "0,92"], ["0,9", "0,1"]], "$0,45 + 0,55 = 1,00$. Attention : 0,65 donnerait 1,10.")) },
    { titre: "Ordre de grandeur", ...E("Avant de calculer, on remplace par des nombres ronds, proches. Cela permet de repérer une grosse erreur.", null, choix("$48,9 + 31,25$, c'est environ...", ["80", "800", "36"], 0, "$50 + 30 = 80$. Le vrai résultat est 80,15.")) },
  ]),
];
export const defi = [E("**Défi.** Trois longueurs mises bout à bout font 10 m. La première mesure 3,6 m, la deuxième 1,25 m de plus que la première.", null, nombre("Combien mesure la troisième ?", 1.55, "Deuxième : $3,6 + 1,25 = 4,85$. Puis $10 - 3,6 - 4,85 = 1,55$.", { u: "m", i: "Calcule d'abord la deuxième." }))];
export const fiche = {
  idee: "On additionne ce qui va ensemble : les virgules doivent être alignées.",
  cours: [["Poser", "Unités sous unités, dixièmes sous dixièmes. On complète avec des zéros."], ["Vocabulaire", "Une addition donne une **somme**. Une soustraction donne une **différence**."], ["Vérifier", "$15 - 6,75 = 8,25$ car $8,25 + 6,75 = 15$"]],
  methodes: [["Poser $15 - 6,75$", ["Écris 15,00 pour avoir autant de chiffres.", "Aligne les virgules.", "Commence par la droite, avec les retenues."], "8,25"]],
  pieges: [["Aligner les nombres à droite, comme les entiers.", "On aligne les **virgules**."], ["$15 - 6,75 = 9,75$", "Il faut écrire 15,00."], ["$0,7 + 0,5 = 0,12$", "7 + 5 = 12 dixièmes, soit 1,2."]],
  test: [["$3,8 + 0,45$ ?", "4,25"], ["$10 - 0,9$ ?", "9,1"], ["Ce qu'il manque à 6,3 pour faire 10 ?", "3,7"]],
};
export const cartes = [
  formule("Que faut-il aligner pour poser une addition à virgule ?", "Les virgules, l'une sous l'autre"),
  formule("$0,7 + 0,5 =$ ?", "1,2 (12 dixièmes)"),
  methode("Poser $15 - 6,75$", ["J'écris 15,00", "J'aligne les virgules", "Je soustrais en partant de la droite", "Je vérifie : $8,25 + 6,75 = 15$"]),
  methode("Rendre la monnaie", ["Je pars du prix", "J'avance jusqu'à l'euro suivant", "Puis jusqu'au billet donné"]),
];
export const retenir = ["On aligne les virgules.", "On complète avec des zéros : 15 = 15,00.", "On vérifie avec un ordre de grandeur."];
export const labo = pose;
