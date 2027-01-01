import { E, choix, nombre, but, paires, partie, cours, formule, methode } from "../dsl.js";
import { B } from "./outils.js";
import { lutin } from "./outils_college.js";


const poly = lutin((s) => [["mettre", "n", s.n], ["repeter", s.n, [["avancer", 45], ["gauche", 360 / s.n]]]], { curseurs: { n: { nom: "Valeur de n", min: 3, max: 8 } }, init: { n: 3 }, depart: [155, 160] });
const calc = lutin((s) => [["mettre", "x", s.x], ["mettre", "A", (v) => v.x - 2, "x − 2"], ["mettre", "B", (v) => v.x + 3, "x + 3"], ["dire", (v) => v.A * v.B, "A × B"]], { curseurs: { x: { nom: "Nombre choisi", min: -5, max: 8 } }, init: { x: 4 }, dessin: false });
const esp = lutin((s) => [["repeter", 4, [["repeter", 4, [["avancer", 25], ["gauche", 90]]], ["avancer", s.L]]]], { curseurs: { L: { nom: "Avancer de", min: 20, max: 50, pas: 5 } }, init: { L: 25 }, depart: [60, 120] });

export const intro = {
  pourquoi: "Au brevet, il y a souvent un programme Scratch à lire : que dessine-t-il, que calcule-t-il ? Pas besoin d'ordinateur. Il faut juste savoir le **dérouler** dans sa tête, bloc par bloc.",
  savoir: ["lire un script de brevet ;", "relier un programme et une expression ;", "comprendre un bloc personnalisé ;", "utiliser une formule de tableur."],
  avant: ["Boucles, conditions, variables.", "$360 \\div n$ pour un polygone à $n$ côtés."],
};
export const etapes = [
  ...partie("1. Le programme qui dessine", [
    { titre: "Une variable pour tout changer", ...E("Le nombre de côtés est rangé dans la variable $n$. Un seul programme dessine tous les polygones réguliers.", poly, but("Dessine un **pentagone** (5 côtés), et joue tout.", (s) => s.n === 5 && s.i >= 11, { n: 5, i: 11 }, "À chaque tour : avancer, puis tourner de $360 \\div 5 = 72°$.")) },
    { titre: "Trouver l'erreur", ...E("Sami veut un triangle équilatéral de 50 : répéter **3** fois [avancer de 50 ; tourner de **60°**].", null, choix("Que faut-il corriger ?", ["Tourner de 120°", "Répéter 6 fois", "Avancer de 150"], 0, "$360 \\div 3 = 120$. Avec 60°, il fait la moitié d'un hexagone.")) },
    cours("Un bloc personnalisé", "Quand un morceau revient souvent, on lui donne un **nom** : on crée son propre bloc.\n\n**définir carré** : répéter 4 fois [avancer de 25, tourner de 90°].\n\nEnsuite, on écrit simplement « carré » dans le programme, autant de fois qu'on veut.\n\nAu brevet, lis d'abord la définition du bloc, puis le programme principal."),
    { titre: "Le bloc en action", ...E("Le programme : répéter 4 fois [carré ; avancer]. Chaque carré a un côté de 25. Ici, le bloc « carré » est déplié.", esp, but("Règle « avancer » pour laisser un **espace de 10** entre les carrés, et joue tout.", (s) => s.L === 35 && s.i >= 36, { L: 35, i: 36 }, "Le lutin repart du coin de départ du carré : il doit avancer de 25 (le carré) plus 10 (l'espace), donc 35.")) },
  ]),
  ...partie("2. Le programme qui calcule", [
    { titre: "Suivre les variables", ...E("Le programme range des calculs dans A et B, puis les multiplie.", calc, but("Trouve un nombre **négatif** pour lequel le lutin dit **0**, et joue jusqu'au bout.", (s) => s.x === -3 && s.i >= 4, { x: -3, i: 4 }, "Le programme calcule $(x - 2)(x + 3)$. Un produit nul : $x = 2$ ou $x = -3$.", "Quand est-ce que A ou B vaut 0 ?")) },
    { titre: "Trouver l'expression", ...E("demander un nombre $x$ ; mettre $y$ à $x \\times x$ ; ajouter $-9$ à $y$ ; dire $y$.", null, choix("Quelle expression factorisée donne le même résultat ?", ["$(x + 3)(x - 3)$", "$(x - 3)^2$", "$x(x - 9)$"], 0, "$y = x^2 - 9 = (x + 3)(x - 3)$.")) },
    { titre: "Une condition", ...E("Prix : 8 € la place. **Si** le nombre de places $n > 10$, **alors** mettre prix à $n \\times 6$, **sinon** mettre prix à $n \\times 8$.", null, paires("Quel prix affiche le programme ?", [["$n = 5$", "40"], ["$n = 10$", "80"], ["$n = 11$", "66"]], "10 n'est pas strictement plus grand que 10. Et 11 places coûtent moins cher que 10 !")) },
  ]),
  ...partie("3. Le tableur", [
    cours("Lire une formule", "Chaque case a un nom : colonne, puis ligne. **B2** : colonne B, ligne 2.\n\nUne formule commence par **=**.\n\nSi A2 contient 5, la formule **=3*A2+1** affiche 16. L'étoile **\\*** veut dire « fois ».\n\nQuand on étire la formule vers le bas, A2 devient A3, puis A4 : elle s'adapte toute seule."),
    { titre: "À toi", ...E("La colonne A contient $x$. On veut $f(x) = x^2 - 4x$ dans la colonne B.", null, choix("Quelle formule écrire en B2 ?", ["=A2*A2-4*A2", "=x*x-4*x", "A2*A2-4*A2", "=A2*2-4*A2"], 0, "On remplace $x$ par le nom de la case, et on commence par =.", { 1: "Le tableur ne connaît pas $x$.", 2: "Il manque le signe = au début.", 3: "$x^2$ n'est pas $x \\times 2$." })) },
  ]),
];
export const defi = [E("**Défi.** mettre $n$ à 2 ; mettre $c$ à 0 ; répéter jusqu'à $n > 1\\,000$ : [mettre $n$ à $n \\times 2$ ; ajouter 1 à $c$] ; dire $c$.", null, nombre("Que dit le lutin ?", 9, "2, puis 4 ($c = 1$), 8, 16, 32, 64, 128, 256, 512 ($c = 8$), 1 024 ($c = 9$). On s'arrête.", { i: "Écris les valeurs de $n$ et compte les doublements." }))];
export const fiche = {
  idee: "Lire un programme, c'est le dérouler bloc par bloc en notant les variables.",
  cours: [["Polygone régulier", "répéter $n$ fois : avancer, tourner de $360 \\div n$."], ["Bloc personnalisé", "Un morceau de programme auquel on donne un nom."], ["Tableur", "= au début, * pour multiplier, le nom des cases à la place de $x$."]],
  methodes: [["Lire un script de brevet", ["Lis les définitions de blocs.", "Fais un tableau des variables.", "Déroule une étape à la fois.", "Pour un dessin, fais un croquis à main levée."], ""], ["Trouver l'expression d'un programme", ["Remplace le nombre de départ par $x$.", "Écris chaque étape."], "$x^2 - 9$"]],
  pieges: [["Tourner de l'angle du polygone.", "De $360 \\div n$."], ["Oublier = dans une formule.", "Sinon c'est du texte."], ["Mal lire $>$ à la limite.", "$10 > 10$ est faux."]],
  test: [["Octogone : tourner de combien ?", "45°"], ["A2 = 4 : =2*A2-3 ?", "5"], ["mettre y à x+1, mettre y à y*y ?", "$(x + 1)^2$"]],
};
export const cartes = [
  methode("Lire un script au brevet", ["Je lis d'abord les blocs définis", "Je fais un tableau des variables", "Je déroule bloc par bloc"]),
  formule("Dessiner un polygone régulier à $n$ côtés", "répéter $n$ fois : avancer, tourner de $360 \\div n$ degrés"),
  formule("Tableur : écrire $3x + 1$ si $x$ est en A2", "=3*A2+1"),
  formule("À quoi sert un bloc personnalisé ?", "À donner un nom à un morceau de programme, pour le réutiliser"),
];
export const retenir = ["Déroule bloc par bloc, avec un tableau.", "Le programme cache souvent une expression.", "Tableur : commence par =."];
export const labo = poly;
