import { r, E, choix, nombre, but, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { B, G, O, R, DOUX, TRAIT } from "./outils.js";
/** Arbre de 3 épreuves répétées : on allume les chemins qui ont k succès. s.k, s.p (en dixièmes) */
const epreuves = (p = {}) => ["libre", { w: 350, h: 230, init: { k: 0, p: 5 }, curseurs: { p: { nom: "Succès $p$", min: 1, max: 9, fmt: (v) => fr(v / 10) }, k: { nom: "Nombre de succès", max: 3 } }, dessine: (sc, s, x) => {
  const X = [20, 105, 190, 275], Y = (n, i) => 14 + 202 * (i + .5) / 2 ** n;
  for (let feu = 0; feu < 2; feu++) for (let i = 0; i < 8; i++) { const nb = [4, 2, 1].filter((b) => !(i & b)).length, on = nb === s.k; if (on !== !!feu) continue;
    for (let n = 1; n <= 3; n++) { const a = i >> (3 - n), e = !(a & 1); sc.seg(X[n - 1] + 9, Y(n - 1, a >> 1), X[n] - 9, Y(n, a), on ? O : TRAIT, { "stroke-width": on ? 3 : 1.5 }); sc.rond(X[n], Y(n, a), 9, e ? G : R, { opacity: on ? 1 : .35 }); sc.txt(X[n], Y(n, a) + 4, e ? "S" : "E", "#0b0d17", { "font-size": 11, "font-weight": 700 }); }
    sc.txt(312, Y(3, i) + 4, `${nb} S`, on ? O : DOUX, { "font-weight": on ? 700 : 400 }); }
  const c = [1, 3, 3, 1][s.k], q = s.p / 10; x.lire(`**${c}** chemin${c > 1 ? "s" : ""} avec ${s.k} succès : $P(X = ${s.k}) = ${c} \\times ${fr(q)}^${s.k} \\times ${fr(1 - q)}^${3 - s.k} = ${fr(c * q ** s.k * (1 - q) ** (3 - s.k), 4)}$`);
}, ...p }];

export const intro = {
  pourquoi: "Une pièce tombe trois fois de suite sur pile. Le prochain lancer a-t-il plus de chances de donner face ? Non : la pièce n'a pas de mémoire. On dit que les lancers sont **indépendants**.",
  savoir: ["reconnaître et prouver que deux événements sont indépendants ;", "calculer quand on répète la même épreuve ;", "calculer la probabilité d'« au moins un »."],
  avant: ["$P_A(B)$ : la probabilité de $B$ sachant $A$.", "Sur un arbre, on multiplie le long d'un chemin et on additionne les chemins.", r`$P(\bar A) = 1 - P(A)$`],
};
export const etapes = [
  ...partie("1. Quand l'un ne change rien à l'autre", [
    { titre: "Règle l'arbre", ...E("Sur cet arbre, $B$ n'a pas la même probabilité selon que $A$ est arrivé ou non : savoir $A$ change nos chances. Et si ça ne changeait **rien** ?", ["arbre", {}], but("Règle l'arbre pour que $B$ ait la même probabilité dans les deux cas.", (s) => s.b === s.c, { b: 50, c: 50 }, "Que $A$ soit arrivé ou non, on a autant de chances d'avoir $B$. Savoir $A$ n'apporte aucune information.")) },
    cours("Événements indépendants", r`$A$ et $B$ sont **indépendants** quand savoir que $A$ est arrivé ne change pas la probabilité de $B$ : $P_A(B) = P(B)$.` + "\n\nLa règle du chemin devient alors plus simple :\n\n" + r`$$P(A \cap B) = P(A) \times P(B)$$` + "\n\n" + r`Rappel : $\cap$ se lit « et ». Et cette égalité sert aussi à **prouver** l'indépendance.`),
    { titre: "À toi", ...E("$A$ et $B$ sont indépendants, $P(A) = 0,3$ et $P(B) = 0,6$.", null, nombre(r`Calcule $P(A \cap B)$.`, .18, r`$0,3 \times 0,6 = 0,18$.`, { i: "On multiplie les deux probabilités." })) },
    exemple("Prouver l'indépendance", "On lance un dé. $A$ : « obtenir un nombre pair ». $B$ : « obtenir 1 ou 2 ». Sont-ils indépendants ?", [[r`$P(A) = \dfrac{3}{6} = \dfrac{1}{2}$`, "2, 4 et 6."], [r`$P(B) = \dfrac{2}{6} = \dfrac{1}{3}$`, "1 et 2."], [r`$P(A) \times P(B) = \dfrac{1}{6}$`, "On calcule le produit d'un côté."], [r`$P(A \cap B) = \dfrac{1}{6}$`, "De l'autre côté : pair **et** (1 ou 2), il n'y a que le 2."], ["C'est égal : ils sont indépendants", "Si les deux nombres étaient différents, ils ne le seraient pas."]]),
    { titre: "À toi", ...E("On lance un dé. $A$ : « pair ». $B$ : « 4, 5 ou 6 ».", null, pas("Sont-ils indépendants ?", [[r`$P(A) \times P(B)$`, [[r`$\dfrac{1}{2} \times \dfrac{1}{2} = \dfrac{1}{4}$`, true], [r`$\dfrac{1}{2} + \dfrac{1}{2} = 1$`, false, "On multiplie."]], "Calcule le produit."], [r`$P(A \cap B)$`, [[r`4 et 6 : $\dfrac{2}{6} = \dfrac{1}{3}$`, true], [r`2, 4, 5, 6 : $\dfrac{4}{6}$`, false, "Il faut pair **et** au moins 4, les deux à la fois."]], "Calcule l'intersection."], [r`$\dfrac{1}{4}$ et $\dfrac{1}{3}$`, [["Différents : pas indépendants", true], ["Proches : indépendants", false, "Il faut une égalité exacte."]], "Conclus."]], "Non, ils ne sont pas indépendants.", "")) },
    { titre: "Un piège de vocabulaire", ...E("**Incompatibles** veut dire « jamais ensemble » : par exemple, faire 1 et faire 6 avec un seul dé.", null, choix("Des événements incompatibles (et possibles) sont-ils indépendants ?", ["Non, jamais", "Oui, toujours", "Ça dépend"], 0, "Si le dé a fait 1, on est **certain** qu'il n'a pas fait 6 : savoir l'un renseigne énormément sur l'autre.")) },
  ]),
  ...partie("2. Recommencer la même épreuve", [
    { titre: "Trois tirs", ...E("Un joueur tire trois fois. À chaque tir : succès (S) ou échec (E), sans que les tirs s'influencent. Change le **nombre de succès** et regarde les chemins s'allumer.", epreuves(), nombre("Combien de chemins donnent exactement 2 succès ?", 3, "SSE, SES et ESS : l'échec peut être au 3e, au 2e ou au 1er tir.", { i: "Mets « Nombre de succès » sur 2." })) },
    exemple("Calculer avec les chemins", "Le joueur réussit avec une probabilité de $0,6$. Quelle est la probabilité d'avoir exactement 2 succès sur 3 tirs ?", [[r`Chemin SSE : $0,6 \times 0,6 \times 0,4 = 0,144$`, "Le long d'un chemin, on multiplie. L'échec a pour probabilité $1 - 0,6 = 0,4$."], ["SES et ESS valent aussi $0,144$", "Ce sont les mêmes nombres dans un autre ordre."], [r`$3 \times 0,144 = 0,432$`, "On additionne les trois chemins."]]),
    { titre: "Sur la figure", ...E("", epreuves(), but("Retrouve ce calcul : succès de probabilité $0,6$, exactement 2 succès.", (s) => s.p === 6 && s.k === 2, { p: 6, k: 2 }, r`$3 \times 0,6^2 \times 0,4 = 0,432$ : le nombre de chemins, fois la probabilité d'un chemin.`, "Règle $p$ sur $0,6$ et le nombre de succès sur 2.")) },
    { titre: "À toi", ...E("Une autre joueuse réussit avec une probabilité de $0,5$.", null, nombre("Quelle est la probabilité qu'elle réussisse ses 3 tirs ?", .125, r`Un seul chemin, SSS : $0,5 \times 0,5 \times 0,5 = 0,125$.`, { i: "Un seul chemin : SSS." })) },
  ]),
  ...partie("3. Au moins un", [
    cours("Passer par le contraire", "« Au moins un succès » veut dire un, deux, trois… ça fait beaucoup de cas.\n\nLe contraire est bien plus simple : **aucun succès**. Un seul chemin.\n\n" + r`$$P(\text{au moins un}) = 1 - P(\text{aucun})$$`),
    { titre: "À toi", ...E("", null, pas("On lance 4 fois une pièce. Quelle est la probabilité d'avoir **au moins un** pile ?", [["Contraire de « au moins un pile »", [["Aucun pile", true], ["Un seul pile", false, "« Un seul » fait partie de « au moins un »."], ["Quatre piles", false, "Ça compte aussi comme au moins un."]], "Quel est l'événement contraire ?"], ["$P(\\text{aucun pile})$", [[r`$0,5^4 = 0,0625$`, true], [r`$4 \times 0,5 = 2$`, false, "Une probabilité ne dépasse jamais 1."]], "Quatre faces de suite : calcule."]], "$1 - 0,0625 = 0,9375$", "")) },
    { titre: "Attention à la remise", ...E("Pour utiliser tout ça, il faut que chaque épreuve soit indépendante des autres.", null, tri("Peut-on considérer les épreuves comme indépendantes ?", ["Oui", "Non"], [["Lancer deux fois un dé", 0], ["Tirer 2 cartes sans remettre la première", 1], ["Tirer 2 boules en remettant la première", 0], ["Pluie aujourd'hui, pluie demain", 1]], "Sans remise, le premier tirage modifie ce qui reste pour le deuxième.")) },
  ]),
];
export const defi = [E("**Défi.** Un élève répond au hasard à 3 questions, avec 4 choix pour chacune.", null, choix("Quelle est la probabilité d'avoir au moins une bonne réponse ?", [r`$1 - \left(\dfrac{3}{4}\right)^3 \approx 0,58$`, r`$\dfrac{3}{4} = 0,75$`, r`$\left(\dfrac{1}{4}\right)^3 \approx 0,02$`, r`$1 - \left(\dfrac{1}{4}\right)^3 \approx 0,98$`], 0, r`Aucune bonne réponse : $\left(\dfrac{3}{4}\right)^3 = \dfrac{27}{64} \approx 0,42$. Le contraire : environ $0,58$.`, { 1: r`On n'additionne pas $\dfrac{1}{4}$ trois fois : avec 5 questions, on dépasserait 1.` }))];
export const fiche = {
  idee: "Deux événements sont indépendants quand savoir l'un ne change rien aux chances de l'autre. On peut alors multiplier leurs probabilités.",
  cours: [["Indépendance", r`$A$ et $B$ sont indépendants exactement quand $P(A \cap B) = P(A) \times P(B)$, c'est-à-dire $P_A(B) = P(B)$.`], ["Épreuves répétées", "Probabilité d'un chemin : on multiplie. Puis on multiplie par le nombre de chemins."], ["Au moins un", r`$P(\text{au moins un}) = 1 - P(\text{aucun})$`]],
  methodes: [["Savoir si deux événements sont indépendants", [r`Calcule $P(A) \times P(B)$.`, r`Calcule $P(A \cap B)$ à part.`, "Compare : égaux, ils sont indépendants ; différents, ils ne le sont pas."], r`Dé, « pair » et « 1 ou 2 » : $\dfrac{1}{2} \times \dfrac{1}{3} = \dfrac{1}{6}$ et $P(\{2\}) = \dfrac{1}{6}$. Indépendants.`],
    ["Exactement $k$ succès sur 3 épreuves", ["Écris un chemin qui convient.", "Calcule sa probabilité.", "Compte les chemins et multiplie."], r`2 succès, $p = 0,6$ : $3 \times 0,6^2 \times 0,4 = 0,432$.`]],
  pieges: [["Confondre indépendants et incompatibles.", "Incompatibles : jamais ensemble. C'est même le contraire de « sans influence »."], ["Se fier à l'intuition.", "On calcule les deux nombres et on compare."], ["« Au moins un » = « exactement un ».", "Au moins un, c'est un, ou deux, ou trois…"]],
  test: [["$P(A) = 0,5$, $P(B) = 0,4$ et $P(A \\cap B) = 0,2$ : indépendants ?", r`$0,5 \times 0,4 = 0,2$ : oui.`], ["Trois lancers d'une pièce : probabilité d'aucun pile ?", "$0,5^3 = 0,125$"], ["Et d'au moins un pile ?", "$1 - 0,125 = 0,875$"]],
};
export const cartes = [
  formule("Quand $A$ et $B$ sont-ils indépendants ?", r`Quand $P(A \cap B) = P(A) \times P(B)$`),
  formule(r`Si $A$ et $B$ sont indépendants, que vaut $P_A(B)$ ?`, "$P(B)$ : savoir $A$ ne change rien"),
  formule("Probabilité d'avoir au moins un succès", r`$1 - P(\text{aucun succès})$`),
  methode("Savoir si deux événements sont indépendants", [r`Je calcule $P(A) \times P(B)$`, r`Je calcule $P(A \cap B)$ à part`, "Égaux : indépendants. Différents : non"]),
  methode("Exactement 2 succès sur 3 épreuves indépendantes", ["J'écris un chemin : SSE", "Je multiplie les probabilités du chemin", "Il y a 3 chemins : je multiplie par 3"]),
  formule("Indépendants ou incompatibles ?", "Indépendants : l'un n'influence pas l'autre\nIncompatibles : jamais ensemble"),
];
export const retenir = [r`Indépendants : $P(A \cap B) = P(A) \times P(B)$.`, "Épreuves répétées : nombre de chemins fois probabilité d'un chemin.", r`$P(\text{au moins un}) = 1 - P(\text{aucun})$`];
export const labo = epreuves({ init: { k: 2, p: 6 } });
