import { r, E, choix, nombre, but, paires, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { G, O, DOUX, TRAIT, ENCRE } from "./outils.js";


const N = [[75, 45, 120], [25, 55, 80], [100, 100, 200]], L = ["Filles", "Garçons", "Total"], K = ["Cantine", "Externe", "Total"];
const table = (p = {}) => ["libre", { w: 360, h: 170, init: { c: "", t: "tout" }, choix: "t", boutons: [["Parmi tous", "tout"], ["Parmi la ligne", "ligne"], ["Parmi la colonne", "colonne"]], dessine: (sc, s, x) => {
  const [i, j] = s.c ? [+s.c[0], +s.c[1]] : [-1, -1], base = (a, b) => i >= 0 && (s.t === "tout" ? a === 2 && b === 2 : s.t === "ligne" ? a === i && b === 2 : a === 2 && b === j);
  const zone = (a, b) => i >= 0 && (s.t === "tout" || (s.t === "ligne" ? a === i : b === j));
  K.forEach((n, b) => sc.txt(132 + 90 * b, 22, n, DOUX, { "font-weight": 700, "font-size": 13 })); L.forEach((n, a) => sc.txt(44, 62 + 44 * a, n, DOUX, { "font-weight": 700, "font-size": 13 }));
  N.forEach((l, a) => l.forEach((v, b) => { const ici = a === i && b === j, r = sc.rect(90 + 90 * b, 36 + 44 * a, 84, 40, ici ? O : zone(a, b) ? "#2a2f58" : "#181b30", { rx: 7, stroke: base(a, b) ? G : TRAIT, "stroke-width": base(a, b) ? 3 : 1 }); sc.clic(r, `${a}${b}`, () => { x.s.c = `${a}${b}`; x.touche(); }, `${L[a]}, ${K[b]} : ${v}`); sc.txt(132 + 90 * b, 62 + 44 * a, v, ici ? "#0b0d17" : ENCRE, { "font-weight": 700, "font-size": 16, "pointer-events": "none" }); }));
  if (i < 0) return x.lire("Touche une case du tableau."); const q = s.t === "tout" ? 200 : s.t === "ligne" ? N[i][2] : N[2][j];
  x.lire(`$\\dfrac{${N[i][j]}}{${q}} ${Number.isInteger(1e4 * N[i][j] / q) ? "=" : "\\approx"} ${fr(N[i][j] / q, 4)}$`);
}, ...p }];

export const intro = {
  pourquoi: "« 75 % des élèves de la cantine sont des filles. » « 62,5 % des filles mangent à la cantine. » Les deux phrases sont vraies, dans le même lycée. Elles se ressemblent, mais ne disent pas du tout la même chose. Tout est dans le « parmi ».",
  savoir: ["compléter un tableau croisé ;", "calculer des fréquences marginales et conditionnelles ;", "ne plus confondre « parmi les filles » et « parmi la cantine »."],
  avant: [r`Une fréquence, c'est $\dfrac{\text{la partie}}{\text{le tout}}$.`, "0,625, c'est 62,5 %."],
};
export const etapes = [
  ...partie("1. Croiser deux informations", [
    { titre: "Lire une case", ...E("200 élèves d'un lycée. En lignes : filles ou garçons. En colonnes : cantine ou externe (ils rentrent manger).", table(), but("Touche la case des garçons qui mangent à la cantine.", (s) => s.c === "10", { c: "10" }, "25 élèves sont à la fois des garçons **et** à la cantine. Une case, c'est le croisement d'une ligne et d'une colonne.")) },
    { titre: "Compléter", ...E("Dans chaque ligne et chaque colonne, les cases s'additionnent pour donner le total. Un club compte 50 membres, dont 30 adultes. 12 adultes et 8 enfants jouent au tennis.", null, nombre("Combien d'enfants ne jouent **pas** au tennis ?", 12, "$50 - 30 = 20$ enfants, dont 8 jouent au tennis : $20 - 8 = 12$.", { i: "Combien y a-t-il d'enfants en tout ?" })) },
  ]),
  ...partie("2. Trois sortes de fréquences", [
    { titre: "Parmi tous", ...E("La **fréquence marginale** se lit dans les **marges**, c'est-à-dire les totaux : la part des filles dans tout le lycée, par exemple.", table(), but("Affiche la fréquence des filles **parmi tous** les élèves.", (s) => s.c === "02" && s.t === "tout", { c: "02", t: "tout" }, r`$\dfrac{120}{200} = 0,6$ : 60 % des élèves sont des filles.`, "Touche le total de la ligne « Filles », avec « Parmi tous ».")) },
    { titre: "Parmi un groupe", ...E("La **fréquence conditionnelle** ne regarde qu'un groupe. « Parmi les filles » : on ne garde que la ligne des filles. Le total du groupe est entouré en vert.", table(), but("Parmi les filles, affiche la fréquence de celles qui mangent à la cantine.", (s) => s.c === "00" && s.t === "ligne", { c: "00", t: "ligne" }, r`$\dfrac{75}{120} = 0,625$ : 62,5 % des filles mangent à la cantine.`, "Touche la case filles et cantine, puis choisis le bon « parmi ».")) },
    { titre: "L'autre parmi", ...E("La même case, mais un autre groupe.", table({ init: { c: "00", t: "ligne" } }), but("Parmi les élèves de la cantine, affiche la fréquence des filles.", (s) => s.c === "00" && s.t === "colonne", { c: "00", t: "colonne" }, r`$\dfrac{75}{100} = 0,75$. Le nombre du haut est le même, 75. C'est le nombre du **bas** qui change.`)) },
    cours("Trois divisions pour une même case", "**Parmi tous** : je divise par le total général.\n\n**Parmi une ligne** : je divise par le total de la ligne.\n\n**Parmi une colonne** : je divise par le total de la colonne.\n\nCe qui suit le mot « **parmi** » donne le nombre du bas. « La part des filles **qui** mangent à la cantine » cache aussi un « parmi les filles »."),
    { titre: "Trouver le groupe", ...E("", null, paires("Sur quel total divise-t-on ?", [["Parmi les garçons, la part d'externes", "80, les garçons"], ["La part de garçons externes dans le lycée", "200, tous les élèves"], ["Parmi les externes, la part de garçons", "100, les externes"]], "Le nombre du haut est toujours 55, les garçons externes.")) },
  ]),
  ...partie("3. Comparer des groupes", [
    { titre: "Des effectifs trompeurs", ...E("45 filles externes, 55 garçons externes : presque pareil ? Mais il y a plus de filles que de garçons. Compare plutôt les fréquences.", table({ init: { c: "11", t: "ligne" } }), choix("Qui est le plus souvent externe ?", ["Les garçons, nettement", "C'est à peu près pareil", "Les filles"], 0, r`Parmi les garçons : $\dfrac{55}{80} \approx 69$ %. Parmi les filles : $\dfrac{45}{120} = 37,5$ %.`)) },
    { titre: "Un lien ?", ...E("Si la cantine n'avait aucun rapport avec le fait d'être fille ou garçon, les deux fréquences seraient proches.", null, choix("Dans un autre lycée, 40 % des filles et 41 % des garçons sont externes. Que penser ?", ["Pas de lien visible", "Les garçons sont beaucoup plus externes", "Il y a plus de garçons"], 0, "Les fréquences sont presque égales. Et elles ne disent rien du nombre de filles et de garçons.")) },
  ]),
];
export const defi = [E("**Défi.** Dans une entreprise, 40 % des employés sont des femmes. Parmi elles, 30 % travaillent à temps partiel.", null, nombre("Quel pourcentage des employés sont des femmes à temps partiel ?", 12, r`30 % **de** 40 % : $0,3 \times 0,4 = 0,12$, soit 12 % de tous les employés.`, { u: "%", i: "Imagine 100 employés." }))];
export const fiche = {
  idee: "Un tableau croisé range une population selon deux critères. Pour chaque fréquence, on se demande : **parmi qui ?**",
  cours: [["Fréquence marginale", r`$\dfrac{\text{total d'une ligne ou d'une colonne}}{\text{total général}}$`], ["Fréquence conditionnelle", r`$\dfrac{\text{effectif de la case}}{\text{total du groupe}}$. Le groupe est ce qui suit « parmi ».`], ["Fréquence de la case", r`$\dfrac{\text{effectif de la case}}{\text{total général}}$`]],
  methodes: [["Calculer une fréquence", ["Trouve le groupe : parmi qui ?", "Mets le total de ce groupe en bas.", "Mets la case qui correspond en haut."], r`Parmi 120 filles, 75 à la cantine : $\dfrac{75}{120} = 0,625$`]],
  pieges: [["Toujours diviser par le total général.", "On divise par le total du **groupe** dont on parle."], ["Inverser les deux « parmi ».", "« Parmi les filles, la cantine » n'est pas « parmi la cantine, les filles »."], ["Comparer des effectifs de groupes de tailles différentes.", "On compare des fréquences."]],
  test: [["40 élèves dont 10 gauchers : fréquence des gauchers ?", "0,25"], ["Parmi 25 filles, 5 sont gauchères : fréquence ?", "0,2, soit 20 %"], ["Où lit-on les fréquences marginales ?", "Dans les totaux, les marges."]],
};
export const cartes = [
  formule("« Parmi les filles, la part de demi-pensionnaires » : que mettre en bas de la fraction ?", "Le nombre total de filles"),
  formule("Fréquence marginale", r`$\dfrac{\text{total de la ligne ou de la colonne}}{\text{total général}}$`),
  formule("Fréquence conditionnelle", r`$\dfrac{\text{effectif de la case}}{\text{total du groupe}}$`),
  methode("Calculer une fréquence dans un tableau croisé", ["Je cherche le groupe : parmi qui ?", "Je mets son total en bas", "Je mets la case en haut"]),
];
export const retenir = ["Toujours se demander : parmi qui ?", "Le groupe donne le nombre du bas.", "Pour comparer deux groupes, on compare des fréquences."];
export const labo = table();
