import { r, E, choix, nombre, but, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { B } from "./outils.js";


const bal = (eq, p) => ["balance", { eq, ...p }];

export const intro = {
  pourquoi: "« Abonnement à 20 € puis 3 € la séance », ou « sans abonnement, 7 € la séance » : à partir de combien de séances est-ce pareil ? Ici, l'inconnue apparaît **des deux côtés**. Il faut une méthode sûre : la balance.",
  savoir: ["résoudre $ax + b = cx + d$ ;", "vérifier une solution ;", "mettre un problème en équation."],
  avant: ["$x + b = c$ donne $x = c - b$.", "$ax = c$ donne $x = c \\div a$.", "Développer et réduire."],
};
export const etapes = [
  ...partie("1. Garder l'équilibre", [
    { titre: "Des boîtes des deux côtés", ...E("Toutes les boîtes $x$ sont identiques. Tu as le droit de faire la **même chose** des deux côtés.", bal([3, 2, 1, 10]), but("Isole une seule boîte et trouve $x$.", (s) => s.a === 1 && s.b === 0 && s.c === 0, { a: 1, b: 0, c: 0, d: 4 }, "On enlève une boîte de chaque côté : $2x + 2 = 10$. Puis 2 billes : $2x = 8$. On partage en deux : $x = 4$.", "Enlève d'abord la boîte qui est aussi à droite.")) },
    cours("Les deux règles", "Une égalité reste vraie si on **ajoute ou enlève** le même nombre des deux côtés.\n\nElle reste vraie si on **multiplie ou divise** les deux côtés par le même nombre (pas 0).\n\nBut du jeu : tous les $x$ d'un côté, tous les nombres de l'autre."),
    exemple("Avec des lignes", "$5x - 3 = 2x + 9$", [["$5x - 2x - 3 = 9$", "On enlève $2x$ des deux côtés."], ["$3x = 9 + 3$", "On ajoute 3 des deux côtés."], ["$3x = 12$", ""], ["$x = 4$", "On divise par 3."], ["$5 \\times 4 - 3 = 17$ et $2 \\times 4 + 9 = 17$", "On vérifie **dans chaque membre** : égal !"]]),
  ]),
  ...partie("2. S'entraîner", [
    { titre: "Étape par étape", ...E("", null, pas("Résous $7x + 4 = 3x - 8$.", [["Les $x$ à gauche", [["$4x + 4 = -8$", true], ["$10x + 4 = -8$", false, "On **enlève** $3x$ des deux côtés."]], "Enlève $3x$."], ["Les nombres à droite", [["$4x = -12$", true], ["$4x = -4$", false, "$-8 - 4 = -12$."]], "Enlève 4."], ["Diviser par 4", [["$x = -3$", true], ["$x = -8$", false, "On divise, on ne soustrait pas."]], "Termine."]], "$x = -3$", "On vérifie : $7 \\times (-3) + 4 = -17$ et $3 \\times (-3) - 8 = -17$.")) },
    { titre: "Avec une parenthèse", ...E("$2(x + 3) = 14$ : on développe d'abord, ou on divise tout de suite par 2.", null, nombre("Combien vaut $x$ ?", 4, "$x + 3 = 7$, donc $x = 4$.")) },
    { titre: "Une solution en fraction", ...E("$3x + 1 = 6$", null, choix("Quelle est la solution ?", [r`$\dfrac{5}{3}$`, "$1,67$", r`$\dfrac{7}{3}$`, "$2$"], 0, r`$3x = 5$, donc $x = \dfrac{5}{3}$. 1,67 est seulement une valeur approchée.`)) },
    { titre: "Tester", ...E("On remplace $x$ dans **chaque côté séparément**.", null, tri("2 est-il solution ?", ["Oui", "Non"], [["$4x - 1 = 3x + 1$", 0], ["$x + 5 = 3x$", 1], ["$x^2 = 2x$", 0], ["$10 - x = 4x$", 0]], "$4 \\times 2 - 1 = 7$ et $3 \\times 2 + 1 = 7$. Mais $2 + 5 = 7$ et $3 \\times 2 = 6$.")) },
  ]),
  ...partie("3. Des problèmes", [
    cours("Mettre en équation", "1. **Choisir l'inconnue** : « soit $x$ le nombre de... »\n\n2. **Traduire** le texte en une égalité.\n\n3. **Résoudre**.\n\n4. **Vérifier** et répondre par une phrase."),
    { titre: "Les deux tarifs", ...E("Tarif A : 20 € d'abonnement, puis 3 € la séance. Tarif B : 7 € la séance. $x$ est le nombre de séances.", null, pas("Pour combien de séances les prix sont-ils égaux ?", [["L'équation", [["$20 + 3x = 7x$", true], ["$23x = 7x$", false, "L'abonnement n'est payé qu'une fois."], ["$20x + 3 = 7x$", false, "20 € est fixe, 3 € est par séance."]], "Traduis."], ["Résoudre", [["$20 = 4x$, donc $x = 5$", true], ["$20 = 10x$, donc $x = 2$", false, "$7x - 3x = 4x$."]], "Calcule."]], "5 séances : 35 € avec chaque tarif.", "Au-delà, l'abonnement devient plus intéressant.")) },
    { titre: "À toi", ...E("Léa a 3 fois l'âge de Tom. Dans 10 ans, elle aura le double de l'âge de Tom.", null, nombre("Quel est l'âge de Tom aujourd'hui ?", 10, "$3x + 10 = 2(x + 10)$, soit $3x + 10 = 2x + 20$, donc $x = 10$. Léa a 30 ans. Dans 10 ans : 40 et 20.", { u: "ans", i: "Note $x$ l'âge de Tom. Dans 10 ans, il aura $x + 10$." })) },
  ]),
];
export const defi = [E("**Défi.** La somme de trois nombres entiers qui se suivent est 72.", null, nombre("Quel est le plus petit ?", 23, "$x + (x + 1) + (x + 2) = 72$, donc $3x + 3 = 72$, $3x = 69$ et $x = 23$."))];
export const fiche = {
  idee: "On fait la même chose des deux côtés, jusqu'à isoler $x$.",
  cours: [["Règle 1", "Ajouter ou enlever le même nombre des deux côtés."], ["Règle 2", "Multiplier ou diviser les deux côtés par le même nombre non nul."], ["Solution", "Un nombre qui rend l'égalité vraie."]],
  methodes: [["Résoudre $5x - 3 = 2x + 9$", ["Regroupe les $x$ : $3x - 3 = 9$.", "Regroupe les nombres : $3x = 12$.", "Divise : $x = 4$.", "Vérifie dans chaque membre."], ""], ["Résoudre un problème", ["Soit $x$...", "Traduis en équation.", "Résous.", "Vérifie, puis réponds par une phrase."], ""]],
  pieges: [["Changer de côté sans changer le signe.", "On enlève des **deux** côtés."], ["$4x = -12$ donc $x = -16$.", "On divise : $x = -3$."]],
  test: [["$4x + 1 = 13$ ?", "$x = 3$"], ["$6x = 2x + 8$ ?", "$x = 2$"], ["$5 - x = 9$ ?", "$x = -4$"]],
};
export const cartes = [
  methode("Résoudre une équation du type $ax + b = cx + d$", ["Les $x$ d'un côté", "Les nombres de l'autre", "Je divise", "Je vérifie dans chaque membre"]),
  formule("Quelles opérations gardent une égalité vraie ?", "Ajouter, enlever, multiplier ou diviser les deux côtés par le même nombre (non nul pour × et ÷)"),
  methode("Mettre un problème en équation", ["Soit $x$...", "Je traduis le texte en égalité", "Je résous", "Je vérifie et je réponds"]),
  formule("Comment vérifier une solution ?", "Je remplace $x$ dans chaque côté, séparément, et je compare"),
];
export const retenir = ["La même chose des deux côtés.", "Les $x$ d'un côté, les nombres de l'autre.", "On vérifie toujours."];
export const labo = bal([3, 2, 1, 10]);
