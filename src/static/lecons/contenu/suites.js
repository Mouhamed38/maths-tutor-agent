import { E, cours, choix, nombre, but, tri, pas, paires, exemple, partie, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { r, V, O, B, G, NOIR, TRAIT, ENCRE, DOUX, cases } from "./outils.js";
const mois = (n) => 10 + 5 * n;
const tirelire = (nMax = 6) => ["libre", { w: 360, h: 190, init: { n: 0 }, boutons: [["Une semaine passe", (s) => { s.n = Math.min(nMax, s.n + 1); }], ["Revenir au départ", (s) => { s.n = 0; }]], dessine: (sc, s, x) => {
  const l = 344 / (nMax + 1); sc.seg(8, 160, 352, 160);
  for (let i = 0; i <= s.n; i++) {
    const u = 8 + l * i, h = mois(i) * 3.2; sc.rect(u + 5, 160 - h, l - 10, h, i === s.n ? V : TRAIT, { rx: 5 });
    if (i) sc.rect(u + 5, 160 - h, l - 10, 16, G, { rx: 5 });
    sc.txt(u + l / 2, 152 - h, mois(i) + " €", i === s.n ? O : ENCRE, { "font-weight": 700, "font-size": 12 }); sc.txt(u + l / 2, 178, i ? "sem. " + i : "départ", DOUX, { "font-size": 10 });
  }
  x.lire(s.n ? `Semaine ${s.n} : ${mois(s.n - 1)} € + 5 € = **${mois(s.n)} €**` : "Au départ : **10 €**");
} }];
const suivant = ["libre", { w: 360, h: 105, init: { n: 0 }, curseurs: { n: { nom: "Numéro $n$", min: 0, max: 6 } }, dessine: (sc, s, x) => {
  for (const [i, c, t] of [[0, B, `case ${s.n}`], [1, V, `case ${s.n + 1}`]]) { const u = 50 + 160 * i; sc.rect(u, 34, 100, 44, c, { rx: 10 }); sc.txt(u + 50, 62, mois(s.n + i) + " €", NOIR, { "font-weight": 700, "font-size": 18 }); sc.txt(u + 50, 24, t, c, { "font-weight": 700 }); sc.txt(u + 50, 98, i ? "la suivante" : "celle où je suis", DOUX, { "font-size": 11 }); }
  sc.txt(180, 62, "+5 →", G, { "font-weight": 700, "font-size": 15 });
  x.lire(r`Pour $n = ${s.n}$ : $u_{${s.n + 1}} = u_{${s.n}} + 5 = ${mois(s.n)} + 5 = ${mois(s.n + 1)}$`);
} }];
const direct = ["libre", { w: 360, h: 92, init: { n: 0 }, curseurs: { n: { nom: "Semaine $n$", min: 0, max: 10 } }, dessine: (sc, s, x) => {
  const e = 5.6; sc.rect(8, 24, 10 * e, 34, V, { rx: 5 }); sc.txt(8 + 5 * e, 46, "10", NOIR, { "font-weight": 700 });
  for (let i = 0; i < s.n; i++) { sc.rect(8 + (10 + 5 * i) * e + 1, 24, 5 * e - 2, 34, G, { rx: 4 }); sc.txt(8 + (12.5 + 5 * i) * e, 46, "5", NOIR, { "font-weight": 700 }); }
  sc.txt(8 + 5 * e, 78, "départ", DOUX, { "font-size": 11 }); if (s.n) sc.txt(8 + (10 + 2.5 * s.n) * e, 78, `${s.n} fois 5 €`, G, { "font-size": 11 });
  x.lire(r`$u_{${s.n}} = 10 + ${s.n} \times 5 = ${mois(s.n)}$`);
} }];
const carre = (n) => n * n - 2 * n;

export const intro = {
  pourquoi: "Une épargne qui grossit chaque semaine, une population qui augmente chaque année, un médicament qui s'élimine heure après heure : tout cela avance **étape par étape**. Les suites servent à décrire ces situations et à prévoir la suite.",
  savoir: ["expliquer ce que veut dire $u_3$ ;", "calculer les termes d'une suite, un par un ou directement ;", "traduire une petite histoire par une suite."],
  avant: ["Remplacer une lettre par un nombre : si $n = 4$, alors $3n + 1 = 3 \\times 4 + 1 = 13$."],
};
export const etapes = [
  ...partie("1. L'idée", [
    { titre: "La tirelire de Léa", ...E("Léa a 10 € dans sa tirelire. Chaque semaine, elle ajoute 5 €. Fais passer les semaines et regarde ce qui se passe.", tirelire(), but("Avance jusqu'à la semaine 4.", (s) => s.n === 4, { n: 4 }, "À la semaine 4, Léa a 30 €. Il a fallu ajouter 5 € quatre fois.")) },
    E("À la semaine 4, la tirelire contient 30 €.", null, nombre("Combien contient-elle à la semaine 5 ?", 35, "30 + 5 = 35. Tu viens d'utiliser le nombre d'avant pour trouver le suivant.", { u: "€", i: "Elle ajoute encore 5 €." })),
    { titre: "Une liste avec des numéros", ...E("Rangeons les montants dans des cases, dans l'ordre. Chaque case porte le numéro de la semaine. Le départ porte le numéro 0.", cases([10, 15, 20, 25, 30, 35], { haut: "semaine", u: " ", lecture: (n, v) => `Semaine ${n} : **${v} €**` }), nombre("Quel nombre est dans la case numéro 2 ?", 20, "Une liste de nombres rangés dans l'ordre, avec un numéro pour chacun, s'appelle une **suite**.", { i: "Touche la case qui porte le numéro 2, pas la deuxième case." })) },
  ]),
  ...partie("2. Le vocabulaire", [
    cours("Une écriture plus courte", "Écrire « le nombre de la case numéro 2 » est long. On donne donc un nom à la liste, par exemple $u$, et on écrit le numéro en petit, en bas : $u_2$.\n\nCela se lit « u indice 2 ». Touche les cases pour voir le nom de chacune.", cases([10, 15, 20, 25, 30, 35])),
    E("Le petit nombre est une étiquette. Ce n'est pas une multiplication.", null, choix("Que veut dire $u_3 = 25$ ?", ["Dans la case numéro 3, il y a 25", "$u \\times 3 = 25$", "Dans la case numéro 25, il y a 3", "Il y a 3 nombres dans la liste"], 0, "Pour Léa : à la semaine 3, il y a 25 € dans la tirelire.", { 1: "Le 3 est écrit en bas : c'est un numéro, on ne multiplie rien.", 2: "C'est l'inverse : le petit nombre est le numéro." })),
    { titre: "Deux mots à connaître", ...E("Le numéro s'appelle le **rang**. Le nombre écrit dans la case s'appelle le **terme**.", null, paires("Pour $u_4 = 30$, associe chaque nom à ce qu'il désigne.", [["le rang", "4"], ["le terme", "30"], ["le nom de la suite", "$u$"]], "On dit : « le terme de rang 4 est égal à 30 ».")) },
    E("Attention, la liste commence souvent au rang 0. Compte les cases avec ton doigt.", cases([10, 15, 20, 25, 30, 35]), choix("Quel est le nom du **quatrième** nombre de la liste ?", ["$u_3$", "$u_4$", "$u_5$"], 0, "Le premier nombre est $u_0$, le deuxième $u_1$, le troisième $u_2$, le quatrième $u_3$.", { 1: "Le premier nombre s'appelle $u_0$, pas $u_1$." })),
  ]),
  ...partie("3. Passer au terme suivant", [
    E("Regarde les flèches de la liste de Léa.", cases([10, 15, 20, 25, 30, 35], { fleche: "+5" }), choix("Comment passe-t-on d'une case à la suivante ?", ["On ajoute 5", "On ajoute 10", "On multiplie par 5"], 0, "C'est la même règle à chaque fois. Il suffit donc de l'écrire une seule fois.")),
    cours("La même règle, pour n'importe quelle case", "On appelle $n$ le numéro de la case où l'on est. La case suivante porte alors le numéro $n + 1$.\n\nLa règle « le suivant, c'est celui-ci plus 5 » s'écrit $u_{n+1} = u_n + 5$. Déplace $n$ pour la lire à différents endroits.", suivant),
    E("", null, choix("$u_{n+1} = u_n + 5$ se traduit par :", ["le terme suivant est égal au terme actuel plus 5", "le numéro augmente de 5", "le terme vaut toujours 5"], 0, "$u_n$ est le terme où l'on est, $u_{n+1}$ est le terme d'après. Le numéro, lui, augmente seulement de 1.")),
    exemple("Un exemple fait ensemble", "Une suite commence par $u_0 = 2$. Sa règle est $u_{n+1} = 2u_n - 1$ : on multiplie par 2, puis on enlève 1. Cherchons $u_3$.", [["$u_0 = 2$", "C'est le départ, il est donné."], [r`$u_1 = 2 \times 2 - 1 = 3$`, "On applique la règle à 2."], [r`$u_2 = 2 \times 3 - 1 = 5$`, "On repart de 3, le nombre qu'on vient de trouver."], [r`$u_3 = 2 \times 5 - 1 = 9$`, "Pour trouver $u_3$, il a fallu passer par $u_1$ et $u_2$."]]),
    { titre: "À toi", ...E("$u_0 = 1$, et la règle est $u_{n+1} = 3u_n + 2$ : on multiplie par 3, puis on ajoute 2.", null, nombre("Calcule $u_1$.", 5, r`$u_1 = 3 \times 1 + 2 = 5$.`, { i: "Applique la règle au départ, 1." })) },
    E("Même suite : la règle est « fois 3, plus 2 », et tu as trouvé $u_1 = 5$.", null, nombre("Calcule $u_2$.", 17, r`$u_2 = 3 \times 5 + 2 = 17$. Une définition comme celle-ci, un départ et une règle pour passer au suivant, s'appelle une **relation de récurrence**.`, { i: "Repars de 5." })),
    { titre: "Ne pas confondre", ...E("$u_{n+1}$ et $u_n + 1$ se ressemblent. Dans $u_{n+1}$, le « + 1 » est en bas, dans le numéro. Dans $u_n + 1$, il est à côté : on ajoute 1 au nombre.", cases([10, 15, 20, 25, 30, 35]), tri("Avec la liste de Léa et $n = 2$, range chaque écriture selon sa valeur.", ["25", "21"], [["$u_{2+1}$", 0], ["$u_2 + 1$", 1], ["le terme après $u_2$", 0], ["$20 + 1$", 1]], "$u_{2+1} = u_3 = 25$, c'est la case suivante. $u_2 + 1 = 20 + 1 = 21$.")) },
  ]),
  ...partie("4. Aller directement au bon terme", [
    { titre: "Et dans 40 semaines ?", ...E("Ajouter 5 quarante fois serait long. Regarde comment chaque montant est fabriqué.", direct, choix("À la semaine 7, combien de fois a-t-on ajouté 5 € ?", ["7 fois", "8 fois", "35 fois"], 0, r`Le montant de la semaine 7 est donc $10 + 7 \times 5 = 45$.`)) },
    cours("Une formule directe", r`À la semaine $n$, on a ajouté 5 € exactement $n$ fois. Donc $u_n = 10 + 5n$.` + "\n\nAvec cette formule, on choisit le numéro et on obtient le terme tout de suite. On dit que la suite est définie par une **formule explicite**.", direct),
    exemple("Calculer $u_{40}$", "La formule est $u_n = 10 + 5n$.", [["$n = 40$", "On cherche le terme de rang 40, donc on remplace $n$ par 40."], [r`$u_{40} = 10 + 5 \times 40$`, "$5n$ veut dire « 5 fois $n$ »."], ["$u_{40} = 210$", "Après 40 semaines, Léa aura 210 €."]]),
    { titre: "À toi", ...E("", null, nombre("$u_n = 3n + 1$. Calcule $u_4$.", 13, r`$u_4 = 3 \times 4 + 1 = 13$.`, { i: "Remplace $n$ par 4. $3n$ veut dire 3 fois $n$." })) },
    E("Un moyen de les reconnaître : si $u_n$ apparaît à droite du signe =, il faut connaître le terme d'avant.", null, tri("Comment chaque suite est-elle définie ?", ["Formule explicite (directe)", "Récurrence (de proche en proche)"], [["$u_n = 5n - 2$", 0], ["$u_{n+1} = u_n + 4$", 1], ["$u_n = 2^n$", 0], ["$u_{n+1} = 3u_n$", 1]], "Explicite : à droite, il n'y a que $n$. Récurrence : à droite, il y a $u_n$.")),
  ]),
  ...partie("5. Dessiner et traduire", [
    { titre: "Le dessin d'une suite", ...E("Le rang se lit en bas, le terme se lit sur le côté. On place un point par rang. On ne relie pas les points : il n'y a rien entre le rang 1 et le rang 2.\n\nPour $u_n = n^2 - 2n$, on calcule $u_0 = 0$, $u_1 = 1 - 2 = -1$, $u_2 = 4 - 4 = 0$ et $u_3 = 9 - 6 = 3$.", ["repere", { x: [-0.5, 4.5], y: [-2, 5], h: 270, points: [0, 1, 2, 3].map((n) => ({ nom: "P" + n, x: n, y: 1, axe: "y", etiq: "" })), lecture: (s) => r`$u_0 = ${fr(s.P0.y)}$, $u_1 = ${fr(s.P1.y)}$, $u_2 = ${fr(s.P2.y)}$, $u_3 = ${fr(s.P3.y)}$` }], but("Monte ou descends chaque point à la bonne hauteur.", (s) => [0, 1, 2, 3].every((n) => s["P" + n].y === carre(n)), Object.fromEntries([0, 1, 2, 3].map((n) => ["P" + n, { x: n, y: carre(n) }])), "Chaque point a pour abscisse le rang et pour ordonnée le terme.", (s) => { const n = [0, 1, 2, 3].find((k) => s["P" + k].y !== carre(k)); return `Regarde le point au-dessus de ${n} : il doit être à la hauteur ${fr(carre(n))}.`; })) },
    { titre: "Traduire une histoire", ...E("Un parking contient 80 voitures. Chaque heure, il en arrive 12 et il en part 4.", null, pas("Écris la suite $(u_n)$ du nombre de voitures après $n$ heures.", [["On cherche le départ.", [["$u_0 = 80$", true], ["$u_0 = 12$", false, "12, c'est ce qui arrive en une heure."], ["$u_1 = 80$", false, "80 voitures, c'est avant la première heure : le numéro est 0."]], "Combien de voitures au tout début ?"], ["$u_0 = 80$", [["on ajoute 12 puis on enlève 4", true], ["on ajoute 12 puis on ajoute 4", false, "4 voitures partent."], ["on multiplie par 8", false, "Le nombre de voitures n'est pas multiplié."]], "Que se passe-t-il en une heure ?"]], "$u_{n+1} = u_n + 12 - 4 = u_n + 8$", "Un départ, une règle : la suite est définie. Au bout de 2 heures, il y a $80 + 8 + 8 = 96$ voitures.")) },
  ]),
];
export const defi = [
  E("**Défi.** Un compte contient 100 €. Chaque année il gagne 5 %, puis on y dépose 20 €. Augmenter de 5 %, c'est multiplier par 1,05.", null, choix("Quelle règle convient ?", [r`$u_{n+1} = 1,05u_n + 20$`, r`$u_{n+1} = u_n + 5 + 20$`, r`$u_{n+1} = 1,05(u_n + 20)$`], 0, r`On multiplie d'abord par 1,05, puis on ajoute 20. $u_1 = 1,05 \times 100 + 20 = 125$.`, { 1: "5 % d'une somme, ce n'est pas 5 €.", 2: "Ici, le dépôt serait fait avant les intérêts." })),
  E("**Défi.** La règle peut aussi contenir $n$, le numéro de la case où l'on est.", null, nombre("$u_0 = 0$ et $u_{n+1} = u_n + n$. Calcule $u_3$.", 3, "$u_1 = 0 + 0 = 0$ (avec $n = 0$), $u_2 = 0 + 1 = 1$ (avec $n = 1$), $u_3 = 1 + 2 = 3$ (avec $n = 2$).", { i: "Pour calculer $u_1$, on est dans la case 0, donc $n = 0$." })),
];
export const fiche = {
  idee: "Une suite est une liste de nombres numérotés. On la connaît si on sait calculer chaque terme, soit à partir du précédent, soit directement avec son numéro.",
  cours: [
    ["Rang et terme", "Dans $u_4 = 30$, le **rang** est 4 (le numéro) et le **terme** est 30 (le nombre). On lit « u indice 4 égale 30 »."],
    ["Relation de récurrence", "Un départ, et une règle pour passer d'un terme au suivant. Exemple : $u_0 = 10$ et $u_{n+1} = u_n + 5$."],
    ["Formule explicite", "Le terme en fonction de son rang $n$. Exemple : $u_n = 10 + 5n$. On calcule n'importe quel terme sans passer par les autres."],
    ["Représentation", "Un point par rang, de coordonnées $(n\\,;u_n)$. On ne relie pas les points."],
  ],
  methodes: [
    ["Calculer un terme avec une récurrence", ["Écris le terme de départ.", "Applique la règle pour trouver le suivant.", "Recommence avec le nombre trouvé, jusqu'au rang voulu."], r`$u_0 = 2$ et $u_{n+1} = 2u_n - 1$ : $u_1 = 3$, $u_2 = 5$, $u_3 = 9$.`],
    ["Calculer un terme avec une formule explicite", ["Repère le rang demandé.", "Remplace $n$ par ce rang, partout.", "Calcule."], r`$u_n = 3n + 1$ : $u_{20} = 3 \times 20 + 1 = 61$.`],
    ["Traduire une situation", ["Écris la valeur de départ : c'est $u_0$.", "Dis avec des mots ce qui se passe en une étape.", "Remplace « la valeur actuelle » par $u_n$ et « la suivante » par $u_{n+1}$."], "80 voitures, 8 de plus par heure : $u_0 = 80$ et $u_{n+1} = u_n + 8$."],
  ],
  pieges: [["Croire que $u_{n+1} = u_n + 1$.", "$u_{n+1}$ est le terme suivant. $u_n + 1$ est le terme actuel augmenté de 1."], ["Dire que $u_3$ est le troisième terme quand la liste commence à $u_0$.", "$u_0$ est le premier, donc $u_3$ est le quatrième."], [r`Lire $u_3$ comme $u \times 3$.`, "Le 3 est un numéro, écrit en bas."]],
  test: [["Pour $u_n = 5n - 2$, combien vaut $u_6$ ?", r`$u_6 = 5 \times 6 - 2 = 28$`], ["$u_0 = 4$ et $u_{n+1} = 2u_n + 1$. Combien vaut $u_2$ ?", r`$u_1 = 2 \times 4 + 1 = 9$, puis $u_2 = 2 \times 9 + 1 = 19$.`], ["$u_{n+1} = u_n - 3$ : récurrence ou formule explicite ?", "Récurrence : $u_n$ apparaît à droite."], ["Un forfait coûte 20 € au départ, puis 9 € par mois. Écris la suite des dépenses.", "$u_0 = 20$ et $u_{n+1} = u_n + 9$, ou directement $u_n = 20 + 9n$."]],
};
export const cartes = [
  formule("Dans $u_5 = 12$, où est le rang, où est le terme ?", "Rang : 5 (le numéro)\nTerme : 12 (le nombre)"),
  formule("Que désignent $u_n$ et $u_{n+1}$ ?", "$u_n$ : le terme où l'on est\n$u_{n+1}$ : le terme suivant"),
  formule("Quelle différence entre $u_{n+1}$ et $u_n + 1$ ?", "$u_{n+1}$ : le terme suivant\n$u_n + 1$ : le terme actuel, plus 1"),
  formule("Comment reconnaître une suite définie par récurrence ?", "$u_n$ apparaît à droite du signe =\nExemple : $u_{n+1} = 2u_n + 3$"),
  methode("Calculer $u_3$ quand la suite est définie par récurrence", ["Je pars de $u_0$", "J'applique la règle : j'obtiens $u_1$", "Je l'applique à $u_1$ : j'obtiens $u_2$", "Je l'applique à $u_2$ : j'obtiens $u_3$"]),
  methode("Traduire une situation par une suite", ["Je note la valeur de départ : $u_0$", "Je dis ce qui se passe en une étape", "J'écris $u_{n+1}$ en fonction de $u_n$"]),
];
export const retenir = ["$u_n$ est le terme de rang $n$, et $u_{n+1}$ est le terme suivant.", "Récurrence : un départ et une règle pour passer au suivant.", "Formule explicite : on remplace $n$ par le rang voulu."];
export const labo = tirelire();
