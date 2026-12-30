import { r, E, choix, nombre, but, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, O, DOUX, ENCRE, axe } from "./outils.js";


const F = [15, 15, 40, 20, 10], C = [0, 15, 30, 70, 90, 100];
const histo = ["libre", { w: 360, h: 190, init: { e: [15, 15, 40, 20, 10], t: -1 }, dessine: (sc, s, x) => {
  const X = axe(sc, 0, 5, 160, 1); for (let v = 10; v <= 40; v += 10) { sc.seg(X(0), 160 - 3.4 * v, X(5), 160 - 3.4 * v, "#1f2338"); sc.txt(X(0) - 12, 164 - 3.4 * v, v, DOUX, { "font-size": 10 }); }
  s.e.forEach((v, i) => { const n = sc.rect(X(i) + 1, 160 - 3.4 * v, X(i + 1) - X(i) - 2, 3.4 * v, s.t === i ? O : V, { opacity: .85 }); sc.clic(n, "c" + i, () => { x.s.t = i; x.touche(); }, `de ${i} à ${i + 1} h`); sc.txt((X(i) + X(i + 1)) / 2, 154 - 3.4 * v, v, ENCRE, { "font-weight": 700, "font-size": 12 }); });
  sc.txt(326, 14, "en heures", DOUX, { "font-size": 11 }); x.lire(s.t < 0 ? "Touche une barre." : `$[${s.t}\\,;${s.t + 1}[$ : **${s.e[s.t]} élèves** passent entre ${s.t} h et ${s.t + 1} h devant un écran.`);
} }];
const poly = ["repere", { x: [-.5, 5.5], y: [-12, 108], h: 270, grad: 1, gradY: 10, points: [{ nom: "M", x: 1, y: 15, sur: (x) => { const i = Math.min(4, Math.max(0, Math.floor(x))); return x <= 0 ? 0 : x >= 5 ? 100 : C[i] + (x - i) * F[i]; }, dom: [0, 5], pas: .5, etiq: "" }], avant: (d, s) => { for (let i = 0; i < 5; i++) d.seg(i, C[i], i + 1, C[i + 1], V, { "stroke-width": 3 }); C.forEach((v, i) => d.pt(i, v, "", V)); d.seg(0, s.M.y, s.M.x, s.M.y, O, { "stroke-dasharray": "4 4" }); d.seg(s.M.x, 0, s.M.x, s.M.y, O, { "stroke-dasharray": "4 4" }); }, lecture: (s) => `**${fr(s.M.y)} %** des élèves passent moins de **${fr(s.M.x)} h** devant un écran.` }];

export const intro = {
  pourquoi: "On demande à 100 élèves leur temps d'écran. Les réponses vont dans tous les sens : 1 h 12, 1 h 47, 2 h 03... Pour y voir clair, on les range dans des boîtes : « entre 1 h et 2 h », « entre 2 h et 3 h ». Ce sont des **classes**.",
  savoir: ["lire un histogramme ;", "calculer une moyenne avec des classes ;", "lire un polygone des fréquences cumulées et trouver la classe médiane."],
  avant: ["$[1\\,;2[$ : de 1 inclus à 2 exclu.", "Moyenne pondérée : on multiplie par les effectifs, puis on divise par le total."],
};
export const etapes = [
  ...partie("1. Ranger dans des boîtes", [
    { titre: "Un histogramme", ...E("Chaque barre est une classe d'une heure. Le nombre au-dessus dit combien d'élèves sont dedans.", histo, but("Touche la classe où il y a le plus d'élèves.", (s) => s.t === 2, { t: 2 }, "La classe $[2\\,;3[$ contient 40 élèves : ils passent au moins 2 h et moins de 3 h devant un écran.")) },
    cours("À savoir", "Une **classe** $[a\\,;b[$ regroupe toutes les valeurs de $a$ inclus à $b$ exclu. Ainsi, « exactement 2 h » va dans $[2\\,;3[$, et dans une seule boîte.\n\nUn **histogramme** a des barres **collées**, parce que les classes se suivent. Quand elles ont toutes la même largeur, la hauteur donne l'effectif.\n\nEn regroupant, on perd un peu d'information : on ne connaît plus les valeurs exactes."),
    { titre: "Où le ranger ?", ...E("", null, choix("Un élève répond « 3 h pile ». Dans quelle classe est-il ?", ["$[3\\,;4[$", "$[2\\,;3[$", "Dans les deux"], 0, "Le crochet tourné vers l'extérieur exclut 3 de la classe $[2\\,;3[$.")) },
  ]),
  ...partie("2. Une moyenne sans les valeurs exactes", [
    { titre: "L'idée", ...E("15 élèves sont dans la classe $[1\\,;2[$. On ne connaît pas leurs temps exacts.", null, choix("Quelle valeur raisonnable utiliser pour chacun ?", ["Le centre : 1,5 h", "Le début : 1 h", "La fin : 2 h"], 0, r`Certains sont en dessous, d'autres au-dessus : le **centre** est le meilleur compromis. $\dfrac{1 + 2}{2} = 1,5$.`)) },
    exemple("Le calcul complet", "Effectifs 15, 15, 40, 20, 10 pour les classes de 0 à 5 h.", [["Centres : 0,5 ; 1,5 ; 2,5 ; 3,5 ; 4,5", "Le milieu de chaque classe."], [r`$15 \times 0,5 + 15 \times 1,5 + 40 \times 2,5 + 20 \times 3,5 + 10 \times 4,5$`, "Chaque centre, multiplié par l'effectif."], ["$= 7,5 + 22,5 + 100 + 70 + 45 = 245$", "On additionne."], [r`$\dfrac{245}{100} = 2,45$ h`, "On divise par l'effectif total. C'est une valeur **approchée** de la moyenne : environ 2 h 27."]]),
    { titre: "À toi", ...E("Dans un club, 10 personnes ont entre 10 et 20 ans, et 30 personnes entre 20 et 30 ans.", null, nombre("Estime l'âge moyen.", 22.5, r`Centres : 15 et 25. $\dfrac{10 \times 15 + 30 \times 25}{40} = \dfrac{900}{40} = 22,5$.`, { u: "ans", i: "Remplace chaque classe par son centre." })) },
  ]),
  ...partie("3. Cumuler", [
    { titre: "Additionner au fur et à mesure", ...E("Fréquences : 15 %, 15 %, 40 %, 20 %, 10 %. La **fréquence cumulée** compte tout ce qui est avant : moins de 1 h, 15 %. Moins de 2 h, $15 + 15 = 30$ %.", null, nombre("Quel pourcentage d'élèves passe moins de 3 h ?", 70, "$30 + 40 = 70$ %.", { u: "%" })) },
    { titre: "Le polygone", ...E("On place ces pourcentages au **bout** de chaque classe et on relie. Déplace le point sur la ligne.", poly, but("Trouve le temps en dessous duquel se trouvent 50 % des élèves.", (s) => s.M.x === 2.5, { M: { x: 2.5, y: 50 } }, "La moitié des élèves passe moins de 2,5 h : c'est une estimation de la **médiane**. Elle tombe dans la classe $[2\\,;3[$, qu'on appelle la **classe médiane**.", "Cherche la hauteur 50 sur l'axe vertical.")) },
    { titre: "Lire dans les deux sens", ...E("Sers-toi du point orange.", poly, nombre("Quel pourcentage d'élèves passe **plus** de 4 h devant un écran ?", 10, "90 % passent moins de 4 h, donc il en reste $100 - 90 = 10$ %.", { u: "%", i: "Lis d'abord ceux qui passent moins de 4 h." })) },
    { titre: "Sans dessin", ...E("Fréquences cumulées : moins de 10 min, 20 %. Moins de 20 min, 45 %. Moins de 30 min, 80 %. Moins de 40 min, 100 %.", null, choix("Quelle est la classe médiane ?", ["$[20\\,;30[$", "$[10\\,;20[$", "$[30\\,;40[$"], 0, "On cherche où l'on **dépasse** 50 %. À 20 min on est à 45 %, à 30 min à 80 % : c'est entre les deux.")) },
  ]),
];
export const defi = [E("**Défi.** Entre 20 et 30 min, les fréquences cumulées passent de 40 % à 80 %. On suppose que la ligne est droite.", null, nombre("À combien de minutes estime-t-on la médiane ?", 22.5, "De 40 à 80 %, il y a 40 points pour 10 min. Il en faut 10 pour atteindre 50 %, soit un quart de la classe : 2,5 min. Donc 22,5 min.", { u: "min", i: "Quelle part du chemin entre 40 % et 80 % faut-il faire pour atteindre 50 % ?" }))];
export const fiche = {
  idee: "Quand il y a trop de valeurs différentes, on les range dans des classes. On perd un peu de précision, on gagne en clarté.",
  cours: [["Classe", "$[a\\,;b[$ : $a$ inclus, $b$ exclu. Son centre est $\\dfrac{a + b}{2}$."], ["Histogramme", "Barres collées. Avec des classes de même largeur, la hauteur donne l'effectif."], ["Moyenne", "On remplace chaque classe par son centre. Le résultat est approché."], ["Fréquences cumulées", "On additionne au fur et à mesure. On place les points au **bout** de chaque classe."], ["Classe médiane", "Celle où les fréquences cumulées atteignent 50 %."]],
  methodes: [["Estimer la moyenne", ["Calcule le centre de chaque classe.", "Multiplie par l'effectif et additionne.", "Divise par l'effectif total."], r`$\dfrac{10 \times 15 + 30 \times 25}{40} = 22,5$`], ["Lire la médiane sur le polygone", ["Pars de 50 % sur l'axe vertical.", "Va jusqu'à la ligne, puis descends."], ""]],
  pieges: [["Placer les fréquences cumulées au centre des classes.", "On les place au **bout** : « moins de 3 h » se lit en 3."], ["Diviser par le nombre de classes.", "On divise par l'effectif total."], ["Donner la moyenne comme exacte.", "Elle est estimée."]],
  test: [["Centre de $[20\\,;50[$ ?", "35"], ["Fréquences 25 %, 35 %, 40 % : fréquence cumulée après la deuxième classe ?", "60 %"], ["10 est-il dans $[5\\,;10[$ ?", "Non."]],
};
export const cartes = [
  formule("Centre de la classe $[a\\,;b[$", r`$\dfrac{a + b}{2}$`),
  formule("Qu'est-ce qu'une fréquence cumulée ?", "Le pourcentage de valeurs qui sont avant un certain nombre\nOn additionne les fréquences au fur et à mesure"),
  formule("Qu'est-ce que la classe médiane ?", "La classe où les fréquences cumulées atteignent 50 %"),
  methode("Estimer une moyenne avec des classes", ["Je prends le centre de chaque classe", "Je multiplie par l'effectif et j'additionne", "Je divise par l'effectif total"]),
];
export const retenir = ["Pour la moyenne, chaque classe est remplacée par son centre.", "Les fréquences cumulées se placent au bout des classes.", "La classe médiane est celle où l'on atteint 50 %."];
export const labo = poly;
