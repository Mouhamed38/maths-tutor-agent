import { E, choix, nombre, but, tri, pas, partie, cours, formule, methode } from "../dsl.js";
import { B, suivi } from "./outils.js";
import { lutin } from "./outils_college.js";


const note = lutin((s) => [["mettre", "x", s.x], ["si", "x > 10", (v) => v.x > 10, [["dire", "grand", "grand"]], [["dire", "petit", "petit"]]]], { curseurs: { x: { nom: "Nombre choisi", min: 0, max: 20 } }, init: { x: 4 }, dessin: false });
const jus = lutin((s) => [["mettre", "n", s.d], ["jusqua", "n > 50", (v) => v.n > 50, [["mettre", "n", (v) => v.n * 2, "n × 2"]]], ["dire", (v) => v.n, "n"]], { curseurs: { d: { nom: "Départ", min: 1, max: 12 } }, init: { d: 3 }, dessin: false });

export const intro = {
  pourquoi: "Un jeu vidéo prend sans cesse des décisions : **si** tu touches l'ennemi, tu perds une vie ; **sinon**, tu continues. Avec des conditions et des variables, ton programme devient intelligent.",
  savoir: ["lire et écrire « si... alors... sinon » ;", "suivre une variable dans une boucle ;", "utiliser « répéter jusqu'à »."],
  avant: ["Boucle « répéter ».", "Variable : une boîte qui garde un nombre."],
};
export const etapes = [
  ...partie("1. Prendre une décision", [
    { titre: "Deux chemins", ...E("Le programme teste une condition. Si elle est **vraie**, il suit le premier chemin. Sinon, le deuxième. Joue-le bloc par bloc.", note, but("Fais dire « **grand** » au lutin, et joue jusqu'au bout.", (s) => s.x > 10 && s.i >= 3, { x: 14, i: 3 }, "Dès que $x$ dépasse 10. Un seul des deux chemins est suivi, jamais les deux.")) },
    { titre: "Le cas limite", ...E("La condition est « $x > 10$ » (x strictement plus grand que 10).", null, choix("Que dit le lutin si $x = 10$ ?", ["petit", "grand", "rien"], 0, "10 n'est pas plus grand que 10. La condition est fausse : chemin « sinon ». Teste toujours la valeur limite !")) },
    { titre: "Combiner", ...E("Un parc est gratuit si on a **moins de 6 ans OU plus de 65 ans**.", null, tri("Qui entre gratuitement ?", ["Gratuit", "Payant"], [["4 ans", 0], ["6 ans", 1], ["70 ans", 0], ["30 ans", 1]], "Avec **OU**, une seule condition vraie suffit. Avec **ET**, il faudrait les deux, et personne n'aurait moins de 6 ans et plus de 65 ans !")) },
  ]),
  ...partie("2. Une variable qui change", [
    { titre: "Le compteur", ...E("mettre score à 0 ; répéter 6 fois : [ajouter 5 à score] ; ajouter -3 à score.", null, nombre("Combien vaut score à la fin ?", 27, "$6 \\times 5 = 30$, puis $30 - 3 = 27$.")) },
    cours("Un programme de calcul", "Un programme peut calculer comme toi :\n\n1. demander un nombre, le ranger dans $x$ ;\n\n2. mettre $y$ à $x + 4$ ;\n\n3. mettre $y$ à $y \\times 3$ ;\n\n4. dire $y$.\n\nAvec $x = 2$ : $y = 6$, puis $y = 18$. Avec n'importe quel $x$ : $3(x + 4)$."),
    { titre: "À toi", ...E("mettre $y$ à $x \\times 2$ ; ajouter 5 à $y$ ; dire $y$.", null, choix("Quelle expression le programme calcule-t-il ?", ["$2x + 5$", "$2(x + 5)$", "$7x$"], 0, "On double d'abord, on ajoute 5 ensuite.", { 1: "Il faudrait ajouter 5 **avant** de doubler." })) },
  ]),
  ...partie("3. Répéter jusqu'à", [
    { titre: "On ne sait pas combien de fois", ...E("Le nombre double **jusqu'à** dépasser 50. Joue le programme et regarde $n$.", jus, but("Trouve un départ qui fait dire **64**, et joue jusqu'au bout.", (s) => [1, 2, 4, 8].includes(s.d) && s.i >= 5, { d: 8, i: 5 }, "8, 16, 32, puis 64. Cela marche aussi avec 1, 2 et 4.", "Essaie les puissances de 2.")) },
    { titre: "Quand s'arrête-t-il ?", ...E("mettre $n$ à 100 ; répéter jusqu'à $n < 20$ : [ajouter -30 à $n$] ; dire $n$.", null, nombre("Que dit le lutin ?", 10, "100, 70, 40, 10. 10 est plus petit que 20 : on s'arrête.", { i: "Écris les valeurs une par une." })) },
    { titre: "Le programme infini", ...E("mettre $n$ à 1 ; répéter jusqu'à $n = 10$ : [ajouter 2 à $n$].", null, choix("Que se passe-t-il ?", ["Il ne s'arrête jamais", "Il s'arrête à 10", "Il s'arrête à 11"], 0, "1, 3, 5, 7, 9, 11... on saute 10. Une condition comme $n > 9$ aurait été plus sûre.")) },
  ]),
];
export const defi = [E("**Défi.** mettre $n$ à 7 ; répéter jusqu'à $n = 1$ : [**si** $n$ est pair, mettre $n$ à $n \\div 2$, **sinon** mettre $n$ à $3n + 1$].", null, nombre("Quelle est la plus grande valeur prise par $n$ ?", 52, "7, 22, 11, 34, 17, **52**, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1. Personne n'a encore prouvé qu'on arrive toujours à 1 !", { i: "7, puis 22, puis 11... continue." }))];
export const fiche = {
  idee: "Une condition choisit un chemin. Une boucle peut s'arrêter quand une condition devient vraie.",
  cours: [["Si... alors... sinon", "Un seul des deux chemins est suivi."], ["ET, OU", "ET : les deux vraies. OU : au moins une vraie."], ["Répéter jusqu'à", "On teste, et on recommence tant que la condition est fausse."]],
  methodes: [["Suivre un programme", ["Une colonne par variable.", "Une ligne par étape.", "À chaque condition, écris vrai ou faux."], "100, 70, 40, 10 : arrêt"]],
  pieges: [["Oublier la valeur limite.", "10 > 10 est faux."], ["Une condition qui n'arrive jamais.", "Le programme tourne sans fin."]],
  test: [["Si x < 5 dire A sinon dire B, avec x = 5 ?", "B"], ["mettre y à x + 1, mettre y à 2y ?", "$2(x + 1)$"], ["7 pair OU plus grand que 5 ?", "Vrai"]],
};
export const cartes = [
  formule("« si A alors B sinon C »", "Si A est vraie, on fait B\nSi A est fausse, on fait C"),
  formule("Différence entre ET et OU", "ET : les deux conditions doivent être vraies\nOU : une seule suffit"),
  formule("« répéter jusqu'à n > 50 »", "On recommence tant que n ne dépasse pas 50"),
  methode("Suivre un programme à la main", ["Je fais une colonne par variable", "J'écris la nouvelle valeur à chaque bloc", "Je teste les conditions avec les valeurs du moment"]),
];
export const retenir = ["Si vrai : premier chemin. Sinon : deuxième.", "Teste la valeur limite.", "Vérifie que la boucle s'arrête."];
export const labo = jus;
