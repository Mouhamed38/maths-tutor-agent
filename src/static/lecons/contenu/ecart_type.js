import { r, E, choix, nombre, but, proche, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, O, DOUX, TRAIT, axe } from "./outils.js";
import { indicateurs } from "../figures.js";


const I = (v) => indicateurs([...v].sort((a, b) => a - b));
const deux = ["points", { min: 0, max: 20, grad: 2, valeurs: [8, 9, 11, 12], montre: ["moyenne", "ecart"] }];
const lin4 = ["libre", { w: 360, h: 150, init: { a: 1, b: 0 }, curseurs: { a: { nom: "Multiplier par", min: 1, max: 3 }, b: { nom: "Ajouter", min: 0, max: 6 } }, dessine: (sc, s, x) => {
  const X = axe(sc, 0, 30, 120, 2), v = [2, 4, 6, 8], w = v.map((q) => s.a * q + s.b), i = I(v), j = I(w);
  sc.rect(X(j.moyenne - j.sigma), 62, X(j.moyenne + j.sigma) - X(j.moyenne - j.sigma), 58, B, { opacity: .15 }); v.forEach((q) => sc.rond(X(q), 40, 6, TRAIT)); w.forEach((q) => sc.rond(X(q), 92, 7, V)); sc.poly([[X(j.moyenne), 102], [X(j.moyenne) - 8, 116], [X(j.moyenne) + 8, 116]], O); sc.txt(330, 44, "avant", DOUX); sc.txt(330, 80, "après", V);
  x.lire(`Moyenne : ${fr(i.moyenne)} devient **${fr(j.moyenne)}**.<br>Écart-type : ${fr(i.sigma, 2)} devient **${fr(j.sigma, 2)}**.`);
} }];

export const intro = {
  pourquoi: "Deux archers ont la même moyenne. L'un met toujours ses flèches près du centre, l'autre en met partout. La moyenne ne voit pas la différence. Il faut un second nombre, qui mesure si les valeurs sont **serrées ou dispersées**.",
  savoir: ["calculer une moyenne pondérée ;", "comprendre et calculer un écart-type ;", "savoir ce que deviennent ces nombres quand on transforme les valeurs."],
  avant: ["Moyenne : la somme des valeurs, divisée par leur nombre."],
};
export const etapes = [
  ...partie("1. La moyenne pondérée", [
    { titre: "Tout ne compte pas pareil", ...E("Ton trimestre : un contrôle noté 14, coefficient 3, et une interro notée 6, coefficient 1. Le contrôle compte comme **trois** notes de 14.", null, nombre("Quelle est ta moyenne ?", 12, r`$\dfrac{3 \times 14 + 1 \times 6}{3 + 1} = \dfrac{48}{4} = 12$. On divise par la somme des coefficients.`, { i: "Imagine les notes 14, 14, 14 et 6." })) },
    cours("La formule", "On multiplie chaque valeur par son **poids** (coefficient ou effectif), on additionne, et on divise par le **total des poids**.\n\n" + r`$$\bar x = \dfrac{n_1 x_1 + n_2 x_2 + \cdots}{n_1 + n_2 + \cdots}$$` + "\n\n" + r`$\bar x$ se lit « x barre » : c'est la moyenne. $x_1$ est la première valeur, $n_1$ est son poids.`),
  ]),
  ...partie("2. L'écart-type", [
    { titre: "Écarter sans bouger la moyenne", ...E("Le triangle orange est la moyenne. La bande bleue montre l'**écart-type** : plus elle est large, plus les points sont dispersés.", deux, but("Garde une moyenne de 10, avec un écart-type d'au moins 6.", (s) => proche(I(s.v).moyenne, 10) && I(s.v).sigma >= 6, { v: [3, 4, 16, 17] }, "Même moyenne, mais des valeurs bien plus éloignées. L'écart-type le voit.", "Éloigne un point à gauche, et un autre d'autant à droite.")) },
    cours("Le sens", r`L'écart-type se note $\sigma$ (la lettre grecque « sigma »), ou $s$. Il dit de combien les valeurs s'éloignent de la moyenne, **en gros**.` + "\n\nPetit : les valeurs sont serrées, régulières.\n\nGrand : elles sont dispersées.\n\nZéro : toutes les valeurs sont égales.\n\nIl a la **même unité** que les valeurs."),
    exemple("Le calculer une fois à la main", "Les valeurs : 4 ; 8 ; 10 ; 12 ; 16.", [["Moyenne : 10", "La somme fait 50, il y a 5 valeurs."], ["Écarts : $-6$ ; $-2$ ; 0 ; 2 ; 6", "Chaque valeur moins la moyenne. Leur somme fait toujours 0, donc on ne peut pas s'en servir directement."], ["Carrés : 36 ; 4 ; 0 ; 4 ; 36", "Au carré, tout devient positif."], [r`$\dfrac{80}{5} = 16$`, "La moyenne des carrés. Ce nombre s'appelle la **variance**."], [r`$\sigma = \sqrt{16} = 4$`, "La racine, pour revenir à l'unité de départ."]]),
    { titre: "À toi", ...E("Les valeurs : 7 ; 7 ; 13 ; 13. La moyenne est 10.", null, nombre("Calcule l'écart-type.", 3, r`Les écarts valent $-3$ ou 3, leurs carrés 9. La moyenne des carrés est 9, et $\sqrt 9 = 3$.`, { i: "Écarts à la moyenne, carrés, moyenne des carrés, racine." })) },
    { titre: "Comparer deux séries", ...E("Le couple **(moyenne, écart-type)** résume une série.", null, choix("Bus A : retard moyen 5 min, écart-type 1 min. Bus B : retard moyen 5 min, écart-type 6 min. Lequel est le plus prévisible ?", ["Le bus A", "Le bus B", "C'est pareil"], 0, "Avec le bus A, le retard est presque toujours proche de 5 minutes. Avec le B, on ne sait jamais.")) },
    { titre: "Presque tout le monde", ...E(r`Dans beaucoup de séries, presque toutes les valeurs (environ 95 %) sont entre $\bar x - 2\sigma$ et $\bar x + 2\sigma$.`, null, choix(r`Des bouteilles ont un volume moyen de 100 cL, avec $\sigma = 1,5$ cL. Quelle bouteille est surprenante ?`, ["Celle de 95 cL", "Celle de 98 cL", "Celle de 102 cL"], 0, r`$100 - 2 \times 1,5 = 97$ et $100 + 3 = 103$. 95 est en dehors.`)) },
  ]),
  ...partie("3. Transformer toutes les valeurs", [
    { titre: "Ajouter, multiplier", ...E("En gris, les valeurs de départ. En violet, après transformation. Essaie d'**ajouter** sans multiplier.", lin4, choix("Quand on ajoute 3 à toutes les valeurs, que se passe-t-il ?", ["La moyenne augmente de 3, l'écart-type ne change pas", "Les deux augmentent de 3", "Rien ne change"], 0, "Tout le monde glisse ensemble : la dispersion reste la même.")) },
    cours("La linéarité", r`Si on transforme chaque valeur $x$ en $ax + b$ :` + "\n\n" + r`la moyenne devient $a\bar x + b$ ;` + "\n\n" + r`l'écart-type est multiplié par $a$ (pour $a$ positif). Ajouter $b$ ne le change pas.`),
    { titre: "À toi", ...E("La moyenne d'un contrôle est 9, avec un écart-type de 3. Le professeur ajoute 2 points à tout le monde.", null, choix("Que deviennent-ils ?", ["Moyenne 11, écart-type 3", "Moyenne 11, écart-type 5", "Moyenne 9, écart-type 5"], 0, "Ajouter décale, mais ne disperse pas.")) },
    { titre: "Des unités", ...E(r`En degrés Fahrenheit, la température vaut $1,8 \times C + 32$, où $C$ est en degrés Celsius.`, null, nombre("La moyenne d'un mois est 10 °C. Combien cela fait-il en degrés Fahrenheit ?", 50, r`$1,8 \times 10 + 32 = 50$. Pas besoin de convertir chaque jour.`, { u: "°F" })) },
  ]),
];
export const defi = [E("**Défi.** Une classe de 20 élèves a 11 de moyenne. Une autre, de 30 élèves, a 13.", null, nombre("Quelle est la moyenne des 50 élèves ?", 12.2, r`$\dfrac{20 \times 11 + 30 \times 13}{50} = \dfrac{610}{50} = 12,2$. Ce n'est pas 12 : la seconde classe pèse plus lourd.`, { i: "C'est une moyenne pondérée par les effectifs." }))];
export const fiche = {
  idee: "La moyenne dit où sont les valeurs. L'écart-type dit si elles sont serrées ou dispersées.",
  cours: [["Moyenne pondérée", r`$$\bar x = \dfrac{n_1 x_1 + n_2 x_2 + \cdots + n_p x_p}{n_1 + n_2 + \cdots + n_p}$$`], ["Écart-type", r`Racine de la moyenne des carrés des écarts à la moyenne. Noté $\sigma$ ou $s$.`], ["Transformation $ax + b$ ($a > 0$)", r`Moyenne : $a\bar x + b$. Écart-type : $a\sigma$.`], ["Repère", r`Souvent, environ 95 % des valeurs sont entre $\bar x - 2\sigma$ et $\bar x + 2\sigma$.`]],
  methodes: [["Calculer un écart-type à la main", ["Calcule la moyenne.", "Calcule l'écart de chaque valeur à la moyenne.", "Mets au carré.", "Fais la moyenne des carrés, puis prends la racine."], "4 ; 8 ; 10 ; 12 ; 16 : écart-type 4"], ["Avec la calculatrice", ["Entre les valeurs (et les effectifs) dans les listes du menu statistiques.", r`Lis $\bar x$ pour la moyenne et $\sigma$ pour l'écart-type.`], r`Prends bien $\sigma$, pas $s_x$.`]],
  pieges: [["Diviser par le nombre de lignes du tableau.", "On divise par l'effectif total."], ["Croire qu'ajouter un nombre change l'écart-type.", "Tout se décale : la dispersion est la même."], ["Faire la moyenne des moyennes.", "Il faut tenir compte de la taille de chaque groupe."]],
  test: [["Écart-type de 5 ; 5 ; 5 ?", "0"], ["Moyenne 10, écart-type 2. On double tout ?", "Moyenne 20, écart-type 4."], ["12 coefficient 2 et 18 coefficient 1 ?", "14"]],
};
export const cartes = [
  formule("Que mesure l'écart-type ?", "La dispersion autour de la moyenne\nPetit : valeurs serrées. Grand : valeurs dispersées"),
  formule("Moyenne pondérée", r`$\dfrac{n_1 x_1 + n_2 x_2 + \cdots}{n_1 + n_2 + \cdots}$`),
  formule("On transforme chaque valeur en $ax + b$ ($a > 0$). Que deviennent moyenne et écart-type ?", r`Moyenne : $a\bar x + b$` + "\n" + r`Écart-type : $a\sigma$`),
  methode("Calculer un écart-type à la main", ["Je calcule la moyenne", "Je calcule les écarts à la moyenne, puis leurs carrés", "Je fais la moyenne des carrés", "Je prends la racine"]),
];
export const retenir = ["Moyenne pondérée : on divise par le total des poids.", "Écart-type petit : valeurs serrées. Grand : valeurs dispersées.", "Ajouter un nombre décale la moyenne, sans changer l'écart-type."];
export const labo = deux;
