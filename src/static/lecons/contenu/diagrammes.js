import { r, E, choix, nombre, but, tri, paires, partie, exemple, cours, formule, methode } from "../dsl.js";
import { B } from "./outils.js";
const T = { noms: ["Bus", "Vélo", "Pied", "Auto"], effectifs: [8, 4, 6, 6], max: 14 };
const boites = { A: [4, 8, 12, 16, 19], B: [6, 11, 14, 15, 18] };

export const intro = {
  pourquoi: "Un bon graphique fait comprendre en deux secondes. Un graphique truqué trompe en deux secondes aussi. Apprends à les lire, à les construire, et à repérer l'arnaque.",
  savoir: ["passer d'un effectif à un angle, et inversement ;", "repérer un graphique trompeur ;", "lire une boîte à moustaches."],
  avant: ["La proportionnalité.", "La médiane et les quartiles : ils coupent la série en deux, puis en quatre."],
};
export const etapes = [
  ...partie("1. Barres et disque", [
    { titre: "Les mêmes données, deux images", ...E("Des élèves disent comment ils viennent au lycée. Étire les barres : le disque suit. Plus il y a d'élèves, plus la barre est haute et plus la part de disque est grande.", ["diagrammes", T], choix("Que représente le disque entier ?", ["Tous les élèves", "Les élèves du bus", "100 élèves"], 0, "Le disque entier, c'est tout le monde, quel que soit leur nombre.")) },
    { titre: "360° pour tout le monde", ...E("Un tour complet mesure 360°. La moitié : 180°. Le quart : 90°.", ["diagrammes", { ...T, effectifs: [4, 4, 4, 4] }], but("Fais en sorte que le bus occupe **la moitié** du disque.", (s) => s.e[0] > 0 && 2 * s.e[0] === s.e.reduce((a, b) => a + b, 0), { e: [12, 4, 4, 4] }, "Le bus compte alors autant d'élèves que tous les autres réunis.")) },
    exemple("Calculer un angle", "Dans une classe de 24 élèves, 6 viennent à vélo. Quel angle pour le vélo ?", [[r`$\dfrac{6}{24} = \dfrac{1}{4}$`, "La part des vélos dans la classe."], [r`$\dfrac{1}{4} \times 360 = 90$`, "On prend cette même part du disque."], ["Le secteur mesure 90°", "Un secteur est une part de disque, comme une part de pizza."]]),
    { titre: "Dans l'autre sens", ...E("Classe de 24 élèves. Le secteur « Bus » mesure 120°.", ["diagrammes", { ...T, lecture: () => "Total : 24 élèves" }], nombre("Combien d'élèves viennent en bus ?", 8, r`120° sur 360°, c'est un tiers du disque, donc un tiers de la classe : $24 \div 3 = 8$.`, { i: "Quelle fraction de 360° ?" })) },
    { titre: "Un demi-disque", ...E("Un diagramme peut être **semi-circulaire** : un demi-disque. Le total fait alors 180°.", null, nombre("Quel angle pour 6 élèves sur 24 ?", 45, r`Un quart de 180° : $\dfrac{6}{24} \times 180 = 45$.`, { u: "degrés", i: "6 sur 24, c'est un quart." })) },
  ]),
  ...partie("2. Le graphique qui trompe", [
    { titre: "À toi de tricher", ...E("Les deux villes valent 50 et 53 : presque pareil. Change l'endroit où **commence l'axe**.", ["barres", { min: 0, max: 48, pas: 4, echelle: 54, nomX: "Départ de l'axe", lignes: [{ nom: "ville A", morceaux: [["", (x) => 50 - x]] }, { nom: "ville B", morceaux: [["", (x) => 53 - x]] }], lecture: (s) => `Vraies valeurs : 50 et 53. Avec un axe qui part de ${s.x}, la barre B paraît ${(((53 - s.x) / (50 - s.x))).toFixed(1).replace(".", ",")} fois plus longue.` }], but("Fais paraître B plus de **deux fois** plus longue que A.", (s) => (53 - s.x) / (50 - s.x) > 2, { x: 48 }, "Les données n'ont pas changé, seulement l'axe. Premier réflexe devant un graphique : regarder où il commence.")) },
  ]),
  ...partie("3. La boîte à moustaches", [
    { titre: "Cinq nombres", ...E("Ce dessin résume les notes de deux classes, A et B. Touche les points des boîtes pour lire les cinq nombres.", ["boites", { boites, min: 0, max: 20, fixe: true }], paires("Classe A : associe.", [["Plus petite note", "4"], ["$Q_1$", "8"], ["Médiane", "12"], ["$Q_3$", "16"], ["Plus grande note", "19"]], "Les moustaches vont jusqu'aux extrêmes. La boîte va de $Q_1$ à $Q_3$. Le trait à l'intérieur est la médiane.")) },
    cours("Quatre morceaux égaux", "Les cinq nombres coupent la classe en **quatre groupes** d'environ 25 % des élèves chacun :\n\nmoustache gauche, première partie de la boîte, seconde partie de la boîte, moustache droite.\n\nUn morceau long ne contient **pas plus** d'élèves : ils y sont plus dispersés."),
    { titre: "À toi", ...E("", ["boites", { boites, min: 0, max: 20, fixe: true }], choix("Dans la classe B, environ quelle part des élèves a au moins 11 ?", ["75 %", "25 %", "50 %"], 0, "11 est $Q_1$ : un quart avant, trois quarts après.", { 1: "25 %, c'est la part **avant** $Q_1$." })) },
    { titre: "Comparer deux classes", ...E("On regarde deux choses. La **médiane** : le niveau. La **largeur de la boîte** : si elle est étroite, les élèves ont des notes proches. On dit que la classe est homogène.", ["boites", { boites: { A: [4, 8, 12, 16, 19], B: [4, 8, 12, 16, 19] }, min: 0, max: 20 }], but("Modifie B pour qu'elle ait un **meilleur niveau** et soit **plus homogène** que A.", (s) => s.B[2] > s.A[2] && s.B[3] - s.B[1] < s.A[3] - s.A[1], { A: [4, 8, 12, 16, 19], B: [6, 11, 14, 15, 18] }, "Médiane plus haute, boîte plus étroite.")) },
    { titre: "Attention", ...E("", null, tri("Vrai ou faux ?", ["Vrai", "Faux"], [["Boîte large : notes dispersées", 0], ["Boîte large : plus d'élèves dedans", 1], ["La boîte contient environ la moitié des élèves", 0], ["Le trait dans la boîte est la moyenne", 1]], "Le trait est la **médiane**. Une boîte ne donne jamais la moyenne.")) },
  ]),
];
export const defi = [E("**Défi.**", ["boites", { boites, min: 0, max: 20, fixe: true }], choix("Quelle affirmation est certaine pour la classe B ?", ["Au moins 75 % des élèves ont 11 ou plus", "La moyenne est 14", "Personne n'a eu 13", "75 % des élèves ont 15 ou plus"], 0, "$Q_1 = 11$ : au plus un quart est strictement en dessous.", { 1: "14, c'est la médiane.", 3: "C'est l'inverse : 75 % ont 15 **ou moins**." }))];
export const fiche = {
  idee: "Un graphique traduit des nombres en longueurs, en angles ou en positions. Il faut savoir faire la traduction dans les deux sens.",
  cours: [["Diagramme circulaire", r`$$\text{angle} = \dfrac{\text{effectif}}{\text{total}} \times 360$$` + "\n\nPour un demi-disque, on remplace 360 par 180."], ["Boîte à moustaches", "Cinq nombres : minimum, $Q_1$, médiane, $Q_3$, maximum. Environ 25 % des valeurs dans chaque morceau."]],
  methodes: [["Comparer deux boîtes", ["Compare les médianes : le niveau.", "Compare les largeurs des boîtes : la dispersion.", "Écris une phrase pour chacune."], "Médiane 14 contre 12, boîte de largeur 4 contre 8 : B est meilleure et plus homogène."]],
  pieges: [["Croire qu'une boîte plus large contient plus d'élèves.", "Toujours environ 50 %. Ils sont plus dispersés."], ["Lire la médiane comme une moyenne.", "La moyenne n'apparaît pas sur une boîte."], ["Ne pas regarder l'axe.", "S'il ne commence pas à 0, les différences sont grossies."]],
  test: [["10 élèves sur 40 : quel angle sur un disque ?", "Un quart de 360° : 90°."], ["Un secteur de 180° dans une classe de 30 ?", "La moitié : 15 élèves."], ["Dans une boîte, où est le trait intérieur ?", "À la médiane."]],
};
export const cartes = [
  formule("Angle d'un secteur dans un diagramme circulaire", r`$\dfrac{\text{effectif}}{\text{total}} \times 360$`),
  formule("Les cinq nombres d'une boîte à moustaches", "Minimum, $Q_1$, médiane, $Q_3$, maximum"),
  formule("Quelle part des valeurs est dans la boîte ?", "Environ 50 %"),
  methode("Comparer deux boîtes à moustaches", ["Je compare les médianes : le niveau", "Je compare les largeurs : la dispersion"]),
];
export const retenir = ["Angle = part × 360° (180° pour un demi-disque).", "Boîte : minimum, $Q_1$, médiane, $Q_3$, maximum.", "Toujours vérifier où commence l'axe."];
export const labo = ["boites", { boites, min: 0, max: 20 }];
