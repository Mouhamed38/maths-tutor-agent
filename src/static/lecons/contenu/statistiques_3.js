import { r, E, choix, nombre, but, tri, paires, pas, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, DOUX, TRAIT } from "./outils.js";


const P2 = ["points", { min: 0, max: 20, valeurs: [7, 10, 11, 12, 15], montre: ["moyenne", "mediane"] }];
const tab = ["libre", { w: 360, h: 185, init: { a: 5, b: 5, c: 5 }, curseurs: { a: { nom: "Élèves à 8", min: 0, max: 10 }, b: { nom: "Élèves à 12", min: 0, max: 10 }, c: { nom: "Élèves à 16", min: 0, max: 10 } }, dessine: (sc, s, x) => { const n = s.a + s.b + s.c, t = 8 * s.a + 12 * s.b + 16 * s.c; for (let v = 0; v <= 10; v += 2) { sc.seg(40, 155 - 14 * v, 340, 155 - 14 * v, TRAIT); sc.txt(25, 159 - 14 * v, v, DOUX, { "font-size": 11 }); } [[8, s.a, B], [12, s.b, V], [16, s.c, G]].forEach(([v, e, c], i) => { sc.rect(70 + 95 * i, 155 - 14 * e, 50, 14 * e, c, { rx: 3 }); sc.txt(95 + 95 * i, 174, "note " + v, c, { "font-weight": 700, "font-size": 13 }); }); x.lire(n ? `$\\dfrac{${s.a} \\times 8 + ${s.b} \\times 12 + ${s.c} \\times 16}{${n}} ${t / n * 100 % 1 ? "\\approx" : "="} ${fr(Math.round(t / n * 100) / 100)}$` : "Aucun élève"); } }];

export const intro = {
  pourquoi: "Deux joueurs marquent 12 points par match en moyenne. L'un est toujours entre 10 et 14, l'autre fait 0 ou 24. Lequel prendre dans ton équipe ? La moyenne ne suffit pas : il faut aussi regarder la **dispersion**.",
  savoir: ["calculer une moyenne avec des effectifs ;", "trouver médiane et étendue ;", "comparer deux séries et argumenter."],
  avant: ["Moyenne : somme ÷ nombre de valeurs.", "Médiane : la valeur du milieu, une fois rangé."],
};
export const etapes = [
  ...partie("1. Moyenne avec effectifs", [
    { titre: "Combien d'élèves à chaque note ?", ...E("Les barres montrent combien d'élèves ont chaque note. La moyenne se calcule en dessous.", tab, but("Avec **au moins un élève** à chaque note, obtiens une moyenne de **13**.", (s) => s.a > 0 && s.b > 0 && s.c > 0 && 8 * s.a + 12 * s.b + 16 * s.c === 13 * (s.a + s.b + s.c), { a: 1, b: 4, c: 3 }, "Par exemple 1, 4 et 3 élèves : $(8 + 48 + 48) \\div 8 = 13$. Chaque note compte autant de fois qu'il y a d'élèves.", "Il faut plus d'élèves à 16 qu'à 8.")) },
    cours("Moyenne pondérée", "On multiplie chaque valeur par son effectif, on additionne, et on divise par l'effectif **total**.\n\n3 élèves à 10, 5 élèves à 14 :\n\n" + r`$$\dfrac{3 \times 10 + 5 \times 14}{3 + 5} = \dfrac{100}{8} = 12,5$$` + "\n\nOn divise par 8, le nombre d'élèves, pas par 2."),
    { titre: "À toi", ...E("Pointures : 4 élèves en 38, 1 élève en 43.", null, nombre("Quelle est la pointure moyenne ?", 39, "$(4 \\times 38 + 43) \\div 5 = 195 \\div 5 = 39$.")) },
  ]),
  ...partie("2. Médiane et étendue", [
    { titre: "Deux centres", ...E("Le trait vert est la médiane, le triangle orange la moyenne.", P2, but("Garde la médiane à 11, mais fais passer la moyenne à **12**.", (s) => { const v = [...s.v].sort((a, b) => a - b); return v[2] === 11 && v.reduce((a, b) => a + b) === 60; }, { v: [7, 10, 11, 12, 20] }, "Il suffit d'éloigner la plus grande note. La médiane, elle, ne bouge pas.")) },
    { titre: "Avec des effectifs", ...E("Âges : 13 ans (4 élèves), 14 ans (9 élèves), 15 ans (6 élèves).", null, pas("Trouve la médiane.", [["Combien d'élèves ?", [["19", true], ["3", false, "On compte les élèves, pas les âges."]], "$4 + 9 + 6$."], ["Quelle position ?", [["La 10e", true], ["La 9e", false, "Avec 19 : 9 avant, 1 au milieu, 9 après."]], "Le milieu de 19."], ["Quel âge ?", [["14 ans", true], ["15 ans", false, "Du 5e au 13e élève, on a 14 ans."]], "Compte : 4, puis 13..."]], "La médiane est 14 ans.", "")) },
    cours("Les effectifs cumulés", "Pour trouver une position sans tout écrire, on **cumule** : on additionne les effectifs au fur et à mesure.\n\n13 ans : 4\n\n14 ans : $4 + 9 = 13$\n\n15 ans : $13 + 6 = 19$\n\nLa 10e personne est dans le groupe qui va de 5 à 13 : 14 ans.\n\n**Étendue** : $15 - 13 = 2$ ans."),
  ]),
  ...partie("3. Comparer", [
    { titre: "Les deux joueurs", ...E("Adam : 10, 11, 12, 13, 14.\n\nBilal : 0, 4, 12, 20, 24.", null, tri("Vrai ou faux ?", ["Vrai", "Faux"], [["Ils ont la même moyenne", 0], ["Ils ont la même médiane", 0], ["Ils ont la même étendue", 1], ["Adam est plus régulier", 0]], "Moyenne et médiane : 12 pour les deux. Étendue : 4 pour Adam, 24 pour Bilal.")) },
    { titre: "Argumenter", ...E("Classe A : moyenne 11, médiane 13. Classe B : moyenne 11, médiane 10.", null, choix("Que peut-on affirmer ?", ["Dans A, au moins la moitié des élèves a 13 ou plus", "Les deux classes ont les mêmes notes", "B est meilleure"], 0, "Et si la moyenne de A est plus basse que sa médiane, c'est que quelques notes très faibles la tirent vers le bas.")) },
    { titre: "Au tableur", ...E("Dans une feuille de calcul, les notes sont dans les cellules A1 à A20.", null, paires("Quelle formule ?", [["La moyenne", "=MOYENNE(A1:A20)"], ["La médiane", "=MEDIANE(A1:A20)"], ["L'étendue", "=MAX(A1:A20)-MIN(A1:A20)"]], "Une formule commence toujours par **=**. Et « A1:A20 » veut dire « de A1 jusqu'à A20 ».")) },
  ]),
];
export const defi = [E("**Défi.** Après 4 contrôles, Inès a 12 de moyenne.", null, nombre("Combien doit-elle avoir au 5e pour atteindre 13 de moyenne ?", 17, "Total actuel : $4 \\times 12 = 48$. Total voulu : $5 \\times 13 = 65$. $65 - 48 = 17$.", { i: "Calcule le total de points avant et après." }))];
export const fiche = {
  idee: "Pour décrire un groupe : un centre (moyenne ou médiane) et une dispersion (étendue).",
  cours: [["Moyenne pondérée", r`$\dfrac{\text{somme des valeurs} \times \text{effectifs}}{\text{effectif total}}$`], ["Médiane", "La moitié du groupe de chaque côté."], ["Étendue", "Maximum - minimum. Petite : groupe régulier."]],
  methodes: [["Médiane avec un tableau d'effectifs", ["Calcule l'effectif total.", "Trouve la position du milieu.", "Cumule les effectifs jusqu'à cette position."], "19 élèves : le 10e"], ["Comparer deux séries", ["Compare les moyennes ou les médianes.", "Compare les étendues.", "Conclus avec une phrase."], ""]],
  pieges: [["Diviser par le nombre de lignes du tableau.", "Par l'effectif total."], ["Chercher le milieu des valeurs sans les effectifs.", "On cherche la personne du milieu."]],
  test: [["2 élèves à 5 et 3 à 15 : moyenne ?", "11"], ["25 valeurs : position de la médiane ?", "La 13e"], ["Même moyenne, étendue plus petite ?", "Série plus régulière"]],
};
export const cartes = [
  formule("Moyenne pondérée", r`$\dfrac{\text{somme des (valeur} \times \text{effectif)}}{\text{effectif total}}$`),
  methode("Médiane avec des effectifs", ["Je calcule l'effectif total", "Je trouve la position du milieu", "Je cumule les effectifs jusqu'à elle"]),
  formule("Que montre l'étendue ?", "Si la série est régulière (petite) ou dispersée (grande)"),
  methode("Comparer deux séries", ["Je compare moyennes ou médianes", "Je compare les étendues", "Je conclus par une phrase"]),
];
export const retenir = ["On divise par l'effectif total.", "Médiane : cherche la personne du milieu.", "Compare un centre ET une dispersion."];
export const labo = P2;
