import { r, E, choix, nombre, but, tri, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
const cerises = { haut: "Prix (€)", bas: "Masse (kg)", max: 6, k: 3.5, u1: r`\text{ €}`, u2: r`\text{ kg}` };

export const intro = {
  pourquoi: "Trois pains coûtent 3,60 €. Combien coûtent cinq pains ? Combien d'élèves représentent les deux tiers d'une classe ? Derrière ces questions, une seule idée : la **proportionnalité**.",
  savoir: ["reconnaître une situation de proportionnalité ;", "trouver une valeur qui manque ;", "calculer une proportion, une partie ou un tout."],
  avant: ["Multiplier et diviser, avec une calculatrice si tu veux.", r`$\dfrac{1}{2}$, c'est une part quand on partage en 2.`],
};
export const etapes = [
  ...partie("1. Avancer ensemble", [
    { titre: "Au marché", ...E("Un marchand vend des pommes de terre : 7 kg pour 2 €. Fais glisser le point orange. Le prix et la masse avancent en même temps.", ["doubleDroite", cerises], choix("Quand le prix est multiplié par 2, que fait la masse ?", ["Elle est multipliée par 2", "Elle augmente de 2 kg", "Elle ne change pas"], 0, "2 € donnent 7 kg, 4 € donnent 14 kg. Deux fois plus d'argent, deux fois plus de pommes de terre.")) },
    { titre: "Le prix à l'unité", ...E("Cherche ce que l'on obtient pour **1 €**.", ["doubleDroite", { ...cerises, init: { x: 2 }, lecture: (s) => `${fr(s.x)} € donnent **${fr(s.x * 3.5)}** kg` }], nombre("Combien de kilos a-t-on pour 1 € ?", 3.5, "3,5 kg. Il suffit ensuite de multiplier : pour 4 €, on a $4 \\times 3,5 = 14$ kg.", { u: "kg", i: "Place le point sur 1 €." })) },
    cours("Des grandeurs proportionnelles", "Deux grandeurs sont **proportionnelles** quand on passe toujours de l'une à l'autre en multipliant par **le même nombre**.\n\nCe nombre s'appelle le **coefficient de proportionnalité**. Ici, il vaut $3,5$ : prix en euros $\\times\\ 3,5$ = masse en kilos."),
    { titre: "Est-ce proportionnel ?", ...E("Pour le savoir, on divise l'arrivée par le départ dans chaque cas. Si on trouve toujours le même nombre, c'est proportionnel.\n\nExemple : « 2 → 5 et 4 → 7 ». $5 \\div 2 = 2,5$ mais $7 \\div 4 = 1,75$. Ce n'est pas proportionnel.", null, tri("À toi.", ["Proportionnel", "Pas proportionnel"], [["4 → 6 et 6 → 9", 0], ["1 → 3 et 2 → 5", 1], ["3 → 12 et 5 → 20", 0], ["2 → 8 et 3 → 9", 1]], "$6 \\div 4 = 9 \\div 6 = 1,5$. $12 \\div 3 = 20 \\div 5 = 4$. Pour les autres : 3 et 2,5, puis 4 et 3.")) },
  ]),
  ...partie("2. Trouver la valeur qui manque", [
    exemple("Passer par l'unité", "3 pains coûtent 3,60 €. Combien coûtent 5 pains ?", [["$3,60 \\div 3 = 1,20$ €", "On cherche d'abord le prix **d'un seul** pain."], [r`$5 \times 1,20 = 6$ €`, "Puis on multiplie par 5."]]),
    { titre: "À toi", ...E("4 places de cinéma coûtent 34 €.", null, nombre("Combien coûtent 6 places ?", 51, r`Une place : $34 \div 4 = 8,50$ €. Six places : $6 \times 8,50 = 51$ €.`, { u: "€", i: "Combien coûte une seule place ?" })) },
    cours("Le produit en croix", "C'est le même calcul, en une seule ligne. On range les nombres dans un tableau :\n\n" + r`$$\begin{array}{c|c|c} \text{pains} & 3 & 5 \\ \hline \text{prix (€)} & 3,60 & ? \end{array}$$` + "\n\nOn multiplie les deux nombres **en diagonale** l'un de l'autre, puis on divise par le troisième :\n\n" + r`$$? = \dfrac{5 \times 3,60}{3} = 6$$`),
    { titre: "À toi", ...E("7 kg de pommes de terre coûtent 2 €. On veut le prix de 10,5 kg.", null, choix("Quel calcul donne la réponse ?", [r`$\dfrac{10,5 \times 2}{7}$`, r`$\dfrac{10,5 \times 7}{2}$`, r`$\dfrac{7 \times 2}{10,5}$`], 0, r`On trouve 3 €. Vérifie toujours que le résultat est logique : 10,5 kg coûtent un peu plus que 7 kg.`, { 1: "Tu trouverais plus de 36 € : trop cher !", 2: "Tu trouverais moins de 2 € : pas logique, on achète plus." })) },
  ]),
  ...partie("3. Une part d'un tout", [
    { titre: "Colorier une classe", ...E("Une classe compte 30 élèves : 30 cases. Parmi eux, 12 sont externes.", ["grille", { cols: 10, ligs: 3, nomN: "Externes" }], but("Colorie 12 cases et regarde la proportion.", (s) => s.n === 12, { n: 12 }, r`12 sur 30, c'est $\dfrac{12}{30} = \dfrac{2}{5} = 0,4 = 40\,\%$. Ce sont quatre façons d'écrire le même nombre.`)) },
    cours("Une proportion", r`La **proportion**, c'est la part que représente un groupe dans un ensemble :` + "\n\n" + r`$$\text{proportion} = \dfrac{\text{partie}}{\text{tout}}$$` + "\n\nLe tout est **en bas**. Une proportion est toujours entre 0 et 1."),
    { titre: "Attention au tout", ...E("Une équipe a gagné 5 matchs et en a perdu 15.", null, choix("Quelle est la proportion de matchs gagnés ?", [r`$\dfrac{5}{20}$`, r`$\dfrac{5}{15}$`, r`$\dfrac{15}{20}$`], 0, r`Le tout, c'est l'ensemble des matchs : $5 + 15 = 20$.`, { 1: "15, ce sont les défaites, pas le total des matchs.", 2: "Ça, c'est la proportion de défaites." })) },
    { titre: "Trouver une partie", ...E(r`Une bibliothèque a 300 livres, dont $\dfrac{2}{3}$ sont des romans. La barre du haut représente les 300 livres, coupés en 3 parts égales.`, ["barresFractions", { fractions: [[2, 3]], nmax: 12, init: { n: 3 }, lecture: (s) => `Une part sur ${s.n} : ${fr(300 / s.n)} livres` }], nombre("Combien y a-t-il de romans ?", 200, r`Une part : $300 \div 3 = 100$. Deux parts : 200. En une fois : $300 \times \dfrac{2}{3} = 200$.`, { u: "romans", i: "Combien vaut un tiers de 300 ?" })) },
    exemple("Remonter au tout", r`600 habitants vivent de la pêche, soit $\dfrac{5}{6}$ de la population. Combien d'habitants en tout ?`, [[r`$\dfrac{5}{6}$ de la population = 600`, "600 est la **partie**. On cherche le tout."], [r`Une part : $600 \div 5 = 120$`, "600 habitants, ce sont 5 parts."], [r`Six parts : $6 \times 120 = 720$`, "Le tout, ce sont les 6 parts."], [r`En une fois : $600 \div \dfrac{5}{6} = 720$`, "Pour trouver le tout, on **divise** par la proportion."]]),
    { titre: "Choisir le calcul", ...E("Pose-toi la question : est-ce que je connais le tout, ou seulement la partie ?", null, tri("Que faut-il chercher ?", ["Une proportion", "Une partie", "Le tout"], [["12 filles sur 30 élèves : quelle part ?", 0], ["Les trois quarts de 40 élèves", 1], ["10 élèves font un cinquième du groupe", 2], ["Un tiers des 90 places", 1]], r`Dans l'ordre : partie $\div$ tout, tout $\times$ proportion, partie $\div$ proportion.`)) },
  ]),
  ...partie("4. Une part d'une part", [
    { titre: "À la ferme", ...E(r`Dans une ferme, $\dfrac{3}{4}$ des animaux sont des volailles : règle la largeur. **Parmi les volailles**, $\dfrac{2}{5}$ sont des poules : règle la hauteur.`, ["carre", { da: 4, db: 5, nomA: "Volailles (sur 4)", nomB: "Poules parmi elles (sur 5)", courtA: "volailles", courtB: "poules", init: { a: 1, b: 1 } }], but("Fais apparaître les poules en violet.", (s) => s.a === 3 && s.b === 2, { a: 3, b: 2 }, r`Les poules occupent 6 cases sur 20 : $\dfrac{3}{4} \times \dfrac{2}{5} = \dfrac{6}{20}$. Une part d'une part : on **multiplie**.`)) },
    { titre: "À toi", ...E("La moitié des élèves d'un club sont des filles. Un tiers des filles jouent en compétition.", null, choix("Quelle proportion du club représentent les filles en compétition ?", [r`$\dfrac{1}{6}$`, r`$\dfrac{2}{5}$`, r`$\dfrac{5}{6}$`], 0, r`$\dfrac{1}{2} \times \dfrac{1}{3} = \dfrac{1}{6}$.`, { 1: "On n'additionne pas les hauts et les bas : on multiplie.", 2: "C'est une part d'une part : elle est plus petite que la moitié." })) },
  ]),
];
export const defi = [
  E("**Défi.** Un parfum est vendu en trois flacons. Le prix est proportionnel à la quantité si le prix d'**un** mL est toujours le même.", null, choix("30 mL : 45 €, 50 mL : 70 €, 100 mL : 140 €. Lequel n'est pas au même tarif ?", ["30 mL", "50 mL", "100 mL", "Aucun"], 0, "$45 \\div 30 = 1,5$ mais $70 \\div 50 = 140 \\div 100 = 1,4$.", { 3: "Calcule le prix d'un mL pour chaque flacon." }, true)),
  E("**Défi.** Un lycée a 60 % de filles. Parmi elles, un quart fait du sport au club. Ces sportives sont 90.", null, nombre("Combien d'élèves compte ce lycée ?", 600, r`Les sportives représentent $0,6 \times \dfrac{1}{4} = 0,15$ du lycée. Le tout : $\dfrac{90}{0,15} = 600$.`, { u: "élèves", i: "Trouve d'abord la proportion de sportives dans tout le lycée." })),
];
export const fiche = {
  idee: "Deux grandeurs sont proportionnelles quand on passe de l'une à l'autre en multipliant toujours par le même nombre.",
  cours: [["Proportion", r`$$p = \dfrac{\text{partie}}{\text{tout}}$$`], ["Trouver une partie", r`partie = tout $\times\ p$`], ["Trouver le tout", r`tout = $\dfrac{\text{partie}}{p}$`], ["Une part d'une part", "On multiplie les deux proportions."]],
  methodes: [["Trouver une valeur qui manque", ["Calcule la valeur pour **une** unité (on divise).", "Multiplie par la quantité voulue.", "Vérifie que le résultat est logique."], r`3 pains : 3,60 €. Un pain : 1,20 €. Cinq pains : $5 \times 1,20 = 6$ €.`],
    ["Reconnaître la proportionnalité", ["Dans chaque colonne, divise l'arrivée par le départ.", "Même résultat partout : proportionnel."], r`4 → 6 et 6 → 9 : $1,5$ et $1,5$. Oui.`]],
  pieges: [["5 victoires et 15 défaites : $\\dfrac{5}{15}$ de victoires.", r`Le tout est 20 matchs : $\dfrac{5}{20}$.`], ["Croire qu'ajouter pareil suffit : 2 → 5 et 4 → 7.", "On doit **multiplier** par le même nombre, pas ajouter."], ["Additionner une part et une part de cette part.", "On multiplie."]],
  test: [["5 stylos coûtent 6 €. Prix de 8 stylos ?", r`$6 \div 5 = 1,20$ € l'un, donc $9,60$ €.`], ["18 élèves sur 24 ont réussi : quelle proportion ?", r`$\dfrac{18}{24} = \dfrac{3}{4}$`], [r`Combien font les $\dfrac{3}{5}$ de 40 ?`, "24"], [r`12 élèves font $\dfrac{2}{5}$ de la classe : combien d'élèves ?`, r`Une part : 6. Cinq parts : 30.`]],
};
export const cartes = [
  formule("Comment calculer une proportion ?", r`$\dfrac{\text{partie}}{\text{tout}}$`),
  formule("Je connais le tout et la proportion : comment trouver la partie ?", r`tout $\times$ proportion`),
  formule("Je connais la partie et la proportion : comment trouver le tout ?", r`partie $\div$ proportion`),
  methode("Trouver une valeur qui manque (proportionnalité)", ["Je calcule la valeur pour une unité", "Je multiplie par la quantité voulue", "Je vérifie que c'est logique"]),
  formule("Comment reconnaître un tableau de proportionnalité ?", "Arrivée divisée par départ donne le même nombre dans toutes les colonnes"),
  formule("Une part d'une part : que faire ?", "On multiplie les deux proportions"),
];
export const retenir = [r`Proportion : $p = \dfrac{\text{partie}}{\text{tout}}$`, r`Partie = tout $\times\ p$. Tout = partie $\div\ p$.`, "Une part d'une part : on multiplie."];
export const labo = ["doubleDroite", { ...cerises, kCurseur: { nom: "Coefficient", min: .5, max: 5, pas: .5 } }];
