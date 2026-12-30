import { r, E, choix, nombre, tri, paires, ordre, partie, exemple, formule, methode } from "../dsl.js";
const T1 = [[0, {}]]; { const L = []; T1[0][1] = { L: "[]" }; for (let n = 0; n < 4; n++) { T1.push([1, { L: `[${L.join(", ")}]`, n }]); L.push(2 * n + 1); T1.push([2, { L: `[${L.join(", ")}]`, n }]); } T1.push([3, { L: `[${L.join(", ")}]`, n: 3 }, `[${L.join(", ")}]`]); }
const T2 = [[0, { S: 0 }]]; { let S = 0; for (let k = 1; k <= 5; k++) { T2.push([1, { S, k }]); S += k * k; T2.push([2, { S, k }]); } T2.push([3, { S, k: 5 }, String(S)]); }
const T3 = [[0, { C: 1000 }], [1, { C: 1000, n: 0 }]]; for (let C = 1000, n = 0; ;) { T3.push([2, { C, n }]); if (C >= 1500) { T3.push([5, { C, n }, String(n)]); break; } C *= 1.2; C = Math.round(C * 10) / 10; T3.push([3, { C, n }]); n++; T3.push([4, { C, n }]); }
const listes = ["boucle", { code: ["L = []", "for n in range(4):", "    L.append(2 * n + 1)", "print(L)"], trace: T1 }];

const T0 = [[0, {}]]; for (let i = 0; i < 4; i++) T0.push([0, { i }], [1, { i }, String(i)]);
export const intro = {
  pourquoi: "Calculer 1 000 termes d'une suite, simuler 10 000 lancers de dé : à la main, c'est impossible. En quelques lignes de **Python**, l'ordinateur le fait en une seconde. Ici, on apprend à lire et à compléter ces lignes.",
  savoir: ["lire une boucle, ligne par ligne ;", "ranger des valeurs dans une liste ;", "choisir entre for et while."],
  avant: ["Une variable est une boîte qui a un nom et contient une valeur.", "S = 5 veut dire : mets 5 dans la boîte S."],
};
export const etapes = [
  ...partie("1. Répéter", [
    { titre: "Ta première boucle", ...E("Ce programme répète une instruction. La ligne en retrait est **dans** la boucle. Exécute-le pas à pas.", ["boucle", { code: ["for i in range(4):", "    print(i)"], trace: T0 }], choix("Qu'affiche-t-il ?", ["0, 1, 2, 3", "1, 2, 3, 4", "0, 1, 2, 3, 4"], 0, "`range(4)` donne quatre nombres, en commençant à 0. Il s'arrête donc à 3.", { 1: "On commence à 0.", 2: "Quatre nombres seulement." })) },
    { titre: "Choisir où commencer", ...E("`range(1, 6)` commence à 1 et s'arrête **juste avant** 6 : 1, 2, 3, 4, 5.", null, choix("Comment obtenir 1, 2, 3, …, 10 ?", ["`range(1, 11)`", "`range(1, 10)`", "`range(10)`"], 0, "Le dernier nombre n'est jamais compris : il faut écrire 11.", { 1: "On s'arrêterait à 9.", 2: "On commencerait à 0 et on finirait à 9." })) },
    { titre: "Additionner", ...E("La boîte **S** commence à 0. À chaque tour, on y ajoute quelque chose : `S = S + k * k` veut dire « prends S, ajoute k × k, et remets le tout dans S ». Suis la valeur de S.", ["boucle", { code: ["S = 0", "for k in range(1, 6):", "    S = S + k * k", "print(S)"], trace: T2 }], nombre("Quel nombre s'affiche à la fin ?", 55, "$1 + 4 + 9 + 16 + 25 = 55$ : la somme des carrés de 1 à 5.")) },
    { titre: "À toi d'écrire", ...E("On veut calculer $u_0 + u_1 + \\dots + u_9$ pour la suite $u_n = 3n$.", null, ordre("Remets le programme dans l'ordre.", ["S = 0", "for n in range(10):", "S = S + 3 * n", "print(S)"], ["S = 3 * n"], "On met S à zéro **avant**, on ajoute **dedans**, on affiche **après**. Avec « S = 3 * n », on effacerait la somme à chaque tour.")) },
  ]),
  ...partie("2. Ranger dans une liste", [
    { titre: "Une liste qui grandit", ...E("Une **liste** contient plusieurs valeurs, dans l'ordre, entre crochets. `L = []` crée une liste vide, et `L.append(5)` ajoute 5 à la fin. Exécute ce programme.", listes, choix("Que contient L à la fin ?", ["[1, 3, 5, 7]", "[1, 3, 5, 7, 9]", "[0, 1, 2, 3]", "[7]"], 0, "n vaut 0, 1, 2 puis 3, et on ajoute 2n + 1 : 1, 3, 5, 7.", { 1: "range(4) s'arrête à 3.", 3: "append **ajoute** : les valeurs précédentes restent." })) },
    { titre: "Le numéro des cases", ...E("Les cases sont numérotées à partir de **0**. Avec `L = [5, 8, 13, 21]`, la première case est L[0]. L[-1] désigne la dernière, et len(L) donne le nombre de cases.", null, paires("Associe chaque instruction à son résultat.", [["`L[0]`", "5"], ["`L[2]`", "13"], ["`len(L)`", "4"], ["`L[-1]`", "21"]], "L[2] est la **troisième** case : 0, 1, 2.")) },
    { titre: "La même chose en une ligne", ...E("`[2 * n + 1 for n in range(4)]` se lit : « la liste des 2n + 1, pour n allant de 0 à 3 ». C'est la même liste que tout à l'heure. On dit qu'elle est écrite **en compréhension**.", null, choix("Que donne `[n * n for n in range(5)]` ?", ["[0, 1, 4, 9, 16]", "[1, 4, 9, 16, 25]", "[0, 2, 4, 6, 8]"], 0, "n va de 0 à 4, et on multiplie chaque valeur par elle-même.", { 1: "range(5) commence à 0.", 2: "Là, tu as doublé." })) },
    { titre: "Garder seulement certaines valeurs", ...E("On peut ajouter une condition avec **if**. Et `x % 3` est le reste de la division de x par 3. `x % 3 == 0` veut donc dire : x est un multiple de 3.", null, choix("Que donne `[x for x in range(10) if x % 3 == 0]` ?", ["[0, 3, 6, 9]", "[3, 6, 9]", "[0, 1, 2, 3]"], 0, "On parcourt 0, 1, …, 9 et on garde les multiples de 3. 0 en fait partie.", { 1: "$0 = 3 \\times 0$ est aussi un multiple de 3." })) },
  ]),
  ...partie("3. Répéter jusqu'à", [
    { titre: "La boucle while", ...E("Un capital de 1 000 € augmente de 20 % par an. On ne sait pas d'avance combien d'années il faut pour atteindre 1 500 €. `while C < 1500` veut dire « tant que C est plus petit que 1 500, recommence ».", ["boucle", { code: ["C = 1000", "n = 0", "while C < 1500:", "    C = C * 1.2", "    n = n + 1", "print(n)"], trace: T3 }], nombre("Combien d'années faut-il ?", 3, "1 200, puis 1 440, puis 1 728 : le seuil est franchi au bout de 3 ans. **n** compte les tours.", { u: "ans" })) },
    { titre: "for ou while ?", ...E("Demande-toi : est-ce que je connais d'avance le nombre de tours ?", null, tri("Quelle boucle choisir ?", ["for", "while"], [["Calculer les 20 premiers termes", 0], ["Trouver le premier terme supérieur à 100", 1], ["Additionner les nombres de 1 à 50", 0], ["Lancer un dé jusqu'à obtenir 6", 1]], "Nombre de tours connu : for. On attend que quelque chose arrive : while.")) },
  ]),
  ...partie("4. Simuler le hasard", [
    exemple("Lancer 1 000 dés", "`randint(1, 6)` donne un nombre au hasard entre 1 et 6, comme un dé.", [["`L = [randint(1, 6) for i in range(1000)]`", "On fait une liste de 1 000 lancers."], ["`L.count(6)`", "count compte combien de fois 6 apparaît dans la liste."], ["`L.count(6) / 1000`", "On divise par le nombre de lancers : c'est la **fréquence** des 6."], [r`Résultat proche de $\dfrac{1}{6} \approx 0,167$`, "Proche seulement : le résultat change à chaque exécution."]]),
    E("On écrit maintenant `L = [randint(1, 2) for i in range(500)]`, où 1 veut dire pile.", null, choix("Que calcule `L.count(1) / 500` ?", ["La fréquence des piles", "Le nombre de piles", "La probabilité exacte de pile"], 0, "Le nombre de piles divisé par le nombre de lancers : une fréquence, proche de $0,5$.")),
  ]),
];
export const defi = [E("**Défi.** Voici `L = [4, 1, 6]`, puis on exécute `L.append(L[0] + L[2])`.", null, nombre("Que vaut maintenant `sum(L)`, la somme de la liste ?", 21, "L[0] + L[2] = 4 + 6 = 10, donc L = [4, 1, 6, 10] et la somme vaut 21.", { i: "Quel nombre a été ajouté à la fin de la liste ?" }))];
export const fiche = {
  idee: "Une boucle répète, une liste range. Avec les deux, on calcule des sommes, des termes de suites et des simulations.",
  cours: [["range", "range(4) : 0, 1, 2, 3.\n\nrange(1, 6) : 1, 2, 3, 4, 5. Le dernier nombre n'est jamais compris."], ["Listes", "L = [] : liste vide. L.append(x) : ajoute x à la fin.\n\nL[0] : première case. L[-1] : dernière. len(L) : nombre de cases."], ["En une ligne", "[2 * n + 1 for n in range(4)] donne [1, 3, 5, 7].\n\n[x for x in range(10) if x % 3 == 0] donne [0, 3, 6, 9]."], ["for ou while", "Nombre de tours connu : for. Seuil à atteindre : while."]],
  methodes: [["Calculer une somme", ["Mets S à 0 avant la boucle.", "Dans la boucle : S = S + ce qu'on ajoute.", "Affiche S après la boucle."], "S = 0, puis for k in range(1, 6), S = S + k * k : on obtient 55."],
    ["Trouver un seuil", ["Mets la valeur de départ et un compteur n = 0.", "while valeur < seuil : calcule la valeur suivante, puis n = n + 1.", "Affiche n."], "1 000 € à +20 % par an : 1 500 € dépassés au bout de 3 ans."]],
  pieges: [["range(5) va jusqu'à 5.", "Il s'arrête à 4."], ["L[1] est la première case.", "C'est la deuxième. La première est L[0]."], ["Écrire S = k au lieu de S = S + k.", "On effacerait ce qui a déjà été ajouté."]],
  test: [["Que donne `range(3)` ?", "0, 1, 2"], ["L = [7, 2, 9] : que vaut L[1] ?", "2"], ["Que donne `[3 * n for n in range(4)]` ?", "[0, 3, 6, 9]"], ["Lancer une pièce jusqu'à obtenir pile : for ou while ?", "while"]],
};
export const cartes = [
  formule("Python : quels nombres donne range(4) ?", "0, 1, 2, 3"),
  formule("Python : quels nombres donne range(1, 6) ?", "1, 2, 3, 4, 5 (jamais le dernier)"),
  formule("Python : première case, dernière case et taille d'une liste L", "L[0], L[-1] et len(L)"),
  formule("Python : comment ajouter x à la fin de la liste L ?", "`L.append(x)`"),
  formule("Python : for ou while ?", "for : je connais le nombre de tours\nwhile : j'attends un seuil"),
  methode("Python : calculer une somme avec une boucle", ["S = 0 avant la boucle", "S = S + ... dans la boucle", "print(S) après la boucle"]),
];
export const retenir = ["range(n) va de 0 à n − 1.", "Une liste se remplit avec append ou en une ligne : [f(n) for n in range(N) if condition].", "Nombre de tours connu : for. Seuil à atteindre : while."];
export const labo = listes;
