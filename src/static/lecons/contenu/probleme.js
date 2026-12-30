import { r, E, choix, nombre, but, paires, ordre, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { plus } from "./outils.js";
const planche = ["barres", { max: 200, pas: 5, echelle: 400, grad: 40, nomX: "Petit morceau $x$", u: "cm", init: { x: 20 }, lignes: [{ nom: "morceaux", morceaux: [["", (x) => x], ["", (x) => x + 40]] }, { nom: "planche", morceaux: [["", 200]] }], lecture: (s) => `$x + (x + 40) = ${fr(2 * s.x + 40)}$` }];

export const intro = {
  pourquoi: "Un problème, c'est un petit texte. Le plus dur n'est pas de calculer, c'est de **traduire** le texte en maths. On va apprendre une méthode en quatre étapes, toujours la même.",
  savoir: ["choisir une inconnue ;", "traduire une phrase en équation ;", "conclure par une phrase qui a du sens."],
  avant: ["Résoudre une équation comme $2x + 40 = 200$.", "Résoudre une inéquation simple."],
};
export const etapes = [
  ...partie("1. Une image d'abord", [
    { titre: "La planche", ...E("Une planche de 200 cm est coupée en deux. Le grand morceau mesure **40 cm de plus** que le petit. Fais varier le petit morceau.", planche, but("Fais tomber les deux morceaux pile sur la planche.", (s) => s.x === 80, { x: 80 }, "Petit : 80 cm. Grand : 120 cm. Tu as trouvé avec les yeux. Maintenant, on va trouver par le calcul, car il n'y aura pas toujours une figure.")) },
    cours("Les quatre étapes", "1. **Choisir l'inconnue.** « Soit $x$ la longueur du petit morceau, en cm. »\n\n2. **Écrire l'équation.** On traduit la phrase du texte qui contient l'égalité.\n\n3. **Résoudre.**\n\n4. **Répondre** par une phrase, après avoir vérifié que c'est logique."),
  ]),
  ...partie("2. Du français aux maths", [
    { titre: "Mot à mot", ...E("$x$ est un nombre. Chaque bout de phrase a sa traduction.", null, paires("Traduis.", [["Le double de $x$", "$2x$"], ["$x$ augmenté de 5", "$x + 5$"], ["La moitié de $x$", r`$\dfrac{x}{2}$`], ["5 de moins que $x$", "$x - 5$"], ["Le nombre entier juste après $x$", "$x + 1$"]], "« Fois » pour double et triple, « plus » pour augmenté et de plus que.")) },
    { titre: "L'ordre des mots", ...E("« Le double de la somme de $x$ et de 3 » : d'abord la somme, et ensuite on double le tout.", null, choix("Comment l'écrire ?", ["$2(x + 3)$", "$2x + 3$", "$x + 6$"], 0, "Il faut des parenthèses pour doubler toute la somme.", { 1: "Ici, seul $x$ est doublé.", 2: "Ici, seul 3 est doublé." })) },
    { titre: "Une seule inconnue", ...E("On exprime **tout** avec $x$. Dans la planche, si le petit morceau mesure $x$…", null, choix("combien mesure le grand ?", ["$x + 40$", "$40x$", "$y$"], 0, "40 cm de plus, donc $x + 40$.", { 1: "« De plus » est une addition.", 2: "Pas besoin d'une deuxième lettre : on connaît le lien entre les deux." })) },
  ]),
  ...partie("3. Un problème complet", [
    { titre: "L'équation", ...E("Reprenons la planche, avec $x$ la longueur du petit morceau en cm.", null, ordre("Écris l'équation du problème.", ["$x$", "+", "$(x + 40)$", "=", "$200$"], ["$40x$", "$2$"], "Petit + grand = planche. Tout est dans la même unité.", { autres: [["$(x + 40)$", "+", "$x$", "=", "$200$"], ["$200$", "=", "$x$", "+", "$(x + 40)$"], ["$200$", "=", "$(x + 40)$", "+", "$x$"]], i: "Petit morceau + grand morceau = longueur totale." })) },
    { titre: "La résolution", ...E("", null, pas("Résous.", [["$x + (x + 40) = 200$", [["$2x + 40 = 200$", true], ["$x^2 + 40 = 200$", false, "$x + x = 2x$."]], "Réduis."], ["$2x + 40 = 200$", [["$2x = 160$", true], ["$2x = 240$", false, "On **enlève** 40 des deux côtés."]], "Isole $2x$."]], "$x = 80$", "Phrase de réponse : le petit morceau mesure 80 cm et le grand 120 cm. Vérification : $80 + 120 = 200$.")) },
    { titre: "Un problème d'âges", ...E("Lina a 14 ans, son père 41 ans. Fais passer les années : ils vieillissent tous les deux.", ["barres", { max: 30, echelle: 80, nomX: "Années $x$", init: { x: 0 }, lignes: [{ nom: "2 × Lina", morceaux: [["", (x) => 14 + x], ["", (x) => 14 + x]] }, { nom: "Père", morceaux: [["", (x) => 41 + x]] }] }], but("Dans combien d'années le père aura-t-il le double de l'âge de Lina ?", (s) => s.x === 13, { x: 13 }, "Dans 13 ans : 54 ans et 27 ans.")) },
    exemple("Le même, par le calcul", "Soit $x$ le nombre d'années à attendre.", [["Lina aura $14 + x$ ans, son père $41 + x$ ans", "On exprime tout avec $x$."], ["$41 + x = 2(14 + x)$", "« Le père aura le double de Lina. »"], ["$41 + x = 28 + 2x$", "On développe."], ["$13 = x$", "On enlève $x$, puis 28."], ["Dans 13 ans, le père aura le double de l'âge de Lina", "On répond avec les mots de la question."]]),
  ]),
  ...partie("4. Au maximum, au minimum", [
    { titre: "Le budget", ...E("Une salle de sport : 20 € d'inscription, puis 6 € la séance. Tu as 80 €.", ["barres", { max: 14, echelle: 110, grad: 10, nomX: "Séances $x$", lignes: [{ nom: "coût", morceaux: [["", 20], ["", (x) => 6 * x]] }, { nom: "budget", morceaux: [["", 80]] }] }], nombre("Combien de séances peux-tu faire au maximum ?", 10, r`$20 + 6x \leqslant 80$, donc $6x \leqslant 60$ et $x \leqslant 10$. « Au maximum » ou « au moins » annoncent une **inéquation**.`, { u: "séances", i: "Enlève l'inscription, puis regarde combien de fois 6 € il reste." })) },
    { titre: "Est-ce logique ?", ...E("", null, choix("On cherche un nombre d'élèves, et on trouve $x = 12,5$. Que faire ?", ["Relire l'énoncé et l'équation", "Répondre 12,5 élèves", "Arrondir à 13 sans rien dire"], 0, "Un nombre d'élèves est entier : il y a sans doute une erreur quelque part.")) },
  ]),
];
export const defi = [
  E("**Défi.** Un rectangle a un périmètre de 20 cm. Sa longueur est $x$, donc sa largeur est $10 - x$.", ["repere", { x: [0, 10], y: [0, 30], gradY: 5, h: 230, points: [{ nom: "x", x: 7, sur: (x) => x * (10 - x), axe: "x", pas: .5 }], courbes: [{ f: (x) => x * (10 - x) }], lecture: (s) => `côtés ${fr(s.x.x)} et ${fr(10 - s.x.x)}, aire $${fr(s.x.x * (10 - s.x.x))}$` }], but("Trouve la longueur qui donne l'aire la **plus grande**.", (s) => s.x.x === 5, { x: { x: 5, y: 25 } }, "L'aire $x(10 - x)$ est la plus grande pour $x = 5$ : c'est un carré.")),
  E("**Défi.** Trois entiers consécutifs se suivent, comme 7, 8 et 9.", null, nombre("La somme de trois entiers consécutifs vaut 72. Quel est le plus petit ?", 23, "$x + (x+1) + (x+2) = 72$, donc $3x + 3 = 72$ et $x = 23$.", { i: "Appelle $x$ le plus petit." })),
];
export const fiche = {
  idee: "Traduire un texte en équation, la résoudre, puis revenir au texte.",
  cours: [["Les quatre étapes", "1. Choisir l'inconnue et son unité.\n\n2. Écrire l'équation.\n\n3. Résoudre.\n\n4. Vérifier et répondre par une phrase."], ["Traductions utiles", r`double : $2x$. Moitié : $\dfrac{x}{2}$. De plus que : $+$. De moins que : $-$. Au maximum : $\leqslant$. Au moins : $\geqslant$.`]],
  methodes: [["Mettre un problème en équation", ["Repère ce qu'on cherche : c'est $x$.", "Exprime toutes les autres quantités avec $x$.", "Cherche la phrase qui donne une égalité.", "Résous, vérifie, réponds."], "Planche de 200 cm, un morceau de 40 cm de plus : $x + (x + 40) = 200$, donc $x = 80$."]],
  pieges: [["Mélanger les mètres et les centimètres.", "Une seule unité partout."], ["« 5 de moins que $x$ » : $5 - x$.", "C'est $x - 5$."], ["S'arrêter à $x = 80$.", "Il faut une phrase, avec l'unité."]],
  test: [["Traduis : le triple de $x$, diminué de 4.", "$3x - 4$"], ["Un livre et un stylo coûtent 11 €. Le livre coûte 10 € de plus que le stylo. Prix du stylo ?", "$x + (x + 10) = 11$, donc $x = 0,50$ €."], ["Quel symbole pour « au moins 18 ans » ?", r`$x \geqslant 18$`]],
};
export const cartes = [
  methode("Résoudre un problème avec une équation", ["Je choisis l'inconnue $x$", "J'exprime tout avec $x$ et j'écris l'équation", "Je résous", "Je vérifie et je réponds par une phrase"]),
  formule("Traduis : le double de la somme de $x$ et de 3", "$2(x + 3)$"),
  formule("« Au maximum » et « au moins » : quels symboles ?", r`$\leqslant$ et $\geqslant$`),
  formule("Traduis : 5 de moins que $x$", "$x - 5$"),
];
export const retenir = ["Choisir l'inconnue, écrire l'équation, résoudre, répondre par une phrase.", "Vérifier que la réponse est logique."];
export const labo = planche;
