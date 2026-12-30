import { r, E, choix, nombre, but, tri, partie, cours, formule, methode } from "../dsl.js";
import { B } from "./outils.js";
const pop = { ab: 15, a: 45, b: 10, r: 30, nomA: "femmes", nomB: "cadres", A: "F", B: "C" };

export const intro = {
  pourquoi: "Il pleut rarement. Mais **si** le ciel est noir, la probabilité de pluie n'est plus la même. Une information change tout. La probabilité conditionnelle, c'est la probabilité quand on sait déjà quelque chose.",
  savoir: [r`comprendre $P_A(B)$ ;`, "la calculer dans un groupe ;", "utiliser un arbre."],
  avant: [r`$P(A) = \dfrac{\text{favorables}}{\text{possibles}}$`, r`$A \cap B$ se lit « A et B ». $\overline{A}$ est le contraire de $A$.`],
};
export const etapes = [
  ...partie("1. Changer de groupe", [
    { titre: "Une entreprise", ...E("100 salariés, un point par personne. Point bleu : une femme ($F$). Cerclé d'orange : un cadre ($C$), c'est-à-dire un responsable. Touche les boutons pour n'éclairer qu'une partie des gens.", ["population", { ...pop, lecture: () => "Chaque point est une personne." }], nombre("Combien y a-t-il de femmes en tout ?", 60, "15 femmes cadres et 45 autres femmes : 60.", { i: "Éclaire seulement les femmes." })) },
    { titre: "Tout le monde", ...E(r`On choisit une personne au hasard parmi les **100**. $P(F \cap C)$ est la probabilité que ce soit une femme **et** un cadre.`, ["population", { ...pop, lecture: () => "100 points au total" }], nombre(r`Calcule $P(F \cap C)$.`, .15, "15 femmes cadres sur 100 salariés : $0,15$.", { i: "Compte les points bleus cerclés d'orange, et divise par 100." })) },
    { titre: "Seulement les femmes", ...E("On te dit : « la personne choisie est une femme ». Les autres n'existent plus. La probabilité que ce soit un cadre se note $P_F(C)$ : « probabilité de C **sachant** F ».", ["population", pop], but("Éclaire le groupe qui reste.", (s) => s.filtre === "A", { filtre: "A" }, r`Il reste 60 femmes, dont 15 cadres : $P_F(C) = \dfrac{15}{60} = 0,25$. On ne divise plus par 100, mais par 60.`)) },
    { titre: "Dans l'autre sens", ...E("Cette fois, on sait que la personne est un cadre. On cherche $P_C(F)$ : la probabilité que ce soit une femme.", ["population", pop], but("Éclaire le bon groupe.", (s) => s.filtre === "B", { filtre: "B" }, r`$\dfrac{15}{25} = 0,6$. Alors que $P_F(C) = 0,25$. **L'ordre compte.**`)) },
    { titre: "Bien lire la phrase", ...E("La petite lettre en bas est **ce qu'on sait déjà**. Dans une phrase, elle suit « parmi », « sachant que » ou « si ».", null, tri("Quelle probabilité cherche-t-on ?", [r`$P(F \cap C)$`, "$P_F(C)$", "$P_C(F)$"], [["Parmi les femmes, la part de cadres", 1], ["Parmi les cadres, la part de femmes", 2], ["La part de femmes cadres dans l'entreprise", 0], ["On sait que c'est une femme : est-elle cadre ?", 1]], "Demande-toi toujours : parmi qui ?")) },
  ]),
  ...partie("2. La formule", [
    cours("Avec des probabilités", "On a divisé les femmes cadres par toutes les femmes. Avec des probabilités, c'est pareil :\n\n" + r`$$P_A(B) = \dfrac{P(A \cap B)}{P(A)}$$` + "\n\nEn haut : les deux à la fois. En bas : ce qu'on sait déjà.\n\n" + r`Vérifions : $P_F(C) = \dfrac{0,15}{0,60} = 0,25$.`),
    { titre: "À toi", ...E("", null, nombre(r`$P(A) = 0,5$ et $P(A \cap B) = 0,2$. Calcule $P_A(B)$.`, .4, r`$\dfrac{0,2}{0,5} = 0,4$.`, { i: "On sait déjà $A$ : on divise par $P(A)$." })) },
  ]),
  ...partie("3. L'arbre", [
    { titre: "Deux étages", ...E("Premier étage : $A$ ou son contraire. Deuxième étage : $B$ ou son contraire, **en sachant** ce qui s'est passé au premier. Change les réglages et touche le bout d'un chemin.", ["arbre", {}], choix("Que vaut la somme des deux branches qui partent d'un même point ?", ["Toujours 1", "Ça dépend", "0,5"], 0, "À chaque point, soit ça arrive, soit ça n'arrive pas. À eux deux, ils font 1.")) },
    { titre: "Le long d'un chemin", ...E("Suivre un chemin, c'est avoir $A$ **et** $B$. On **multiplie** les branches.", ["arbre", { init: { a: 40, b: 80, c: 30 }, fixe: true }], but(r`Affiche le chemin qui donne $P(A \cap B)$.`, (s) => s.ch === "AB", { ch: "AB" }, r`$P(A) \times P_A(B) = 0,4 \times 0,8 = 0,32$. Parmi les 40 %, on garde 80 % : c'est la « part d'une part ».`)) },
    { titre: "Tous les chemins", ...E("Deux chemins mènent à $B$ : en passant par $A$, ou sans passer par $A$. On **additionne** les résultats.", ["arbre", { init: { a: 40, b: 80, c: 30 }, fixe: true }], nombre("Avec cet arbre, calcule $P(B)$.", .5, r`$0,4 \times 0,8 + 0,6 \times 0,3 = 0,32 + 0,18 = 0,5$.`, { i: "Calcule chaque chemin qui finit par $B$, puis additionne." })) },
    { titre: "Remplir un arbre", ...E(r`$P(A) = 0,6$ et $P(A \cap \overline{B}) = 0,06$.`, ["arbre", { init: { a: 50, b: 50, c: 50 } }], but("Règle l'arbre pour qu'il corresponde.", (s) => s.a === 60 && s.b === 90, { a: 60, b: 90, ch: "AB̄" }, r`$0,6 \times P_A(\overline{B}) = 0,06$, donc $P_A(\overline{B}) = 0,1$ et $P_A(B) = 0,9$.`, "Commence par $P(A) = 0,6$. Quel nombre, multiplié par 0,6, donne 0,06 ?")) },
  ]),
];
export const defi = [E("**Défi.** Une maladie touche 1 personne sur 100. Un test la détecte à coup sûr, mais il se trompe aussi sur 9 personnes saines pour 99.", ["population", { ab: 1, a: 0, b: 9, r: 90, nomA: "malades", nomB: "positifs", A: "M", B: "T" }], choix("Ton test est positif. Quelle est la probabilité que tu sois malade ?", ["10 %", "100 %", "91 %", "1 %"], 0, r`Éclaire les positifs : ils sont 10, dont **un seul** malade. $P_T(M) = \dfrac{1}{10}$.`, { 1: "Le test détecte tous les malades, mais tous les positifs ne sont pas malades." }))];
export const fiche = {
  idee: r`$P_A(B)$ : la probabilité de $B$ quand on sait déjà que $A$ est arrivé. On ne regarde plus que le groupe $A$.`,
  cours: [["Formule", r`$$P_A(B) = \dfrac{P(A \cap B)}{P(A)}$$`], ["Arbre", "Les branches d'un même point font 1. On multiplie le long d'un chemin. On additionne les chemins."], ["Probabilités totales", r`$P(B) = P(A) \times P_A(B) + P(\overline{A}) \times P_{\overline{A}}(B)$ : les deux chemins qui mènent à $B$.`]],
  methodes: [["Résoudre avec un arbre", ["Place au premier étage ce que l'énoncé donne en premier.", "Complète pour que chaque paire de branches fasse 1.", "« Et » : multiplie. « En tout » : additionne les chemins."], r`$0,4 \times 0,8 + 0,6 \times 0,3 = 0,5$`]],
  pieges: [[r`Confondre $P_A(B)$ et $P_B(A)$.`, "La lettre du bas est ce qu'on sait."], [r`Confondre $P_A(B)$ et $P(A \cap B)$.`, "« Parmi les femmes » n'est pas « femme et cadre parmi tout le monde »."], ["Additionner le long d'un chemin.", "Le long d'un chemin, on multiplie."]],
  test: [["20 filles dont 5 gauchères : probabilité d'être gauchère sachant fille ?", r`$\dfrac{5}{20} = 0,25$`], [r`$P(A) = 0,3$ et $P_A(B) = 0,5$ : $P(A \cap B)$ ?`, "$0,3 \\times 0,5 = 0,15$"], [r`$P_A(B) = 0,7$ : $P_A(\overline{B})$ ?`, "0,3"]],
};
export const cartes = [
  formule("$P_A(B) =$ ?", r`$\dfrac{P(A \cap B)}{P(A)}$`),
  formule("Comment lit-on $P_A(B)$ ?", "Probabilité de B sachant A : on ne regarde que le groupe A"),
  formule("Dans un arbre, quand multiplie-t-on ? Quand additionne-t-on ?", "Le long d'un chemin : on multiplie\nEntre plusieurs chemins : on additionne"),
  formule("Somme des branches qui partent d'un même point", "1"),
  methode("Calculer $P(B)$ avec un arbre", ["Je repère tous les chemins qui finissent par $B$", "Je multiplie le long de chacun", "J'additionne"]),
];
export const retenir = [r`$P_A(B) = \dfrac{P(A \cap B)}{P(A)}$ : la lettre du bas est ce qu'on sait déjà.`, "Arbre : on multiplie le long d'un chemin, on additionne les chemins.", r`En général, $P_A(B) \neq P_B(A)$.`];
export const labo = ["arbre", {}];
