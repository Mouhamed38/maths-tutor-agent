import { E, choix, nombre, but, tri, paires, ordre, pas, partie, cours, formule, methode } from "../dsl.js";
import { O, DOUX, suivi } from "./outils.js";


const boites = ["boucle", { code: ["a = 5", "b = a + 2", "a = 10", "print(b)"], trace: [[0, { a: 5 }], [1, { a: 5, b: 7 }], [2, { a: 10, b: 7 }], [3, { a: 10, b: 7 }, "7"]] }];
const tarif = ["libre", { w: 360, h: 165, init: { a: 30 }, curseurs: { a: { nom: "age", min: 5, max: 80, pas: 5 } }, dessine: (sc, s, x) => {
  const br = s.a < 18 ? 1 : s.a >= 65 ? 3 : 5; ["if age < 18:", "    prix = 5", "elif age >= 65:", "    prix = 7", "else:", "    prix = 10"].forEach((t, i) => { const on = i === br || i === br - 1; if (on) sc.rect(20, 6 + 26 * i, 320, 24, "rgba(255,181,71,.18)", { rx: 5 }); sc.txt(34, 23 + 26 * i, t.replace(/ {4}/, "\u00a0\u00a0\u00a0\u00a0"), on ? O : DOUX, { "text-anchor": "start", "font-family": "monospace", "font-size": 15 }); });
  x.lire(`Avec \`age = ${s.a}\`, on obtient \`prix = ${[0, 5, 0, 7, 0, 10][br]}\``);
} }];
const pour = ["boucle", { code: ["s = 0", "for i in range(4):", "    s = s + 5", "print(s)"], trace: suivi((l) => { const v = { s: 0 }; l(0, v); for (let i = 0; i < 4; i++) { v.i = i; l(1, v); v.s += 5; l(2, v); } l(3, v, v.s); }) }];
const tant = ["boucle", { code: ["argent = 100", "n = 0", "while argent >= 30:", "    argent = argent - 30", "    n = n + 1", "print(n)"], trace: suivi((l) => { const v = { argent: 100 }; l(0, v); v.n = 0; l(1, v); while (v.argent >= 30) { l(2, v); v.argent -= 30; l(3, v); v.n++; l(4, v); } l(2, v); l(5, v, v.n); }) }];
const fonc = ["boucle", { code: ["def f(x):", "    y = x ** 2", "    return y + 1", "", "print(f(3))"], trace: [[4, {}], [0, { x: 3 }], [1, { x: 3, y: 9 }], [2, { x: 3, y: 9 }], [4, {}, "10"]] }];

export const intro = {
  pourquoi: "Un ordinateur obéit sans réfléchir : il fait exactement ce qu'on lui écrit, ligne après ligne. Programmer, c'est lui parler dans une langue simple. Python est l'une de ces langues, et il suffit de cinq idées pour démarrer.",
  savoir: ["ranger une valeur dans une variable ;", "faire choisir l'ordinateur avec `if` ;", "répéter avec `for` et `while` ;", "écrire une petite fonction."],
  avant: ["Rien ! On part de zéro."],
};
export const etapes = [
  ...partie("1. Des boîtes avec un nom", [
    { titre: "Ligne après ligne", ...E("Une **variable** est une boîte qui porte un nom. `a = 5` veut dire « range 5 dans la boîte a ». `print` affiche. Avance ligne par ligne et regarde les boîtes.", boites, nombre("Quel nombre s'affiche ?", 7, "Au moment de la ligne 2, `a` contenait 5, donc `b` a reçu 7. Changer `a` ensuite ne change pas `b`.")) },
    cours("Le signe = ne veut pas dire « égal »", "En Python, `=` veut dire « **range** ce qui est à droite dans la boîte de gauche ».\n\nC'est pourquoi on peut écrire `n = n + 1` : on prend ce que contient `n`, on ajoute 1, et on range le résultat dans `n`.\n\nPour **demander** si deux choses sont égales, on écrit `==`, avec deux signes."),
    { titre: "Les opérations", ...E("Quelques symboles sont différents des tiens.", null, paires("Associe.", [["`3 * 4`", "12 : multiplier"], ["`3 ** 2`", "9 : puissance"], ["`7 / 2`", "3.5 : diviser, avec un point"], ["`7 // 2`", "3 : quotient entier"], ["`7 % 2`", "1 : reste de la division"]], "7 partagé en 2, cela fait 3 chacun et il reste 1.")) },
    { titre: "Des types", ...E("Une boîte peut contenir plusieurs sortes de choses. On parle de **types**.", null, tri("Range ces valeurs.", ["Entier (`int`)", "Décimal (`float`)", "Texte (`str`)", "Vrai ou faux (`bool`)"], [["`12`", 0], ["`3.5`", 1], ["`\"12\"`", 2], ["`True`", 3], ["`\"Lina\"`", 2]], "Entre guillemets, c'est du texte, même si ce sont des chiffres. `True` veut dire vrai, `False` faux.")) },
  ]),
  ...partie("2. Choisir", [
    { titre: "Si, sinon", ...E("Le prix d'un ticket selon l'âge. `if` : si. `elif` : sinon, si. `else` : sinon. Change l'âge.", tarif, but("Fais payer **7 €**.", (s) => s.a >= 65, { a: 65 }, "`>=` veut dire « supérieur ou égal ». Une seule des trois branches est exécutée.")) },
    cours("Le décalage est important", "Les lignes **décalées** (4 espaces) appartiennent au `if`. Elles ne sont lues que si la condition est vraie.\n\nOn n'oublie pas les deux-points `:` au bout de la ligne.\n\nOn peut combiner deux conditions avec `and` (et), `or` (ou), `not` (non)."),
  ]),
  ...partie("3. Répéter", [
    { titre: "Un nombre de fois connu", ...E("`for i in range(4):` répète 4 fois les lignes décalées. `i` vaut 0, puis 1, puis 2, puis 3.", pour, nombre("Quel nombre s'affiche ?", 20, "On part de 0 et on ajoute 5, quatre fois.")) },
    { titre: "Jusqu'où va range ?", ...E("`range(4)` commence à 0 et s'arrête **avant** 4. `range(2, 6)` commence à 2 et s'arrête avant 6.", null, choix("Quelles valeurs prend `i` avec `range(1, 5)` ?", ["1, 2, 3, 4", "1, 2, 3, 4, 5", "0, 1, 2, 3, 4"], 0, "La borne de fin n'est jamais atteinte.")) },
    { titre: "Tant que", ...E("Tu as 100 € et une place coûte 30 €. Combien peux-tu en acheter ? On ne sait pas d'avance combien de fois répéter : on utilise `while`, « **tant que** ».", tant, nombre("Quel nombre s'affiche ?", 3, "100, 70, 40, 10. Avec 10 €, la condition est fausse : on sort de la boucle. `n` a compté 3 tours.")) },
    { titre: "Lequel choisir ?", ...E("", null, tri("`for` ou `while` ?", ["`for`", "`while`"], [["Afficher 10 fois bonjour", 0], ["Doubler jusqu'à dépasser 1 000", 1], ["Additionner les entiers de 1 à 50", 0], ["Lancer un dé jusqu'à obtenir 6", 1]], "On connaît le nombre de tours : `for`. On attend que quelque chose arrive : `while`.")) },
  ]),
  ...partie("4. Une fonction", [
    { titre: "Une machine à réutiliser", ...E("`def` fabrique une machine : on lui donne un nombre, elle en **renvoie** un autre avec `return`. Comme $f(x) = x^2 + 1$.", fonc, nombre("Et `f(5)`, que renverrait-il ?", 26, "$5^2 + 1 = 26$.")) },
    { titre: "Écrire la tienne", ...E("On veut l'aire d'un rectangle.", null, ordre("Remets les morceaux dans l'ordre.", ["`def aire(a, b):`", "`p = a * b`", "`return p`"], ["`print = aire`"], "D'abord le nom et les entrées, puis le calcul, puis ce qu'on renvoie.")) },
  ]),
];
export const defi = [E("**Défi.** Suis ce programme à la main : `s = 0`, puis `for i in range(1, 5):` avec, décalé, `s = s + i`.", null, nombre("Que contient `s` à la fin ?", 10, "$1 + 2 + 3 + 4 = 10$. Le 5 n'est pas compté."))];
export const fiche = {
  idee: "Un programme est une suite d'ordres exécutés un par un. Avec des variables, des `if`, des boucles et des fonctions, on peut presque tout faire.",
  cours: [["Variable", "`a = 5` range 5 dans `a`. `a == 5` demande si `a` vaut 5."], ["Opérations", "`*` multiplier, `/` diviser, `**` puissance, `//` quotient entier, `%` reste."], ["Condition", "`if` condition `:` puis des lignes décalées. `elif` : sinon si. `else:` sinon."], ["Boucle for", "`for i in range(n):` répète $n$ fois, avec `i` de 0 à $n - 1$."], ["Boucle while", "`while` condition `:` répète tant que la condition est vraie."], ["Fonction", "`def f(x):` puis `return` et le résultat."]],
  methodes: [["Suivre un programme à la main", ["Fais un tableau avec une colonne par variable.", "Lis une ligne à la fois et mets la bonne case à jour.", "À la fin d'une boucle, remonte tester la condition."], ""]],
  pieges: [["Confondre `=` et `==`.", "`=` range, `==` compare."], ["Oublier le décalage ou les deux-points.", "Python affiche une erreur, ou fait autre chose que prévu."], ["Croire que `range(5)` va jusqu'à 5.", "Il va de 0 à 4."], ["Écrire 3,5.", "En Python, on écrit `3.5` avec un point."]],
  test: [["Que vaut `17 % 5` ?", "2, le reste"], ["Combien de tours avec `range(3, 8)` ?", "5 : 3, 4, 5, 6, 7"], ["`x = 4` puis `x = x * 2` : que vaut `x` ?", "8"]],
};
export const cartes = [
  formule("En Python, différence entre `=` et `==`", "`=` range une valeur dans une variable\n`==` demande si c'est égal"),
  formule("Que font `**`, `//` et `%` ?", "`**` : puissance\n`//` : quotient entier\n`%` : reste de la division"),
  formule("Quelles valeurs prend `i` avec `for i in range(4):` ?", "0, 1, 2, 3"),
  formule("Quand utiliser `for`, quand utiliser `while` ?", "`for` : je connais le nombre de tours\n`while` : je répète tant qu'une condition est vraie"),
  methode("Écrire une fonction en Python", ["`def f(x):` avec les deux-points", "Les calculs, décalés de 4 espaces", "`return` et le résultat"]),
];
export const retenir = ["`=` range, `==` compare.", "`range(n)` va de 0 à $n - 1$.", "`for` : nombre de tours connu. `while` : tant que.", "`return` renvoie le résultat d'une fonction."];
export const labo = tarif;
