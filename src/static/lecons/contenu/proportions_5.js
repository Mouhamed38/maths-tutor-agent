import { r, E, choix, nombre, but, tri, partie, exemple, cours, formule, methode } from "../dsl.js";
import { pgcd } from "../base.js";
import { V, B, O, R, NOIR, plus } from "./outils.js";
import { parts, schema, tableau } from "./outils_college.js";


const gr = (p = {}) => ["repere", { x: [-.6, 8.4], y: [-2, 26], h: 260, gradY: 5, curseurs: { k: { nom: "Prix au kilo", min: 1, max: 5, fmt: (v) => v + " €" } }, init: { k: 2 }, points: [], plus: (d, s) => { d.courbe((x) => s.k * x, V, [0, 8.4]); for (let i = 0; i <= 8; i++) if (s.k * i <= 25) d.pt(i, s.k * i, "", O); }, lecture: (s) => `1 kg : ${s.k} €. 5 kg : ${5 * s.k} €. Les points sont alignés avec l'origine.`, ...p }];
const sirop = ["libre", { w: 360, h: 160, init: { a: 1, b: 2 }, curseurs: { a: { nom: "Verres de sirop", min: 1, max: 6 }, b: { nom: "Verres d'eau", min: 1, max: 12 } }, dessine: (sc, s, x) => { for (let i = 0; i < s.a; i++) sc.rect(14 + 27 * i, 14, 22, 34, R, { rx: 4 }); for (let i = 0; i < s.b; i++) sc.rect(14 + 27 * i, 62, 22, 34, B, { rx: 4 }); const t = s.a / (s.a + s.b), c = `rgb(${Math.round(90 + 165 * t * 1.6)},${Math.round(190 - 150 * t * 1.3)},${Math.round(255 - 180 * t * 1.3)})`; sc.rect(14, 112, 330, 36, c, { rx: 8 }); sc.txt(180, 135, "la boisson", NOIR, { "font-weight": 700 }); const g = pgcd(s.a, s.b); x.lire(`Ratio **${s.a} : ${s.b}**` + (g > 1 ? `, c'est-à-dire ${s.a / g} : ${s.b / g}` : "")); } }];

export const intro = {
  pourquoi: "1 verre de sirop pour 4 verres d'eau. Et si tu veux remplir un grand bidon ? Le goût doit rester le même. Garder la même proportion, c'est l'idée de toute cette leçon.",
  savoir: ["utiliser un coefficient de proportionnalité ;", "reconnaître la proportionnalité sur un graphique ;", "partager selon un ratio ;", "calculer un pourcentage."],
  avant: ["Le retour à l'unité : la valeur pour un seul.", "Fractions et divisions."],
};
export const etapes = [
  ...partie("1. Le coefficient", [
    { titre: "Toujours le même nombre", ...E("2 kg de tomates coûtent 6 €, 5 kg coûtent 15 €.", tableau(["kg", "€"], [[2, 6], [5, 15], [7, "?"]]), nombre("Combien coûtent 7 kg ?", 21, "$6 \\div 2 = 3$ et $15 \\div 5 = 3$ : on passe toujours de la masse au prix en **multipliant par 3**. Et $7 \\times 3 = 21$.", { u: "€" })) },
    cours("Tableau de proportionnalité", "Un tableau est **proportionnel** si on passe de la première ligne à la seconde en multipliant toujours par le **même nombre**.\n\nCe nombre est le **coefficient de proportionnalité**. Ici, c'est le prix d'un kilo : 3 €/kg.\n\nPour vérifier : on divise chaque nombre du bas par celui du haut. Il faut trouver partout le même résultat."),
    { titre: "Vérifier", ...E("", null, tri("Ce tableau est-il proportionnel ?", ["Oui", "Non"], [["2 donne 7 ; 4 donne 14", 0], ["3 donne 5 ; 6 donne 8", 1], ["10 donne 4 ; 5 donne 2", 0], ["1 donne 3 ; 2 donne 5", 1]], "$7 \\div 2 = 3,5$ et $14 \\div 4 = 3,5$. Mais $5 \\div 3$ et $8 \\div 6$ sont différents.")) },
  ]),
  ...partie("2. Sur un graphique", [
    { titre: "Une droite bien placée", ...E("En bas, la masse. En hauteur, le prix. Change le prix au kilo.", gr(), choix("Comment sont placés les points ?", ["Alignés avec l'origine", "En cercle", "N'importe comment"], 0, "0 kg coûte 0 € : on part de l'origine. Et on monte toujours du même pas.")) },
    { titre: "Trois graphiques", ...E("La proportionnalité se voit : des points **alignés**, sur une droite qui passe par **l'origine**.", null, tri("Est-ce proportionnel ?", ["Oui", "Non"], [["Une droite qui passe par l'origine", 0], ["Une droite qui part de 10 €", 1], ["Une courbe qui passe par l'origine", 1]], "Il faut les deux : une droite **et** l'origine.")) },
  ]),
  ...partie("3. Le ratio", [
    { titre: "Le bon goût", ...E("Pour une bonne grenadine, le sirop et l'eau sont dans le ratio **1 : 4** : 1 verre de sirop **pour** 4 verres d'eau.", sirop, but("Prépare une grenadine au même goût avec **2** verres de sirop.", (s) => s.a === 2 && s.b === 8, { a: 2, b: 8 }, "2 : 8 et 1 : 4, c'est le même ratio, donc le même goût.")) },
    exemple("Partager selon un ratio", "Partager 60 € entre Lou et Max dans le ratio 2 : 3.", [["$2 + 3 = 5$ parts", "On compte toutes les parts."], ["$60 \\div 5 = 12$ €", "La valeur d'une part."], ["Lou : $2 \\times 12 = 24$ €", ""], ["Max : $3 \\times 12 = 36$ €", "On vérifie : $24 + 36 = 60$."]], schema([[[["12", 1, V], ["12", 1, V], ["12", 1, O], ["12", 1, O], ["12", 1, O]], ""]], { total: "60 €" })),
    { titre: "À toi", ...E("Un collier contient des perles rouges et bleues dans le ratio 3 : 4. Il a 35 perles.", null, nombre("Combien de perles rouges ?", 15, "7 parts, chacune de 5 perles. $3 \\times 5 = 15$.", { i: "Combien de parts en tout ?" })) },
  ]),
  ...partie("4. Les pourcentages", [
    { titre: "Un pourcentage est proportionnel", ...E("15 % de 60, c'est 15 pour 100, ramené à 60.", ["doubleDroite", { haut: "Pourcentage", bas: "Valeur", max: 100, grad: 5, k: .6, u1: r`\ \%`, u2: "" }], but("Trouve **15 %** de 60.", (s) => s.x === 15, { x: 15 }, "$60 \\times \\dfrac{15}{100} = 9$.")) },
    { titre: "Trouver un pourcentage", ...E("18 élèves sur 24 ont réussi.", null, nombre("Quel pourcentage de réussite ?", 75, r`$\dfrac{18}{24} = 0,75 = 75\,\%$.`, { u: "%" })) },
  ]),
];
export const defi = [E("**Défi.** Un mélange de peinture contient du bleu, du blanc et du vert dans le ratio 1 : 2 : 5. On veut 24 litres.", null, nombre("Combien de litres de vert ?", 15, "8 parts de 3 litres. $5 \\times 3 = 15$.", { u: "L" }))];
export const fiche = {
  idee: "Proportionnel : on multiplie toujours par le même nombre.",
  cours: [["Coefficient", "Nombre du bas ÷ nombre du haut, le même partout."], ["Graphique", "Points alignés avec l'origine."], ["Ratio 2 : 3", "2 parts pour l'un, 3 parts égales aux premières pour l'autre."], ["Pourcentage", r`$t\,\%$ de $N$ : $N \times \dfrac{t}{100}$`]],
  methodes: [["Partager selon un ratio", ["Additionne les parts.", "Divise le total : valeur d'une part.", "Multiplie pour chacun."], "60 € en 2 : 3 : 24 € et 36 €"]],
  pieges: [["Ratio 2 : 3 compris comme « deux tiers du total ».", r`Le premier a $\dfrac{2}{5}$ du total.`], ["Une droite qui ne passe pas par l'origine.", "Ce n'est pas proportionnel."]],
  test: [["4 donne 10. Et 6 ?", "15"], ["Partager 40 en 1 : 3 ?", "10 et 30"], ["20 % de 45 ?", "9"]],
};
export const cartes = [
  formule("Comment savoir si un tableau est proportionnel ?", "Bas ÷ haut donne toujours le même nombre : le coefficient"),
  formule("Proportionnalité sur un graphique", "Des points alignés avec l'origine"),
  methode("Partager 60 € dans le ratio 2 : 3", ["$2 + 3 = 5$ parts", "$60 \\div 5 = 12$", "$2 \\times 12 = 24$ et $3 \\times 12 = 36$"]),
  formule(r`Calculer $t\,\%$ de $N$`, r`$N \times \dfrac{t}{100}$`),
];
export const retenir = ["Un seul coefficient pour tout le tableau.", "Graphique : une droite qui passe par l'origine.", "Ratio : on compte les parts."];
export const labo = gr();
