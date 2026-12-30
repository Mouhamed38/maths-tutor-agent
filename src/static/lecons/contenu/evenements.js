import { r, E, choix, nombre, but, memes, partie, exemple, cours, formule, methode } from "../dsl.js";
import { B, venn } from "./outils.js";


const de = ["1", "2", "3", "4", "5", "6"], z = (s, l) => memes(s.z, l);
const des = (p = {}) => venn({ el: { A: ["2"], AB: ["4", "6"], B: ["5"], 0: ["1", "3"] }, lecture: (s) => { const n = { A: 1, AB: 2, B: 1, 0: 2 }, k = s.z.reduce((a, q) => a + n[q], 0); return `**${k}** issue${k > 1 ? "s" : ""} allumée${k > 1 ? "s" : ""} sur 6 : $\\dfrac{${k}}{6}$`; }, ...p });
const classe = (p = {}) => venn({ nA: "Sport", nB: "Musique", el: { A: 11, AB: 4, B: 6, 0: ["9"] }, lecture: (s) => { const n = { A: 11, AB: 4, B: 6, 0: 9 }, k = s.z.reduce((a, q) => a + n[q], 0); return `**${k}** élèves sur 30`; }, ...p });

export const intro = {
  pourquoi: "« Tirer un cœur ou un roi. » « Ni sportif, ni musicien. » Les petits mots **et**, **ou**, **ne pas** changent tout dans un calcul de probabilité. On va les voir sur un dessin avant de les calculer.",
  savoir: ["utiliser les mots intersection, réunion et contraire ;", "calculer avec la formule de la réunion ;", "dénombrer avec un tableau ou un arbre."],
  avant: [r`$P(A) = \dfrac{\text{nombre de cas favorables}}{\text{nombre de cas possibles}}$ quand toutes les issues ont la même chance.`, "Une probabilité est entre 0 et 1."],
};
export const etapes = [
  ...partie("1. Les mots", [
    { titre: "Construire un événement", ...E("On lance un dé. Chaque résultat possible s'appelle une **issue**. L'ensemble des issues, $\\{1\\,;2\\,;3\\,;4\\,;5\\,;6\\}$, s'appelle l'**univers** et se note $\\Omega$ (« oméga »).", ["issues", { issues: de }], but("Construis l'événement « obtenir au moins 5 ».", (s) => memes(s.sel, [4, 5]), { sel: [4, 5] }, r`« Au moins 5 » : 5 ou plus. Un **événement** est un ensemble d'issues. Ici, $P = \dfrac{2}{6} = \dfrac{1}{3}$.`)) },
  ]),
  ...partie("2. Et, ou, contraire", [
    { titre: "Les deux à la fois", ...E("$A$ : « le résultat est pair ». $B$ : « le résultat est au moins 4 ». Les numéros sont rangés dans le dessin.", des(), but("Allume les issues qui sont dans $A$ **et** dans $B$.", (s) => z(s, ["AB"]), { z: ["AB"] }, r`4 et 6 sont pairs et au moins égaux à 4. C'est l'**intersection**, notée $A \cap B$ : « A inter B ».`)) },
    { titre: "L'un ou l'autre", ...E("En maths, « ou » veut dire : au moins l'un des deux. Les deux à la fois, ça compte aussi.", des(), but("Allume les issues qui sont dans $A$ **ou** dans $B$.", (s) => z(s, ["A", "AB", "B"]), { z: ["A", "AB", "B"] }, r`2, 4, 5 et 6. C'est la **réunion**, notée $A \cup B$ : « A union B ». Donc $P(A \cup B) = \dfrac{4}{6}$.`, "N'oublie pas la zone du milieu.")) },
    { titre: "Tout le reste", ...E(r`Le **contraire** de $A$ se note $\overline{A}$ et se lit « A barre ».`, des(), but(r`Allume $\overline{A}$, le contraire de $A$.`, (s) => z(s, ["B", "0"]), { z: ["B", "0"] }, r`Tout ce qui n'est pas dans $A$ : 1, 3 et 5. $P(\overline{A}) = 1 - P(A)$.`, "Il y a une partie de B, et ce qui est en dehors des deux cercles.")) },
    cours("Quand il n'y a rien au milieu", r`Deux événements sont **incompatibles** quand ils ne peuvent pas arriver en même temps : $A \cap B$ est vide.` + "\n\nAvec un dé : « obtenir 1 » et « obtenir un nombre pair »."),
  ]),
  ...partie("3. La formule", [
    { titre: "Une classe de 30", ...E("15 élèves font du sport, 10 font de la musique, et 4 font les deux.", classe(), but("Allume tous ceux qui font **au moins une** des deux activités.", (s) => z(s, ["A", "AB", "B"]), { z: ["A", "AB", "B"] }, "Il y en a 21. Et pas $15 + 10 = 25$ : les 4 du milieu auraient été comptés **deux fois**.")) },
    cours("Ne pas compter deux fois", r`$$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$` + "\n\nOn additionne, puis on enlève une fois le milieu, qui a été compté deux fois.\n\n" + r`Vérifions : $\dfrac{15}{30} + \dfrac{10}{30} - \dfrac{4}{30} = \dfrac{21}{30}$.` + "\n\nSi les événements sont incompatibles, il n'y a rien à enlever."),
    exemple("Avec des cartes", "On tire une carte dans un jeu de 32. $A$ : « un cœur ». $B$ : « un roi ».", [[r`$P(A) = \dfrac{8}{32}$ et $P(B) = \dfrac{4}{32}$`, "8 cœurs, 4 rois."], [r`$P(A \cap B) = \dfrac{1}{32}$`, "Une seule carte est les deux : le roi de cœur."], [r`$P(A \cup B) = \dfrac{8 + 4 - 1}{32} = \dfrac{11}{32}$`, "On enlève le roi de cœur, compté deux fois."]]),
    { titre: "À toi", ...E("$P(A) = 0,5$, $P(B) = 0,4$ et $P(A \\cap B) = 0,2$.", null, nombre(r`Calcule $P(A \cup B)$.`, .7, "$0,5 + 0,4 - 0,2 = 0,7$.", { i: "On additionne, puis on enlève le milieu." })) },
    { titre: "Dans l'autre sens", ...E(r`$P(A) = 0,6$, $P(B) = 0,3$ et $P(A \cup B) = 0,8$.`, null, nombre(r`Calcule $P(A \cap B)$.`, .1, r`$0,8 = 0,6 + 0,3 - P(A \cap B)$, donc $P(A \cap B) = 0,9 - 0,8 = 0,1$.`)) },
  ]),
  ...partie("4. Compter sans rien oublier", [
    { titre: "Deux dés", ...E("Un tableau à double entrée montre toutes les issues : premier dé, puis second dé.", ["issues", { issues: Array.from({ length: 36 }, (_, i) => `${Math.floor(i / 6) + 1}·${(i % 6) + 1}`), cols: 6 }], but("Sélectionne tous les **doubles**.", (s) => s.sel.length === 6 && s.sel.every((i) => i % 7 === 0), { sel: [0, 7, 14, 21, 28, 35] }, r`6 doubles sur 36 issues : $\dfrac{1}{6}$.`)) },
    { titre: "Au moins une fois", ...E("On lance une pièce deux fois. Les issues : PP, PF, FP, FF.", null, choix("Quelle est la probabilité d'avoir **au moins un** pile ?", [r`$\dfrac{3}{4}$`, r`$\dfrac{1}{2}$`, r`$\dfrac{1}{4}$`], 0, r`Le contraire de « au moins un pile », c'est « aucun pile » : FF. Donc $1 - \dfrac{1}{4} = \dfrac{3}{4}$. Pour « au moins un », pense au contraire !`)) },
  ]),
];
export const defi = [E(r`**Défi.** $P(A) = 0,45$, $P(B) = 0,35$, et $A$ et $B$ sont incompatibles.`, null, nombre("Quelle est la probabilité que ni $A$ ni $B$ n'arrive ?", .2, r`$P(A \cup B) = 0,45 + 0,35 = 0,8$. « Ni l'un ni l'autre » est le contraire : $1 - 0,8 = 0,2$.`, { i: "C'est le contraire de « A ou B »." }))];
export const fiche = {
  idee: "« Et » : le milieu. « Ou » : tout ce qui est dans l'un ou dans l'autre. « Contraire » : tout le reste.",
  cours: [["Intersection", r`$A \cap B$ : $A$ et $B$ à la fois.`], ["Réunion", r`$A \cup B$ : $A$ ou $B$, ou les deux.`], ["Formule", r`$$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$`], ["Contraire", r`$P(\overline{A}) = 1 - P(A)$`], ["Incompatibles", r`$A \cap B$ est vide : $P(A \cup B) = P(A) + P(B)$`]],
  methodes: [["Calculer la probabilité de « A ou B »", ["Calcule $P(A)$ et $P(B)$.", "Cherche ce qui est dans les deux.", "Additionne, puis enlève le milieu."], r`Cœur ou roi : $\dfrac{8 + 4 - 1}{32}$`], ["« Au moins un »", ["Cherche le contraire : « aucun ».", "Calcule sa probabilité.", "Fais 1 moins ce nombre."], r`Au moins un pile en 2 lancers : $1 - \dfrac{1}{4} = \dfrac{3}{4}$`]],
  pieges: [["Oublier d'enlever l'intersection.", "Le milieu est compté deux fois."], ["Croire que « ou » exclut les deux à la fois.", "En maths, « ou » les accepte."], ["Le contraire de « au moins un » serait « au plus un ».", "C'est « aucun »."]],
  test: [["$P(A) = 0,3$ : probabilité du contraire ?", "0,7"], [r`Dé : $A$ « pair », $B$ « inférieur ou égal à 2 ». $A \cap B$ ?`, r`$\{2\}$`], ["$P(A) = 0,5$, $P(B) = 0,3$, incompatibles : réunion ?", "0,8"]],
};
export const cartes = [
  formule(r`$P(A \cup B) =$ ?`, r`$P(A) + P(B) - P(A \cap B)$`),
  formule(r`Que veulent dire $A \cap B$ et $A \cup B$ ?`, r`$A \cap B$ : A et B` + "\n" + r`$A \cup B$ : A ou B, ou les deux`),
  formule(r`$P(\overline{A}) =$ ?`, "$1 - P(A)$"),
  formule("Que veut dire « événements incompatibles » ?", "Ils ne peuvent pas arriver en même temps"),
  methode("Calculer la probabilité de « au moins un »", ["Je prends le contraire : « aucun »", "Je calcule sa probabilité", "Je fais 1 moins ce nombre"]),
];
export const retenir = [r`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$`, r`$P(\overline{A}) = 1 - P(A)$`, "« Au moins un » : pense au contraire, « aucun »."];
export const labo = des();
