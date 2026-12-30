import { r, E, choix, nombre, but, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { G, O, DOUX, plus, nuage } from "./outils.js";


const reglable = (p = {}) => nuage((n, s) => s.a + s.q * n, { y: [-6, 12], N: 8, curseurs: { a: { nom: "Départ $u_0$", min: -4, max: 10 }, q: { nom: "Raison $r$", min: -3, max: 3 } }, init: { a: 2, q: 1 }, lecture: (s) => r`$u_{n+1} = u_n ${plus(s.q) || "+ 0"}$ et $u_n = ${fr(s.a)} ${plus(s.q, "n")}$`, ...p });
const sauts = ["libre", { w: 360, h: 105, init: { n: 0 }, curseurs: { n: { nom: "Sauts $n$", max: 8 } }, dessine: (sc, s, x) => {
  const X = (k) => 24 + 39 * k; sc.seg(10, 70, 350, 70);
  for (let k = 0; k <= 8; k++) { sc.seg(X(k), 65, X(k), 75, DOUX); sc.txt(X(k), 92, 2 + 3 * k, k === s.n ? O : DOUX, { "font-weight": k === s.n ? 700 : 400, "font-size": k === s.n ? 15 : 12 }); }
  for (let k = 0; k < s.n; k++) { sc.chemin(`M${X(k)} 66Q${X(k) + 19.5} 18 ${X(k + 1)} 66`, G, { fill: "none", "stroke-width": 2.5 }); sc.txt(X(k) + 19.5, 32, "+3", G, { "font-size": 11 }); }
  sc.rond(X(s.n), 70, 7, O); x.lire(r`$u_{${s.n}} = 2 + ${s.n} \times 3 = ${2 + 3 * s.n}$`);
} }];

export const intro = {
  pourquoi: "Un abonnement qui coûte 9 € de plus chaque mois, un escalier dont toutes les marches ont la même hauteur : à chaque étape, on ajoute **le même nombre**. Ces suites sont les plus simples de toutes, et on peut sauter directement à n'importe quelle étape.",
  savoir: ["reconnaître une suite arithmétique et trouver sa raison ;", "calculer un terme lointain sans passer par tous les autres ;", "prouver qu'une suite est arithmétique."],
  avant: ["Le rang est le numéro, le terme est le nombre : dans $u_4 = 30$, le rang est 4.", "$u_{n+1}$ désigne le terme qui suit $u_n$."],
};
export const etapes = [
  ...partie("1. L'idée", [
    { titre: "Des sauts tous pareils", ...E("Une grenouille est posée sur le nombre 2. Chaque saut la fait avancer de 3. Fais-la sauter.", sauts, but("Amène la grenouille sur **14**.", (s) => s.n === 4, { n: 4 }, "Il faut 4 sauts : 2, 5, 8, 11, 14.")) },
    E("La grenouille passe par $2\\,;5\\,;8\\,;11\\,;14$. Chaque nombre est le précédent plus 3.", null, nombre("Sur quel nombre arrive-t-elle après 14 ?", 17, "14 + 3 = 17.", { i: "Un saut de plus, donc 3 de plus." })),
    cours("Deux mots", "Une suite où l'on ajoute **toujours le même nombre** s'appelle une suite **arithmétique**.\n\nLe nombre qu'on ajoute s'appelle la **raison**. On la note $r$. Pour la grenouille, $r = 3$."),
    { titre: "La raison peut être négative", ...E("Règle le départ et la raison, et regarde les points. Quand la raison est négative, la suite descend.", reglable(), but("Fabrique la suite $8\\,;6\\,;4\\,;2$… : elle part de 8 et perd 2 à chaque pas.", (s) => s.a === 8 && s.q === -2, { a: 8, q: -2 }, "Perdre 2, c'est ajouter $-2$ : la raison est $-2$. Et les points sont alignés, car le pas est toujours le même.", (s) => s.a !== 8 ? "Commence par régler le départ $u_0$ sur 8." : "Elle descend de 2 à chaque pas : la raison est négative.")) },
  ]),
  ...partie("2. Trouver la raison", [
    exemple("Comment faire ?", "On donne la suite $4\\,;9\\,;14\\,;19$… On cherche ce qu'on ajoute à chaque fois.", [["$9 - 4 = 5$", "Pour passer de 4 à 9, il faut ajouter la différence."], ["$14 - 9 = 5$ et $19 - 14 = 5$", "On vérifie : c'est le même nombre à chaque fois."], ["$r = 5$", "La suite est arithmétique de raison 5."]]),
    { titre: "À toi", ...E("", null, nombre("$3\\,;7\\,;11\\,;15$… Quelle est la raison ?", 4, "$7 - 3 = 4$, $11 - 7 = 4$, $15 - 11 = 4$.", { i: "Calcule un terme moins celui d'avant." })) },
    E("Fais bien « le suivant moins celui d'avant », dans cet ordre.", null, nombre("$20\\,;17\\,;14\\,;11$… Quelle est la raison ?", -3, "$17 - 20 = -3$. La suite descend, la raison est négative.", { i: "La suite descend : le signe compte." })),
    E("", null, tri("Ajoute-t-on toujours le même nombre ?", ["Oui : arithmétique", "Non"], [["$2\\,;4\\,;6\\,;8$", 0], ["$1\\,;2\\,;4\\,;8$", 1], ["$10\\,;7\\,;4\\,;1$", 0], ["$1\\,;4\\,;9\\,;16$", 1]], "Pour $1\\,;2\\,;4\\,;8$, on ajoute 1, puis 2, puis 4 : cela change. Pour $1\\,;4\\,;9\\,;16$, on ajoute 3, puis 5, puis 7.")),
  ]),
  ...partie("3. Sauter directement au bon terme", [
    { titre: "Compter les sauts", ...E("Revenons à la grenouille : départ 2, sauts de 3. Regarde le calcul écrit sous la figure.", sauts, choix("Comment obtient-on $u_7$ ?", [r`$2 + 7 \times 3$`, r`$2 \times 7 + 3$`, r`$7 + 2 \times 3$`], 0, r`On part de 2 et on fait 7 sauts de 3 : $u_7 = 2 + 7 \times 3 = 23$.`, { 1: "Le départ, 2, ne compte qu'une fois. Ce sont les sauts de 3 qui se répètent." })),
      },
    cours("La formule", r`Pour aller de $u_0$ à $u_n$, il y a $n$ sauts, et chaque saut ajoute $r$. Donc :` + "\n\n" + r`$$u_n = u_0 + n \times r$$` + "\n\nOn la lit : « le départ, plus $n$ fois la raison ». Tu n'as pas besoin de l'apprendre par cœur si tu penses aux sauts.", sauts),
    exemple("Un exemple fait ensemble", "Une suite arithmétique a pour premier terme $u_0 = 5$ et pour raison $r = 3$. Cherchons $u_{20}$.", [["De $u_0$ à $u_{20}$ : 20 sauts", "Le rang passe de 0 à 20."], [r`$20 \times 3 = 60$`, "Ces 20 sauts ajoutent 60 en tout."], ["$u_{20} = 5 + 60 = 65$", "On part de 5 et on ajoute 60."]]),
    { titre: "À toi", ...E("", null, nombre("$u_0 = 4$ et $r = 6$. Calcule $u_{10}$.", 64, r`$u_{10} = 4 + 10 \times 6 = 64$.`, { i: "10 sauts de 6, à partir de 4." })) },
    E("La même idée marche avec une raison négative.", null, nombre("$u_0 = 50$ et $r = -2$. Calcule $u_{15}$.", 20, r`$u_{15} = 50 + 15 \times (-2) = 50 - 30 = 20$.`, { i: r`$15 \times (-2) = -30$.` })),
  ]),
  ...partie("4. Quand on ne part pas de u₀", [
    { titre: "Compter les sauts entre deux rangs", ...E("Du rang 3 au rang 5, il y a 2 sauts : de 3 à 4, puis de 4 à 5. On fait une soustraction : $5 - 3 = 2$.", null, nombre("Combien de sauts du rang 3 au rang 8 ?", 5, "$8 - 3 = 5$ sauts.")) },
    E("$u_3 = 10$ et $r = 4$. Tu viens de compter : du rang 3 au rang 8, il y a 5 sauts.", null, nombre("Calcule $u_8$.", 30, r`$u_8 = 10 + 5 \times 4 = 30$. De façon générale, du rang $p$ au rang $n$ il y a $n - p$ sauts : $u_n = u_p + (n - p) \times r$.`, { i: "Pars de 10 et ajoute 5 fois la raison." })),
    exemple("Retrouver la suite avec deux termes", "On sait que $u_2 = 7$ et $u_7 = 22$. On cherche la raison, puis $u_0$.", [["Du rang 2 au rang 7 : 5 sauts", "$7 - 2 = 5$."], ["De 7 à 22 : on a gagné 15", "$22 - 7 = 15$."], [r`$r = 15 \div 5 = 3$`, "5 sauts pareils font 15, donc un saut fait 3."], [r`$u_0 = 7 - 2 \times 3 = 1$`, "Pour revenir du rang 2 au rang 0, on recule de 2 sauts : on enlève."], ["$u_n = 1 + 3n$", "Un départ de 1 et des sauts de 3."]]),
    { titre: "À toi", ...E("$u_1 = 5$ et $u_4 = 17$.", null, pas("Trouve la suite.", [["$u_1 = 5$, $u_4 = 17$", [[r`3 sauts pour gagner 12 : $r = 4$`, true], [r`4 sauts pour gagner 12 : $r = 3$`, false, "Du rang 1 au rang 4, il y a $4 - 1 = 3$ sauts."], ["$r = 12$", false, "12, c'est le total des sauts, pas un seul."]], "Quelle est la raison ?"], ["$r = 4$, $u_1 = 5$", [["$u_0 = 5 - 4 = 1$", true], ["$u_0 = 5 + 4 = 9$", false, "On revient en arrière : on enlève la raison."]], "Combien vaut $u_0$ ?"]], "$u_n = 1 + 4n$", "")) },
  ]),
  ...partie("5. Prouver, et trouver un seuil", [
    exemple("Prouver qu'une suite est arithmétique", "Regarder trois ou quatre termes ne suffit pas : il faut que ce soit vrai à **chaque** étape. On calcule donc la différence $u_{n+1} - u_n$ avec la lettre $n$.\n\nExemple : $u_n = 4n + 1$.", [["$u_{n+1} = 4(n + 1) + 1$", "On remplace $n$ par $n + 1$, entre parenthèses."], ["$u_{n+1} = 4n + 4 + 1 = 4n + 5$", "On développe."], ["$u_{n+1} - u_n = 4n + 5 - (4n + 1) = 4$", "Les $4n$ s'annulent."], ["La différence vaut toujours 4", "Il n'y a plus de $n$ : la suite est arithmétique de raison 4."]]),
    { titre: "À toi", ...E("$u_n = 5 - 2n$, donc $u_{n+1} = 5 - 2(n + 1) = 3 - 2n$.", null, choix("Que vaut $u_{n+1} - u_n$ ?", ["$-2$", "$2$", "$8 - 4n$", "$-2n$"], 0, "$(3 - 2n) - (5 - 2n) = 3 - 5 = -2$. C'est constant : suite arithmétique de raison $-2$.", { 1: "Attention à l'ordre : $3 - 5$.", 2: "On soustrait $u_n$, on ne l'ajoute pas." })) },
    { titre: "Atteindre un seuil", ...E("$u_n = 1 + 2n$. Promène $n$ et surveille la ligne orange, à la hauteur 10.", nuage((n) => 1 + 2 * n, { y: [0, 18], N: 8, gradY: 2, curseurs: { n: { nom: "$n$", max: 8 } }, init: { n: 0 }, plus: (d, s) => { d.seg(-.5, 10, 8.5, 10, O, { "stroke-dasharray": "5 4" }); d.pt(s.n, 1 + 2 * s.n, "", O); }, lecture: (s) => r`$u_{${s.n}} = ${1 + 2 * s.n}$` }), nombre("Quel est le premier rang où le terme dépasse 10 ?", 5, r`$u_4 = 9$ et $u_5 = 11$. Par le calcul : $1 + 2n > 10$ donne $n > 4,5$, et le premier entier après 4,5 est 5.`, { i: "Un rang est un nombre entier." })) },
  ]),
];
export const defi = [E("**Défi.** Trois termes qui se suivent dans une suite arithmétique de raison 3 ont pour somme 36.", null, nombre("Quel est le premier des trois ?", 9, r`On appelle $x$ le premier : $x + (x + 3) + (x + 6) = 36$, donc $3x + 9 = 36$ et $x = 9$. On vérifie : $9 + 12 + 15 = 36$.`, { i: "Appelle $x$ le premier. Les autres sont $x + 3$ et $x + 6$." }))];
export const fiche = {
  idee: "Dans une suite arithmétique, on ajoute toujours le même nombre : la raison $r$. Pour aller loin, on compte les sauts et on multiplie.",
  cours: [["Définition", "$u_{n+1} = u_n + r$ : le terme suivant est le terme actuel plus la raison."], ["Terme de rang $n$", r`$$u_n = u_0 + n \times r$$` + "\n\nSi on part d'un autre rang $p$ : $u_n = u_p + (n - p) \\times r$."], ["Sens de variation", "$r > 0$ : la suite monte. $r < 0$ : elle descend. $r = 0$ : elle est constante."], ["Dessin", "Les points sont alignés."]],
  methodes: [["Trouver la raison", ["Calcule un terme moins celui d'avant.", "Vérifie sur un autre couple de termes."], "$20\\,;17\\,;14$… : $17 - 20 = -3$, donc $r = -3$."],
    ["Trouver la raison avec deux termes éloignés", ["Compte les sauts : différence des rangs.", "Calcule ce qu'on a gagné : différence des termes.", "Divise le gain par le nombre de sauts."], r`$u_2 = 7$ et $u_7 = 22$ : 5 sauts pour gagner 15, donc $r = 3$.`],
    ["Prouver qu'une suite est arithmétique", ["Écris $u_{n+1}$ en remplaçant $n$ par $(n + 1)$.", "Calcule $u_{n+1} - u_n$ et simplifie.", "S'il ne reste plus de $n$, conclus : ce nombre est la raison."], "$u_n = 4n + 1$ : $u_{n+1} - u_n = 4n + 5 - 4n - 1 = 4$."]],
  pieges: [["Compter 7 sauts du rang 2 au rang 7.", "Il y en a $7 - 2 = 5$."], ["Prouver avec seulement trois termes.", "Trois termes donnent une idée. La preuve se fait avec $n$."], ["Calculer « celui d'avant moins le suivant ».", "La raison est le suivant moins celui d'avant. Si la suite descend, $r$ est négative."]],
  test: [["$u_0 = 12$ et $r = 5$. Combien vaut $u_{30}$ ?", r`$12 + 30 \times 5 = 162$`], ["$u_4 = 20$ et $u_{10} = 8$. Quelle est la raison ?", r`6 sauts pour perdre 12 : $r = -12 \div 6 = -2$.`], ["$u_n = n^2$ est-elle arithmétique ?", "Non : $0, 1, 4, 9$. On ajoute 1, puis 3, puis 5."], ["$u_n = 7n - 3$ : quelle est la raison ?", "$r = 7$, le nombre qui multiplie $n$."]],
};
export const cartes = [
  formule("Suite arithmétique : comment passe-t-on d'un terme au suivant ?", "On ajoute toujours le même nombre, la raison $r$\n$u_{n+1} = u_n + r$"),
  formule("Suite arithmétique : $u_n$ à partir de $u_0$", r`$u_n = u_0 + n \times r$`),
  formule("Suite arithmétique : $u_n$ à partir de $u_p$", r`$u_n = u_p + (n - p) \times r$`),
  formule("Suite arithmétique : quand est-elle croissante ? décroissante ?", "Croissante si $r > 0$\nDécroissante si $r < 0$"),
  methode("Prouver qu'une suite est arithmétique", ["J'écris $u_{n+1}$ en remplaçant $n$ par $(n+1)$", "Je calcule $u_{n+1} - u_n$", "S'il ne reste plus de $n$, c'est la raison $r$"]),
  methode("Trouver la raison avec deux termes éloignés", ["Je compte les sauts : différence des rangs", "Je calcule le gain : différence des termes", r`$r$ = gain $\div$ nombre de sauts`]),
];
export const retenir = ["On ajoute toujours la raison $r$ : $u_{n+1} = u_n + r$.", r`$n$ sauts depuis $u_0$ : $u_n = u_0 + n \times r$.`, "Pour prouver : $u_{n+1} - u_n$ ne dépend pas de $n$."];
export const labo = reglable();
