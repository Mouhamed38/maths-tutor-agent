import { r, E, choix, nombre, but, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, G, O, DOUX, plus, nuage } from "./outils.js";
const f = (x) => .5 * x + 3;
const toile = ["repere", { x: [-.5, 10.5], y: [-.5, 10.5], h: 330, init: { u: 1, n: 0 }, curseurs: { u: { nom: "$u_0$", max: 10 }, n: { nom: "Étapes", max: 6 } }, courbes: [{ f }, { f: (x) => x, c: DOUX }], plus: (d, s) => {
  let u = s.u, y = 0; for (let k = 0; k < s.n; k++) { const v = f(u); d.seg(u, y, u, v, O, { "stroke-width": 2 }); d.seg(u, v, v, v, O, { "stroke-width": 2 }); u = v; y = v; } d.pt(6, 6, "", G); d.pt(u, y, "", O);
}, lecture: (s) => { let u = s.u; for (let k = 0; k < s.n; k++) u = f(u); return `$u_{${s.n}} ${Math.abs(u * 1000 - Math.round(u * 1000)) < 1e-9 ? "=" : "\\approx"} ${fr(u, 3)}$`; } }];

export const intro = {
  pourquoi: "Chaque année, un étang perd 20 % de ses poissons et on en rajoute 200. On multiplie, puis on ajoute, et on recommence. Beaucoup de situations font pareil : une dette, un médicament dans le sang. On va apprendre à prévoir la fin.",
  savoir: ["trouver vers quoi va une telle suite ;", "trouver sa formule grâce à une suite géométrique ;", "savoir quand une limite existe forcément."],
  avant: [r`Une suite géométrique de raison $q$ : $v_n = v_0 \times q^n$.`, "$q^n$ tend vers 0 quand $q$ est entre $-1$ et 1."],
};
export const etapes = [
  ...partie("1. Multiplier, puis ajouter", [
    { titre: "L'étang", ...E("Au départ, il y a 500 poissons. Chaque année, 20 % disparaissent, puis on en ajoute 200.", null, nombre("Combien de poissons l'année suivante ?", 600, r`20 % disparaissent : il en **reste** 80 %, soit $0,8 \times 500 = 400$. Puis $400 + 200 = 600$.`, { u: "poissons", i: "Combien en reste-t-il quand 20 % disparaissent ? Ajoute ensuite 200." })) },
    cours("Suite arithmético-géométrique", "On recommence chaque année le même calcul :\n\n$$u_{n+1} = 0,8 \\, u_n + 200$$\n\nLe nom est long, l'idée est simple. On **multiplie**, comme une suite géométrique. Puis on **ajoute**, comme une suite arithmétique.\n\nLa forme générale est $u_{n+1} = a\\,u_n + b$."),
    { titre: "Traduire une situation", ...E("", null, choix("Chaque mois, une page perd 10 % de ses abonnés et en gagne 50 nouveaux. Quelle suite ?", ["$u_{n+1} = 0,9u_n + 50$", "$u_{n+1} = 0,1u_n + 50$", "$u_{n+1} = 1,1u_n + 50$", "$u_{n+1} = u_n + 40$"], 0, "Il reste 90 % des abonnés.", { 1: "10 % partent. Combien restent ?", 3: "10 %, ce n'est pas toujours 10 abonnés." })) },
  ]),
  ...partie("2. Vers quoi va-t-elle ?", [
    { titre: "Voir la suite avancer", ...E("Ici $u_{n+1} = 0,5u_n + 3$. En bas, tu lis $u_n$. On monte jusqu'à la droite violette : sa hauteur est le terme suivant. On va jusqu'à la droite grise pour le reporter en bas. Et on recommence. Ajoute des étapes, puis change $u_0$.", toile, choix("Vers quoi va la suite ?", ["Toujours vers $6$", "Vers $u_0$", "Ça dépend de $u_0$"], 0, "D'où qu'on parte, l'escalier finit au croisement des deux droites, au point vert.")) },
    { titre: "Le nombre qui ne bouge pas", ...E("", toile, but("Trouve le premier terme $u_0$ pour lequel la suite ne bouge jamais.", (s) => s.u === 6, { u: 6 }, r`En partant de 6 : $0,5 \times 6 + 3 = 6$. On retombe sur 6, encore et encore. On appelle ce nombre le **point fixe**.`)) },
    exemple("Le trouver par le calcul", "Pour l'étang : $u_{n+1} = 0,8u_n + 200$. On cherche le nombre $x$ qui redonne $x$.", [["$x = 0,8x + 200$", "Même nombre avant et après."], ["$0,2x = 200$", "On enlève $0,8x$ des deux côtés."], ["$x = 1\\,000$", r`$200 \div 0,2 = 1\,000$. À la longue, l'étang aura environ 1 000 poissons.`]]),
    { titre: "À toi", ...E("", null, nombre("Quel est le point fixe de $u_{n+1} = 0,9u_n + 5$ ?", 50, "$x = 0,9x + 5$, donc $0,1x = 5$ et $x = 50$.", { i: "Résous $x = 0,9x + 5$." })) },
  ]),
  ...partie("3. Trouver la formule", [
    cours("L'astuce : regarder l'écart", "La suite elle-même n'est pas géométrique. Mais son **écart avec le point fixe** l'est !\n\nAvec $u_{n+1} = 0,5u_n + 3$, le point fixe est 6. On pose\n\n$$v_n = u_n - 6$$\n\nSi $u_0 = 1$, les termes sont $1$ ; $3,5$ ; $4,75$… et les écarts $-5$ ; $-2,5$ ; $-1,25$…\n\nÀ chaque étape, l'écart est divisé par 2, c'est-à-dire multiplié par 0,5."),
    { titre: "Le prouver", ...E("$u_{n+1} = 0,5u_n + 3$ et $v_n = u_n - 6$.", null, pas("Montre que $(v_n)$ est géométrique.", [["$v_{n+1} = u_{n+1} - 6$", [["$0,5u_n + 3 - 6 = 0,5u_n - 3$", true], ["$0,5u_n + 3$", false, "Il manque le $-6$."]], "Remplace $u_{n+1}$."], ["$0,5u_n - 3$", [["$0,5(u_n - 6)$", true], ["$0,5(u_n - 3)$", false, r`$0,5 \times 3 = 1,5$, pas 3.`]], "Mets 0,5 en facteur."]], "$v_{n+1} = 0,5v_n$", "On reconnaît $v_n = u_n - 6$ dans la parenthèse. La raison est 0,5, le même nombre que devant $u_n$.")) },
    { titre: "Revenir à $u_n$", ...E("Avec $u_0 = 1$.", null, pas("Trouve la formule de $u_n$.", [["$v_0 = u_0 - 6$", [["$v_0 = -5$", true], ["$v_0 = 1$", false, "Ça, c'est $u_0$."]], "Calcule le premier écart."], ["$v_0 = -5$, raison $0,5$", [[r`$v_n = -5 \times 0,5^n$`, true], ["$v_n = -5 + 0,5n$", false, "Géométrique : on multiplie."]], "Formule de $v_n$ ?"], ["$u_n = v_n + 6$", [[r`$u_n = 6 - 5 \times 0,5^n$`, true], [r`$u_n = -5 \times 0,5^n - 6$`, false, "$v_n = u_n - 6$, donc on **ajoute** 6."]], "Reviens à $u_n$."]], r`$u_n = 6 - 5 \times 0,5^n$`, r`$0,5^n$ tend vers 0, donc $u_n$ tend vers 6 : le point fixe.`)) },
  ]),
  ...partie("4. Une limite, à coup sûr", [
    { titre: "Monter sous un plafond", ...E("Cette suite monte toujours, mais ne dépasse jamais la ligne verte. Elle est forcée de se tasser quelque part.", nuage((n) => 6 - 5 * .5 ** n, { y: [0, 8], plus: (d) => d.seg(-.5, 6, 8.5, 6, G, { "stroke-dasharray": "5 4" }) }), choix("Et une suite qui descend toujours sans jamais passer sous un plancher ?", ["Elle a aussi une limite", "Elle va vers $-\\infty$", "On ne sait pas"], 0, "Même idée, à l'envers.")) },
    cours("Le vocabulaire", "**Majorée** : il y a un plafond. Tous les termes sont plus petits qu'un certain nombre.\n\n**Minorée** : il y a un plancher.\n\n**Théorème de convergence monotone** : une suite croissante et majorée converge. Une suite décroissante et minorée converge.\n\nAttention : le plafond n'est pas forcément la limite. Une suite qui monte vers 6 est aussi sous le plafond 10."),
    { titre: "À toi", ...E("", null, tri("Cette suite converge-t-elle à coup sûr ?", ["Oui", "On ne sait pas"], [["Croissante et majorée", 0], ["Décroissante et minorée", 0], ["Seulement croissante", 1], ["Seulement majorée et minorée", 1]], "$n^2$ est croissante et part à l'infini. $(-1)^n$ reste entre $-1$ et 1, mais saute sans fin.")) },
    { titre: "Trouver la limite", ...E(r`On sait que $(u_n)$ converge vers un nombre $\ell$, avec $u_n \geqslant 0$ et $u_{n+1} = \sqrt{u_n + 2}$. À la limite, $u_n$ et $u_{n+1}$ valent tous les deux $\ell$.`, null, pas(r`Trouve $\ell$.`, [["À la limite", [[r`$\ell = \sqrt{\ell + 2}$`, true], [r`$\sqrt{\ell + 2} = 0$`, false, r`On remplace $u_n$ **et** $u_{n+1}$ par $\ell$.`]], "Écris l'équation."], [r`$\ell^2 = \ell + 2$`, [[r`$\ell = 2$ ou $\ell = -1$`, true], [r`$\ell = 1$ ou $\ell = -2$`, false, "Vérifie : $1^2 = 1$ et $1 + 2 = 3$."]], "Résous."], [r`$\ell = 2$ ou $\ell = -1$`, [[r`$\ell = 2$`, true], [r`$\ell = -1$`, false, "Tous les termes sont positifs."]], "Laquelle garder ?"]], r`$\ell = 2$`, "")) },
  ]),
  ...partie("5. Franchir un seuil", [
    { titre: "Au bout de combien d'étapes ?", ...E(r`$u_n = 6 - 5 \times 0,5^n$. On cherche le premier rang où la suite dépasse 5,9, la ligne verte. Avance le curseur.`, ["repere", { x: [-.5, 9.5], y: [0, 7], h: 270, init: { n: 0 }, curseurs: { n: { nom: "$n$", max: 9 } }, plus: (d, s) => { d.seg(-.5, 5.9, 9.5, 5.9, G, { "stroke-dasharray": "5 4" }); for (let n = 0; n <= 9; n++) d.pt(n, 6 - 5 * .5 ** n, "", n === s.n ? O : V); }, lecture: (s) => r`$u_{${s.n}} ${s.n < 4 ? "=" : r`\approx`} ${fr(6 - 5 * .5 ** s.n, 3)}$` }], but("Trouve ce rang.", (s) => s.n === 6, { n: 6 }, r`$u_5 \approx 5,844$ et $u_6 \approx 5,922$. La suite monte : elle ne repassera plus sous 5,9. À la calculatrice, on fait un tableau de valeurs.`)) },
  ]),
];
export const defi = [E("**Défi.** On emprunte 10 000 €. Chaque mois, la dette augmente de 1 %, puis on rembourse une somme fixe.", null, nombre("Quelle somme laisse la dette toujours à 10 000 € ?", 100, r`$1,01 \times 10\,000 - m = 10\,000$, donc $m = 100$ €. En payant moins, on ne rembourse jamais !`, { u: "€", i: "De combien la dette augmente-t-elle en un mois ?" }))];
export const fiche = {
  idee: "On multiplie puis on ajoute, toujours pareil. L'écart avec le point fixe est une suite géométrique.",
  cours: [["Forme", "$u_{n+1} = a\\,u_n + b$"], ["Point fixe", r`Le nombre $\ell$ tel que $\ell = a\ell + b$.`], ["Suite auxiliaire", r`$v_n = u_n - \ell$ est géométrique de raison $a$.`], ["Convergence monotone", "Croissante et majorée, ou décroissante et minorée : elle converge."]],
  methodes: [["Trouver la formule de $u_n$", [r`Résous $x = ax + b$ pour trouver le point fixe $\ell$.`, r`Pose $v_n = u_n - \ell$ et montre que $v_{n+1} = a\,v_n$.`, r`Écris $v_n = v_0 \times a^n$, avec $v_0 = u_0 - \ell$.`, r`Reviens : $u_n = v_n + \ell$.`], r`$u_{n+1} = 0,5u_n + 3$, $u_0 = 1$ : $u_n = 6 - 5 \times 0,5^n$.`], [r`Trouver une limite $\ell$ quand on sait qu'elle existe`, [r`Remplace $u_n$ et $u_{n+1}$ par $\ell$.`, "Résous.", "Garde la solution compatible avec la suite."], r`$\ell = \sqrt{\ell + 2}$ donne $\ell = 2$.`]],
  pieges: [["Perdre 20 % : multiplier par 0,2.", "On multiplie par ce qui **reste** : 0,8."], ["Écrire $v_n = u_0 \\times a^n$.", r`Il faut $v_0 = u_0 - \ell$.`], ["Croire que le plafond est la limite.", "Le théorème dit qu'il y a une limite, pas laquelle."]],
  test: [["Point fixe de $u_{n+1} = 0,5u_n + 10$ ?", "20"], ["Augmenter de 3 % puis retirer 50 : quelle suite ?", "$u_{n+1} = 1,03u_n - 50$"], ["Croissante et majorée par 7 : la limite est-elle 7 ?", "Pas forcément. Elle existe et vaut au plus 7."]],
};
export const cartes = [
  formule("Point fixe de $u_{n+1} = au_n + b$", "On résout $x = ax + b$"),
  methode("Trouver la formule d'une suite $u_{n+1} = au_n + b$", [r`Je cherche le point fixe $\ell$`, r`Je pose $v_n = u_n - \ell$, géométrique de raison $a$`, r`$v_n = (u_0 - \ell) \times a^n$`, r`$u_n = v_n + \ell$`]),
  formule("Théorème de convergence monotone", "Croissante et majorée : elle converge\nDécroissante et minorée : elle converge"),
  methode(r`Trouver la limite $\ell$ d'une suite $u_{n+1} = f(u_n)$ qui converge`, [r`Je remplace $u_n$ et $u_{n+1}$ par $\ell$`, r`Je résous $\ell = f(\ell)$`, "Je garde la solution possible"]),
];
export const retenir = ["Point fixe de $u_{n+1} = au_n + b$ : on résout $x = ax + b$.", r`$v_n = u_n - \ell$ est géométrique de raison $a$, où $\ell$ est le point fixe.`, "Croissante et majorée, ou décroissante et minorée : la suite converge."];
export const labo = toile;
