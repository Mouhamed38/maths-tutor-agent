import { E, choix, nombre, but, paires, pas, partie, cours, formule, methode } from "../dsl.js";
import { V, G, O, DOUX, TRAIT, ENCRE, NOIR } from "./outils.js";
import { tableau } from "./outils_college.js";


const noms = ["Foot", "Danse", "Judo", "Natation"];
const baton = (e, p = {}) => ["diagrammes", { noms, effectifs: e, max: 12, ...p }];
const croise = ["libre", { w: 360, h: 150, dessine: (sc) => [["", "Filles", "Garçons", "Total"], ["Cantine", 8, 7, 15], ["Maison", 6, 4, 10], ["Total", 14, 11, 25]].forEach((l, j) => l.forEach((t, i) => { const ici = i === 2 && j === 1, bord = !i || !j; sc.rect(6 + 88 * i, 4 + 36 * j, 84, 32, ici ? O : bord ? "#1d1b3a" : "#171a2e", { rx: 5, stroke: TRAIT }); sc.txt(48 + 88 * i, 25 + 36 * j, t, ici ? NOIR : bord ? V : i === 3 || j === 3 ? G : ENCRE, { "font-weight": 700, "font-size": 14 }); })) }];
const courbe = ["libre", { w: 360, h: 200, init: { h: 8 }, curseurs: { h: { nom: "Heure", min: 8, max: 18, pas: 2, fmt: (v) => v + " h" } }, dessine: (sc, s, x) => {
  const T = { 8: 6, 10: 10, 12: 16, 14: 20, 16: 18, 18: 12 }, X = (h) => 45 + 29 * (h - 8), Y = (t) => 170 - 7 * t; for (let t = 0; t <= 20; t += 5) { sc.seg(45, Y(t), 345, Y(t), TRAIT, { "stroke-width": 1 }); sc.txt(30, Y(t) + 4, t, DOUX, { "font-size": 12 }); } const k = Object.keys(T).map(Number); k.forEach((h, i) => { sc.txt(X(h), 190, h + " h", DOUX, { "font-size": 12 }); if (i) sc.seg(X(k[i - 1]), Y(T[k[i - 1]]), X(h), Y(T[h]), V, { "stroke-width": 3 }); }); k.forEach((h) => sc.rond(X(h), Y(T[h]), h === s.h ? 7 : 4, h === s.h ? O : V)); sc.seg(X(s.h), 170, X(s.h), Y(T[s.h]), O, { "stroke-dasharray": "4 4" }); sc.seg(45, Y(T[s.h]), X(s.h), Y(T[s.h]), O, { "stroke-dasharray": "4 4" });
  x.lire(`À ${s.h} h, il fait **${T[s.h]} °C**`);
} }];

export const intro = {
  pourquoi: "Quel est le sport préféré de la classe ? Quand a-t-il fait le plus chaud ? On pourrait lire une longue liste... ou regarder un dessin. Les tableaux et les graphiques rendent les informations faciles à voir.",
  savoir: ["lire et compléter un tableau ;", "lire un diagramme en barres, circulaire ou une courbe ;", "choisir et construire un graphique."],
  avant: ["Une graduation : chercher combien vaut un intervalle."],
};
export const etapes = [
  ...partie("1. Ranger dans un tableau", [
    { titre: "Compter", ...E("Réponses de la classe : foot, judo, foot, danse, foot, judo, natation, foot, danse, foot.", null, nombre("Combien d'élèves ont répondu « foot » ?", 5, "Ce nombre s'appelle un **effectif**. Le tableau garde seulement les effectifs : foot 5, danse 2, judo 2, natation 1.")) },
    cours("Un tableau à double entrée", "Il croise **deux** informations. Dans chaque case, on lit à la fois la ligne et la colonne.\n\nIci, la case orange dit : **7** garçons mangent à la cantine.\n\nLes totaux se calculent en ligne et en colonne : $8 + 7 = 15$ et $8 + 6 = 14$.", croise),
    { titre: "La case vide", ...E("Dans une classe de 28 élèves, il y a 15 filles. 9 filles et 6 garçons font de la musique.", null, nombre("Combien de garçons **ne** font **pas** de musique ?", 7, "Garçons : $28 - 15 = 13$. Sans musique : $13 - 6 = 7$.", { i: "D'abord, combien de garçons ?" })) },
  ]),
  ...partie("2. Lire un graphique", [
    { titre: "Des barres", ...E("La hauteur d'une barre donne l'effectif. Tire sur les barres pour les régler.", baton([4, 3, 2, 1]), but("Règle le diagramme : **foot 5**, **danse 2**, **judo 2**, **natation 1**.", (s) => s.e.join() === "5,2,2,1", { e: [5, 2, 2, 1] }, "À droite, le même résultat en **diagramme circulaire** : plus la part est grande, plus il y a d'élèves. 5 élèves sur 10, c'est la moitié du disque.")) },
    { titre: "Un camembert", ...E("Un diagramme circulaire représente 40 livres. La part des BD fait exactement un **quart** du disque.", null, nombre("Combien y a-t-il de BD ?", 10, "$40 \\div 4 = 10$.")) },
    { titre: "Une courbe", ...E("La courbe montre comment la température change dans la journée. Déplace l'heure.", courbe, but("Trouve l'heure où il fait **le plus chaud**.", (s) => s.h === 14, { h: 14 }, "On cherche le point le plus haut, puis on descend lire l'heure : 14 h, avec 20 °C.")) },
    { titre: "Monte ou descend ?", ...E("Regarde la courbe entre 14 h et 18 h.", courbe, choix("Que fait la température ?", ["Elle baisse", "Elle monte", "Elle reste pareille"], 0, "La courbe descend : 20 °C, puis 18 °C, puis 12 °C.")) },
  ]),
  ...partie("3. Choisir et se méfier", [
    { titre: "Le bon graphique", ...E("", null, paires("Quel graphique choisir ?", [["Comparer le nombre de livres lus par 5 amis", "des barres"], ["Suivre la taille d'un bébé mois après mois", "une courbe"], ["Montrer la part de chaque transport dans la classe", "un disque partagé"]], "Comparer : des barres. Une évolution dans le temps : une courbe. Des parts d'un tout : un diagramme circulaire.")) },
    { titre: "Un graphique qui trompe", ...E("Un journal montre deux barres : 98 et 100. L'axe ne commence pas à 0, mais à 97. La seconde barre paraît 3 fois plus haute.", null, choix("Y a-t-il vraiment 3 fois plus ?", ["Non, 98 et 100 sont presque égaux", "Oui"], 0, "Regarde toujours où commence l'axe et combien vaut une graduation.")) },
  ]),
];
export const defi = [E("**Défi.** Sur un axe, entre 0 et 50, il y a 5 intervalles. Une barre s'arrête au milieu du quatrième intervalle.", null, nombre("Quel nombre représente-t-elle ?", 35, "Un intervalle vaut 10. Le quatrième va de 30 à 40 : son milieu est 35.", { i: "Combien vaut un intervalle ?" }))];
export const fiche = {
  idee: "Un graphique transforme des nombres en dessin. Il faut lire le titre, les axes et la graduation avant tout.",
  cours: [["Effectif", "Le nombre de fois où une réponse apparaît."], ["Tableau à double entrée", "On lit au croisement d'une ligne et d'une colonne."], ["Graphiques", "Barres pour comparer, courbe pour suivre dans le temps, disque pour les parts."]],
  methodes: [["Lire un graphique", ["Lis le titre et le nom des axes.", "Cherche combien vaut une graduation.", "Place ton doigt, puis lis sur l'axe."], ""]],
  pieges: [["Croire qu'une graduation vaut toujours 1.", "Calcule-la."], ["Inverser les axes.", "L'heure est en bas, la température à gauche."]],
  test: [["Une demi-part de disque, 30 élèves ?", "15 élèves"], ["Quel graphique pour une température ?", "Une courbe"], ["0 à 20 en 4 intervalles : un intervalle ?", "5"]],
};
export const cartes = [
  formule("Qu'est-ce qu'un effectif ?", "Le nombre de fois où une réponse apparaît"),
  methode("Lire un graphique", ["Je lis le titre et les axes", "Je cherche combien vaut une graduation", "Je lis la valeur"]),
  formule("Barres, courbe, disque : quand ?", "Barres : comparer\nCourbe : suivre dans le temps\nDisque : montrer des parts"),
];
export const retenir = ["Lis toujours le titre, les axes et la graduation.", "Comparer : barres. Évolution : courbe. Parts : disque."];
export const labo = baton([5, 2, 2, 1]);
