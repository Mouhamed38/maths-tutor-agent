import { E, choix, nombre, but, ordre, pas, partie, cours, formule, methode } from "../dsl.js";
import { plus } from "./outils.js";
import { angle, lutin } from "./outils_college.js";


const carre = lutin((s) => [["repeter", s.n, [["avancer", 90], ["gauche", s.a]]]], { curseurs: { n: { nom: "Répétitions", min: 1, max: 6 }, a: { nom: "Angle", min: 30, max: 120, pas: 30, fmt: (v) => v + "°" } }, init: { n: 2, a: 60 }, depart: [130, 145] });
const tresor = lutin((s) => [["avancer", s.a * 10], ["gauche", 90], ["avancer", s.b * 10]], { curseurs: { a: { nom: "Premier trajet", min: 1, max: 20, fmt: (v) => String(v * 10) }, b: { nom: "Second trajet", min: 1, max: 12, fmt: (v) => String(v * 10) } }, init: { a: 5, b: 3 }, depart: [60, 150], cible: [[220, 70]] });
const suite = lutin(() => [["avancer", 80], ["gauche", 90], ["avancer", 50], ["tourner", 90], ["avancer", 80]], { depart: [60, 120] });

export const intro = {
  pourquoi: "Un robot fait exactement ce qu'on lui dit. Pas plus, pas moins, et dans l'ordre. Programmer, c'est lui donner une liste d'ordres très précis. Avec Scratch, ces ordres sont des blocs colorés qu'on empile.",
  savoir: ["suivre une séquence d'instructions ;", "utiliser une boucle pour répéter ;", "corriger un programme."],
  avant: ["Un angle se mesure en degrés. Un angle droit : 90°."],
};
export const etapes = [
  ...partie("1. Une liste d'ordres", [
    { titre: "Bloc après bloc", ...E("La flèche orange est le lutin. Il regarde vers la droite. Appuie sur « Bloc suivant » et regarde le bloc qui s'allume.", suite, but("Joue le programme jusqu'au bout.", (s) => s.i >= 5, { i: 5 }, "Le programme se lit de **haut en bas**. « Tourner » ne fait pas avancer : le lutin pivote sur place.")) },
    { titre: "L'ordre compte", ...E("« Avancer de 50, puis tourner à gauche. » Ou : « tourner à gauche, puis avancer de 50. »", null, choix("Le lutin arrive-t-il au même endroit ?", ["Non", "Oui"], 0, "Dans le premier cas il finit à droite, dans le second il finit en haut. Comme mettre ses chaussettes et ses chaussures : l'ordre change tout !")) },
    { titre: "L'étoile", ...E("Règle les deux trajets, puis lance le programme.", tresor, but("Amène le lutin **sur l'étoile**.", (s) => s.a === 16 && s.b === 8, { a: 16, b: 8, i: 3 }, "160 vers la droite, puis 80 vers le haut.", "L'étoile est deux fois plus loin vers la droite que vers le haut.")) },
  ]),
  ...partie("2. Répéter", [
    { titre: "Dessiner un carré", ...E("Un carré a 4 côtés égaux et 4 angles droits. Au lieu d'écrire 8 blocs, on utilise une **boucle** : « répéter ».", carre, but("Règle la boucle pour dessiner un **carré**, puis joue tout.", (s) => s.n === 4 && s.a === 90 && s.i >= 8, { n: 4, a: 90, i: 8 }, "Répéter 4 fois : avancer, tourner de 90°. La boucle évite de recopier.", "Combien de côtés a un carré ? Quel angle ?")) },
    cours("La boucle", "Les blocs placés **à l'intérieur** de « répéter 4 fois » sont joués 4 fois, dans l'ordre.\n\nLes blocs placés **après** la boucle sont joués une seule fois, à la fin."),
    { titre: "Combien de blocs joués ?", ...E("répéter 5 fois : [avancer de 10 ; tourner à droite de 72°]. Puis : avancer de 30.", null, nombre("De combien avance-t-il **en tout** ?", 80, "$5 \\times 10 = 50$ dans la boucle, puis 30 une seule fois.", { i: "Le dernier bloc est-il dans la boucle ?" })) },
  ]),
  ...partie("3. Corriger", [
    { titre: "Trouver le bug", ...E("Une erreur dans un programme s'appelle un **bug**. Mia veut dessiner un carré. Elle écrit : répéter **3** fois [avancer de 60 ; tourner de 90°].", null, choix("Que dessine le lutin ?", ["Un carré à qui il manque un côté", "Un triangle", "Un carré"], 0, "Trois côtés seulement. Il faut répéter 4 fois.")) },
    { titre: "Réparer un chemin", ...E("Le lutin regarde à droite. Il doit monter de 40, puis aller à droite de 70.", null, ordre("Construis le programme.", ["tourner à gauche de 90°", "avancer de 40", "tourner à droite de 90°", "avancer de 70"], ["tourner à droite de 180°"], "Il faut d'abord se tourner vers le haut, avancer, puis se remettre vers la droite.")) },
  ]),
];
export const defi = [E("**Défi.** Pour faire un tour complet, le lutin tourne de 360° en tout. Il dessine une figure avec 3 côtés égaux.", lutin((s) => [["repeter", 3, [["avancer", 100], ["gauche", s.a]]]], { curseurs: { a: { nom: "Angle", min: 60, max: 150, pas: 30, fmt: (v) => v + "°" } }, init: { a: 60 }, depart: [130, 145] }), nombre("De combien doit-il tourner à chaque fois ?", 120, "$360 \\div 3 = 120$. Et pas 60 ! Essaie sur la figure.", { u: "°", i: "Partage le tour complet en 3." }))];
export const fiche = {
  idee: "Un programme est une suite d'ordres joués de haut en bas. Une boucle répète des ordres.",
  cours: [["Séquence", "Les blocs sont joués un par un, dans l'ordre."], ["Boucle", "« répéter 4 fois » rejoue les blocs qui sont à l'intérieur."], ["Tourner", "Le lutin pivote sur place, puis avance dans la nouvelle direction."]],
  methodes: [["Comprendre un programme", ["Prends un crayon et une feuille.", "Joue le lutin : un bloc à la fois.", "Dans une boucle, compte les tours."], ""], ["Dessiner une figure à côtés égaux", ["Répète autant de fois que de côtés.", "Tourne de 360 divisé par le nombre de côtés."], "Carré : 4 fois, 90°"]],
  pieges: [["Croire que « tourner » fait avancer.", "Il pivote seulement."], ["Mettre dans la boucle un bloc qui doit être joué une seule fois.", "Regarde ce qui est à l'intérieur."]],
  test: [["répéter 3 fois [avancer de 20] : distance ?", "60"], ["Angle pour un carré ?", "90°"], ["Une erreur de programme ?", "Un bug"]],
};
export const cartes = [
  formule("Dans quel ordre un programme est-il joué ?", "De haut en bas, un bloc à la fois"),
  formule("À quoi sert une boucle « répéter » ?", "À rejouer plusieurs fois les blocs qui sont à l'intérieur"),
  formule("Programme pour un carré", "répéter 4 fois :\n  avancer\n  tourner de 90°"),
  methode("Trouver un bug", ["Je joue le lutin sur une feuille, bloc par bloc", "Je compare avec ce que je voulais", "Je corrige le bloc fautif"]),
];
export const retenir = ["L'ordre des blocs compte.", "Une boucle évite de recopier.", "Pour trouver un bug, joue le programme toi-même."];
export const labo = carre;
