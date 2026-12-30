import { r, E, choix, nombre, but, tri, proche, partie, exemple, cours, formule, methode } from "../dsl.js";
import { B } from "./outils.js";
import { indicateurs } from "../figures.js";
const I = (v) => indicateurs([...v].sort((a, b) => a - b));

export const intro = {
  pourquoi: "Vingt notes, cent salaires, mille températures : impossible de tout retenir. On les résume avec quelques nombres. Certains disent **où** se trouvent les valeurs, d'autres si elles sont **serrées ou dispersées**.",
  savoir: ["calculer une moyenne, même avec des effectifs ;", "trouver une médiane et des quartiles ;", "comprendre l'étendue et l'écart-type."],
  avant: ["Ranger des nombres du plus petit au plus grand."],
};
export const etapes = [
  ...partie("1. La moyenne", [
    { titre: "Partager également", ...E("Trois amis ont 2, 4 et 9 bonbons. Ils mettent tout en commun, puis partagent également.", null, nombre("Combien chacun reçoit-il de bonbons ?", 5, r`15 bonbons en tout, partagés en 3 : $15 \div 3 = 5$. C'est ça, la **moyenne** : ce que chacun aurait si tout était partagé également.`, { i: "Compte le total, puis partage en 3." })) },
    { titre: "Le point d'équilibre", ...E("Chaque point violet est une note. Déplace-les : le triangle orange, la moyenne, se place là où l'axe tiendrait en équilibre.", ["points", { min: 0, max: 20, valeurs: [6, 10, 12, 16] }], but("Amène la moyenne exactement à **13**.", (s) => proche(I(s.v).moyenne, 13), { v: [10, 12, 14, 16] }, r`$$\text{moyenne} = \dfrac{\text{somme des valeurs}}{\text{nombre de valeurs}}$$` + "\n\nPour 4 notes et une moyenne de 13, la somme doit faire $4 \\times 13 = 52$.")) },
    exemple("Avec des effectifs", "Dans un groupe, 2 élèves mesurent 120 cm, 5 mesurent 130 cm et 3 mesurent 140 cm. L'**effectif**, c'est le nombre d'élèves.", [["$2 + 5 + 3 = 10$ élèves", "On compte les personnes, pas les lignes du tableau."], [r`$2 \times 120 + 5 \times 130 + 3 \times 140 = 1\,310$`, "Chaque taille compte autant de fois qu'elle apparaît."], [r`$\dfrac{1\,310}{10} = 131$ cm`, "On divise par 10, le nombre d'élèves. Pas par 3."]]),
    { titre: "À toi", ...E("Une élève a eu trois fois 10 et une fois 18.", null, nombre("Quelle est sa moyenne ?", 12, r`$\dfrac{3 \times 10 + 18}{4} = \dfrac{48}{4} = 12$. Il y a 4 notes.`, { i: "Écris les quatre notes, puis fais leur somme." })) },
  ]),
  ...partie("2. La médiane", [
    { titre: "Celle du milieu", ...E("La **médiane** coupe la série rangée en deux moitiés : autant de valeurs avant qu'après. C'est la ligne verte. Tire la plus grande valeur très loin à droite et regarde la médiane, puis la moyenne.", ["points", { min: 0, max: 40, grad: 5, pas: 5, valeurs: [5, 10, 15, 20, 25], montre: ["moyenne", "mediane"] }], but("Amène la dernière valeur à 40.", (s) => Math.max(...s.v) === 40, { v: [5, 10, 15, 20, 40] }, "La moyenne file vers la droite, la médiane ne bouge pas. Un seul très gros salaire fait monter le salaire moyen, pas le salaire médian.")) },
    cours("Trouver la médiane", "**1. On range** les valeurs dans l'ordre croissant. C'est l'étape qu'on oublie.\n\n**2. On prend celle du milieu.**\n\nNombre impair de valeurs : 3 ; 5 ; **8** ; 9 ; 14. La médiane est 8.\n\nNombre pair de valeurs : 3 ; 5 ; **8 ; 10** ; 14 ; 20. On prend la moyenne des deux du milieu : 9."),
    { titre: "À toi", ...E("Notes : 15 ; 8 ; 12 ; 6 ; 11.", null, nombre("Quelle est la médiane ?", 11, "Rangées : 6 ; 8 ; **11** ; 12 ; 15.", { i: "Range d'abord les notes." })) },
    { titre: "Nombre pair", ...E("Salaires : 1 500 ; 1 600 ; 1 750 ; 1 800 ; 2 000 ; 2 400.", null, nombre("Quel est le salaire médian ?", 1775, r`Les deux du milieu sont 1 750 et 1 800. Leur moyenne est $1\,775$.`, { u: "€", i: "Prends la 3ᵉ et la 4ᵉ valeur." })) },
  ]),
  ...partie("3. Les quartiles", [
    { titre: "Couper en quatre", ...E("La médiane coupe en deux. Les **quartiles** coupent en quatre. Un quart des valeurs environ est avant $Q_1$, un quart est après $Q_3$. La boîte bleue va de $Q_1$ à $Q_3$. Déplace des notes.", ["points", { min: 6, max: 20, valeurs: [7, 8, 9, 11, 12, 13, 14, 15, 16, 18], montre: ["boite"] }], choix("Que contient la boîte ?", ["Environ la moitié des valeurs, celles du centre", "Toutes les valeurs", "Un quart des valeurs"], 0, "Un quart avant, un quart après : il reste la moitié au centre.")) },
    exemple("Trouver Q₁ et Q₃", "10 valeurs rangées : 7 ; 8 ; 9 ; 11 ; 12 ; 13 ; 14 ; 15 ; 16 ; 18.", [[r`$10 \div 4 = 2,5$`, "On cherche le rang de $Q_1$, c'est-à-dire sa place dans la liste."], ["On prend la 3ᵉ valeur : $Q_1 = 9$", "Il n'y a pas de place 2,5 : on prend toujours la place **au-dessus**."], [r`$3 \times 2,5 = 7,5$, donc la 8ᵉ valeur : $Q_3 = 15$`, "Pour $Q_3$, on compte trois quarts."]]),
    { titre: "À toi", ...E("8 valeurs rangées : 2 ; 4 ; 5 ; 7 ; 9 ; 10 ; 13 ; 15.", null, nombre("Combien vaut $Q_1$ ?", 4, r`$8 \div 4 = 2$ : ça tombe juste, on prend la 2ᵉ valeur, 4. Et $Q_3$ est la 6ᵉ : 10.`, { i: "Un quart de 8, ça donne quelle place ?" })) },
  ]),
  ...partie("4. Serré ou dispersé ?", [
    { titre: "Même moyenne, autre classe", ...E("L'**étendue** est l'écart entre la plus grande et la plus petite valeur. L'**écart-type**, noté $\\sigma$ (« sigma »), dit à quelle distance de la moyenne sont en général les valeurs.", ["points", { min: 0, max: 20, valeurs: [8, 9, 11, 12], montre: ["moyenne", "etendue", "ecart"] }], but("Garde une moyenne de 10, mais avec un écart-type **supérieur à 5**.", (s) => proche(I(s.v).moyenne, 10) && I(s.v).sigma > 5, { v: [3, 4, 16, 17] }, "Même moyenne, mais une classe très partagée. La moyenne seule ne raconte pas toute l'histoire.", "Écarte les points de la même distance de chaque côté de 10.")) },
    E("On retrouve l'écart-type à la calculatrice. Il faut surtout comprendre ce qu'il dit.", null, choix("Deux tireurs ont la même moyenne. Le tireur A a un écart-type de 1, le tireur B de 6. Lequel est le plus régulier ?", ["A", "B", "On ne peut pas savoir"], 0, "Petit écart-type : les résultats restent proches de la moyenne.", { 1: "Un grand écart-type veut dire que ça varie beaucoup." })),
    { titre: "Deux familles", ...E("Les nombres de **position** disent où se trouve la série. Ceux de **dispersion** disent si elle est étalée.", null, tri("Range chaque indicateur.", ["Position", "Dispersion"], [["Moyenne", 0], ["Médiane", 0], ["Étendue", 1], ["Écart-type", 1], ["$Q_3 - Q_1$", 1]], "Pour comparer deux groupes, il en faut un de chaque famille.")) },
  ]),
];
export const defi = [
  E("**Défi.** Une classe de 20 élèves a 11 de moyenne, une autre de 30 élèves a 13.", null, nombre("Quelle est la moyenne des 50 élèves ?", 12.2, r`$\dfrac{20 \times 11 + 30 \times 13}{50} = \dfrac{610}{50} = 12,2$. Pas 12 : la grande classe compte plus.`, { i: "Retrouve la somme des notes de chaque classe." })),
  E("**Défi.** Toutes les notes d'une classe augmentent de 2.", null, choix("Que devient l'écart-type ?", ["Il ne change pas", "Il augmente de 2", "Il double"], 0, "Tout se décale d'un bloc : l'étalement est le même. Seule la moyenne gagne 2.", { 1: "Ça, c'est la moyenne." })),
];
export const fiche = {
  idee: "Résumer une série : un nombre pour dire où elle est, un nombre pour dire si elle est étalée.",
  cours: [["Moyenne", r`$$\dfrac{\text{somme des valeurs}}{\text{effectif total}}$$`], ["Médiane", "La valeur du milieu, une fois la série rangée. Nombre pair de valeurs : la moyenne des deux du milieu."], ["Quartiles", "$Q_1$ : au moins 25 % des valeurs lui sont inférieures ou égales. $Q_3$ : au moins 75 %."], ["Dispersion", "Étendue : max − min. Écart interquartile : $Q_3 - Q_1$. Écart-type $\\sigma$ : distance habituelle à la moyenne."]],
  methodes: [["Moyenne avec effectifs", ["Multiplie chaque valeur par son effectif.", "Additionne.", "Divise par l'effectif total."], r`3 fois 10 et 1 fois 18 : $\dfrac{30 + 18}{4} = 12$.`], ["Trouver $Q_1$ et $Q_3$", ["Range les valeurs.", "Calcule le quart (ou les trois quarts) de l'effectif.", "Si ce n'est pas un entier, prends la place au-dessus."], "10 valeurs : 2,5 donne la 3ᵉ, et 7,5 donne la 8ᵉ."]],
  pieges: [["Chercher la médiane sans ranger.", "Toujours ranger d'abord."], ["Diviser par le nombre de lignes du tableau.", "On divise par l'effectif **total**."], ["Croire que la moyenne dit tout.", "Deux classes de même moyenne peuvent être très différentes."]],
  test: [["Médiane de 9 ; 3 ; 7 ?", "Rangées : 3 ; 7 ; 9. Médiane 7."], ["Moyenne de 8, 8 et 14 ?", "$30 \\div 3 = 10$"], ["12 valeurs rangées : quelle place pour $Q_1$ ?", "$12 \\div 4 = 3$ : la 3ᵉ."]],
};
export const cartes = [
  formule("Moyenne avec des effectifs", "Somme des (valeur × effectif) divisée par l'effectif total"),
  methode("Trouver la médiane", ["Je range les valeurs", "Nombre impair : celle du milieu", "Nombre pair : la moyenne des deux du milieu"]),
  methode("Trouver $Q_1$ et $Q_3$", ["Je range les valeurs", "Je calcule le quart ou les trois quarts de l'effectif", "Si ce n'est pas entier, je prends la place au-dessus"]),
  formule("Que dit un petit écart-type ?", "Les valeurs sont proches de la moyenne : c'est régulier"),
  formule("Étendue", "Plus grande valeur − plus petite valeur"),
];
export const retenir = ["Moyenne : somme ÷ effectif total. Médiane : la valeur du milieu, après avoir rangé.", "$Q_1$ et $Q_3$ : un quart et trois quarts de la série.", "Étendue et écart-type mesurent la **dispersion**."];
export const labo = ["points", { min: 0, max: 20, valeurs: [6, 9, 10, 12, 16], montre: ["moyenne", "mediane", "ecart"] }];
