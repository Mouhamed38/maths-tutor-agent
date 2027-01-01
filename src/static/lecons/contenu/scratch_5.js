import { E, choix, nombre, but, paires, pas, partie, cours, formule, methode } from "../dsl.js";
import { lutin } from "./outils_college.js";


const poly = lutin((s) => [["repeter", s.n, [["avancer", 60], ["gauche", s.a]]]], { curseurs: { n: { nom: "Répétitions", min: 2, max: 8 }, a: { nom: "Angle", min: 40, max: 120, pas: 5, fmt: (v) => v + "°" } }, init: { n: 3, a: 90 }, depart: [150, 155] });
const esc = lutin((s) => [["repeter", s.n, [["avancer", 30], ["gauche", 90], ["avancer", 20], ["tourner", 90]]]], { curseurs: { n: { nom: "Marches", min: 1, max: 8 } }, init: { n: 2 }, depart: [40, 160], cible: [[220, 40]] });
const vari = lutin((s) => [["mettre", "nombre", s.x], ["ajouter", "nombre", 3], ["mettre", "nombre", (v) => v.nombre * 2, "nombre × 2"], ["dire", (v) => v.nombre, "nombre"]], { curseurs: { x: { nom: "Nombre choisi", min: 0, max: 12 } }, init: { x: 2 }, dessin: false });

export const intro = {
  pourquoi: "Dessiner un escalier de 100 marches, ou un polygone à 12 côtés : trop long à la main. Avec une boucle, cinq blocs suffisent. Et avec une variable, le programme se souvient d'un nombre.",
  savoir: ["utiliser une boucle « répéter » ;", "dessiner des polygones réguliers ;", "suivre la valeur d'une variable."],
  avant: ["Un programme se lit de haut en bas.", "Un tour complet : 360°."],
};
export const etapes = [
  ...partie("1. Trouver ce qui se répète", [
    { titre: "L'escalier", ...E("Une marche : avancer de 30, monter de 20. Combien de fois faut-il répéter pour atteindre l'étoile ? Lance le programme.", esc, but("Atteins l'étoile et joue tout le programme.", (s) => s.n === 6 && s.i >= 24, { n: 6, i: 24 }, "6 marches. Le **motif** (une marche) est dans la boucle. À la fin du motif, le lutin regarde de nouveau à droite, prêt à recommencer.")) },
    cours("Construire une boucle", "1. Dessine la figure et cherche le **motif** qui se répète.\n\n2. Écris les blocs pour **un seul** motif.\n\n3. Vérifie que le lutin finit dans la bonne position pour recommencer.\n\n4. Mets le tout dans « répéter »."),
  ]),
  ...partie("2. Les polygones", [
    { titre: "Un hexagone", ...E("Un hexagone régulier a 6 côtés égaux. En faisant tout le tour, le lutin tourne de 360° en tout.", poly, but("Dessine un **hexagone** (6 côtés) qui se ferme, et joue tout.", (s) => s.n === 6 && s.a === 60 && s.i >= 12, { n: 6, a: 60, i: 12 }, "$360 \\div 6 = 60$. Pour un polygone régulier à $n$ côtés : tourner de $360 \\div n$.", "Partage 360° en 6.")) },
    { titre: "À toi", ...E("", null, paires("De combien tourner à chaque coin ?", [["Triangle équilatéral", "120°"], ["Carré", "90°"], ["Pentagone (5 côtés)", "72°"], ["Octogone (8 côtés)", "45°"]], "360 divisé par le nombre de côtés.")) },
    { titre: "Le piège du triangle", ...E("Un triangle équilatéral a des angles de 60°. Nora écrit « tourner de 60° ».", poly, choix("Pourquoi son triangle ne se ferme-t-il pas ?", ["Le lutin tourne de l'angle **extérieur** : 120°", "Il manque une répétition", "Le côté est trop long"], 0, "S'il ne tournait pas, le lutin continuerait tout droit. Pour faire un coin de 60°, il doit tourner de $180 - 60 = 120°$.")) },
  ]),
  ...partie("3. Une boîte pour se souvenir", [
    cours("La variable", "Une **variable**, c'est une boîte avec une étiquette. On y range un nombre.\n\n**mettre nombre à 5** : on vide la boîte et on y met 5.\n\n**ajouter 3 à nombre** : on ajoute 3 à ce qu'il y avait.\n\nLa boîte ne garde que la **dernière** valeur."),
    { titre: "Suivre la boîte", ...E("Avance bloc par bloc et regarde la valeur de « nombre ».", vari, but("Choisis un nombre de départ pour que le lutin dise **20**, et joue jusqu'au bout.", (s) => s.x === 7 && s.i >= 4, { x: 7, i: 4 }, "$7 + 3 = 10$, puis $10 \\times 2 = 20$.", "Fais le chemin à l'envers : 20, puis la moitié, puis moins 3.")) },
    { titre: "Sans ordinateur", ...E("mettre $n$ à 4 ; répéter 3 fois : [ajouter 5 à $n$] ; dire $n$.", null, nombre("Que dit le lutin ?", 19, "4, puis 9, puis 14, puis 19.", { i: "Écris la valeur de $n$ après chaque tour." })) },
  ]),
];
export const defi = [E("**Défi.** mettre $s$ à 0 ; mettre $k$ à 1 ; répéter 4 fois : [ajouter $k$ à $s$ ; ajouter 1 à $k$] ; dire $s$.", null, nombre("Que dit le lutin ?", 10, "$s$ vaut 1, puis 3, puis 6, puis 10 : c'est $1 + 2 + 3 + 4$.", { i: "Fais un tableau avec une colonne pour $s$ et une pour $k$." }))];
export const fiche = {
  idee: "Une boucle répète un motif. Une variable garde un nombre en mémoire.",
  cours: [["Boucle", "On écrit un seul motif, et on le répète."], ["Polygone régulier à $n$ côtés", "répéter $n$ fois : avancer, tourner de $360 \\div n$."], ["Variable", "« mettre » remplace la valeur, « ajouter » la modifie."]],
  methodes: [["Suivre un programme avec une variable", ["Fais un tableau.", "Écris la valeur après chaque bloc.", "Dans une boucle, une ligne par tour."], "4, 9, 14, 19"]],
  pieges: [["Triangle : tourner de 60°.", "On tourne de 120°, l'angle extérieur."], ["Croire que la variable garde toutes ses valeurs.", "Seulement la dernière."]],
  test: [["Angle pour un polygone à 10 côtés ?", "36°"], ["mettre x à 3, ajouter 4 à x : x ?", "7"], ["répéter 5 fois [avancer de 12] ?", "60 pas"]],
};
export const cartes = [
  formule("De combien tourner pour un polygone régulier à $n$ côtés ?", "$360 \\div n$ degrés"),
  formule("« mettre x à 5 » et « ajouter 5 à x »", "Mettre : x vaut 5, l'ancienne valeur est perdue\nAjouter : x augmente de 5"),
  methode("Construire une boucle", ["Je repère le motif qui se répète", "J'écris les blocs d'un seul motif", "Je vérifie la position finale du lutin", "Je répète"]),
  formule("Triangle équilatéral : de combien tourner ?", "120°, l'angle extérieur, pas 60°"),
];
export const retenir = ["Trouve le motif, puis répète-le.", "On tourne de 360 ÷ n.", "Une variable garde seulement la dernière valeur."];
export const labo = poly;
