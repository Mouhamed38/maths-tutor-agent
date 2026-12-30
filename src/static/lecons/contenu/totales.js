import { r, E, choix, nombre, but, tri, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { B } from "./outils.js";
const arbre = ["arbre", {}], fixe = ["arbre", { fixe: true }];
const test = ["population", { ab: 9, a: 1, b: 18, r: 72, A: "M", B: "T", nomA: "les malades", nomB: "les tests positifs" }];

export const intro = {
  pourquoi: "Ton test médical est positif. Quelle est la probabilité que tu sois vraiment malade ? La réponse surprend presque tout le monde, même des médecins. Tu vas apprendre à la calculer.",
  savoir: ["comprendre une probabilité « sachant que » ;", "lire et compléter un arbre ;", "calculer une probabilité en additionnant plusieurs chemins."],
  avant: ["Une probabilité est un nombre entre 0 et 1.", r`$P(\bar A) = 1 - P(A)$, où $\bar A$ est le contraire de $A$ : « $A$ n'arrive pas ».`],
};
export const etapes = [
  ...partie("1. Sachant que", [
    { titre: "Changer de groupe", ...E("Voici 100 personnes. Certaines sont malades, certaines ont un test positif. Utilise les boutons pour ne garder qu'un groupe.", test, nombre("Ne garde que les malades. Combien y en a-t-il ?", 10, "9 malades testés positifs et 1 malade que le test n'a pas vu : 10 malades.")) },
    E("Garde toujours les malades affichés : c'est maintenant notre groupe de référence.", test, nombre("**Parmi les malades**, quelle est la probabilité d'avoir un test positif ?", .9, r`9 sur 10 : $\dfrac{9}{10} = 0,9$. On ne divise plus par 100, car on ne regarde que les malades.`, { i: "9 personnes, sur un groupe de 10." })),
    cours("Probabilité conditionnelle", r`Quand on sait déjà que $A$ est arrivé, on ne regarde plus que les cas où $A$ est vrai. On parle de probabilité de $B$ **sachant** $A$, et on la note` + "\n\n$$P_A(B)$$\n\n" + "Le petit $A$ en bas indique le groupe que l'on regarde. Ici, avec $M$ : « malade » et $T$ : « test positif », on a trouvé $P_M(T) = 0,9$."),
    { titre: "Dans l'autre sens", ...E("Change de groupe : garde seulement les **tests positifs**.", test, choix("Un test est positif. Quelle est la probabilité que la personne soit malade ?", [r`$\dfrac{9}{27}$, soit une chance sur 3`, r`$\dfrac{9}{10}$`, r`$\dfrac{9}{100}$`], 0, r`27 tests positifs, mais seulement 9 malades : $P_T(M) = \dfrac{1}{3}$. Les bien portants sont si nombreux que même peu d'erreurs font beaucoup de faux positifs.`, { 1: "Ça, c'est la probabilité d'un test positif **parmi les malades**.", 2: "On ne regarde plus les 100 personnes, seulement les tests positifs." })) },
    { titre: "Ne pas confondre", ...E("$P_M(T)$ et $P_T(M)$ sont deux nombres différents. Le petit indice dit quel groupe on regarde.", null, paires("Associe.", [["$P_M(T)$", "Parmi les malades, la part de tests positifs"], ["$P_T(M)$", "Parmi les tests positifs, la part de malades"], [r`$P(M \cap T)$`, "Parmi tout le monde, la part de malades testés positifs"]], r`Le symbole $\cap$ se lit « et » : les deux à la fois.`)) },
  ]),
  ...partie("2. L'arbre", [
    cours("Lire un arbre", r`On range les informations sur un arbre. D'abord $A$ ou $\bar A$ (son contraire), puis $B$ ou $\bar B$.` + "\n\nSur les branches de gauche, on lit $P(A)$. Sur les branches de droite, on lit des probabilités **sachant** ce qui précède : $P_A(B)$.\n\nLes branches qui partent d'un même point ont une somme égale à 1.", fixe),
    { titre: "Le long d'un chemin", ...E("Sur 100 personnes, 40 passent par $A$. Parmi elles, 80 % passent ensuite par $B$ : cela fait 32 personnes. On a **multiplié** : $0,4 \\times 0,8 = 0,32$. Touche les bouts de chemin.", fixe, but("Touche le chemin dont la probabilité vaut $0,18$.", (s) => s.ch === "ĀB", { ch: "ĀB" }, r`$0,6 \times 0,3 = 0,18$ : c'est le chemin « pas $A$, puis $B$ ».`)) },
    cours("La règle du produit", r`Le long d'un chemin, on multiplie :` + "\n\n" + r`$$P(A \cap B) = P(A) \times P_A(B)$$` + "\n\n" + r`Et si on cherche $P_A(B)$, on divise :` + "\n\n" + r`$$P_A(B) = \dfrac{P(A \cap B)}{P(A)}$$`),
    { titre: "À toi", ...E("30 % des élèves d'un lycée font du sport. Parmi eux, 20 % font du judo.", null, nombre("On choisit un élève au hasard. Quelle est la probabilité qu'il fasse du judo ?", .06, r`$0,3 \times 0,2 = 0,06$, soit 6 élèves sur 100.`, { i: "Le long du chemin, on multiplie." })) },
    { titre: "Traduire un énoncé", ...E("Repère les mots « parmi », « si », « sachant » : ils annoncent une probabilité conditionnelle.", null, tri("70 % des clients sont des adultes ($A$). Classe chaque information.", ["$P(A)$", "$P_A(B)$", r`$P(A \cap B)$`], [["70 % des clients sont des adultes", 0], ["Parmi les adultes, 40 % achètent", 1], ["28 % des clients sont des adultes qui achètent", 2], ["Un adulte a 40 % de chances d'acheter", 1]], "$B$ : « le client achète ». Et $0,7 \\times 0,4 = 0,28$ : tout se tient.")) },
  ]),
  ...partie("3. Plusieurs chemins", [
    { titre: "Tous les chemins vers B", ...E("On peut arriver à $B$ par deux chemins. Touche-les pour lire leurs probabilités.", fixe, nombre("Combien vaut $P(B)$ au total ?", .5, r`$0,4 \times 0,8 = 0,32$ et $0,6 \times 0,3 = 0,18$. On les **additionne** : $0,32 + 0,18 = 0,5$.`, { i: "Additionne les deux chemins qui finissent par $B$." })) },
    cours("Les probabilités totales", r`$$P(B) = P(A \cap B) + P(\bar A \cap B)$$` + "\n\nÀ retenir en une phrase : **le long** d'un chemin on multiplie, **entre** les chemins on additionne."),
    { titre: "Règle l'arbre", ...E("", arbre, but("Mets $P(A)$ à $0,5$ et $P_A(B)$ à $0,9$. Puis règle la dernière probabilité pour obtenir $P(B) = 0,5$.", (s) => s.a === 50 && s.b === 90 && s.c === 10, { a: 50, b: 90, c: 10 }, r`Le premier chemin donne $0,45$. Il manque $0,05$, et $0,5 \times 0,1 = 0,05$.`, "Une fois les deux premiers réglages faits, combien manque-t-il pour arriver à $0,5$ ?")) },
  ]),
  ...partie("4. Remonter l'arbre", [
    exemple("D'où vient la pièce ?", "Une usine a deux machines. $A$ fabrique 60 % des pièces, dont 5 % ont un défaut ($D$). $B$ fabrique les 40 % restants, dont 10 % ont un défaut. On trouve une pièce avec un défaut : vient-elle de $A$ ?", [["On cherche $P_D(A)$", "On **sait** que la pièce a un défaut : $D$ est en indice."], [r`$P(A \cap D) = 0,6 \times 0,05 = 0,03$`, "Premier chemin vers $D$."], [r`$P(B \cap D) = 0,4 \times 0,1 = 0,04$`, "Deuxième chemin."], ["$P(D) = 0,03 + 0,04 = 0,07$", "On additionne les chemins."], [r`$P_D(A) = \dfrac{0,03}{0,07} \approx 0,43$`, "Parmi les pièces avec un défaut, la part de $A$."]]),
    { titre: "À toi", ...E("$A$ fabrique 70 % des pièces, dont 2 % ont un défaut. $B$ fabrique le reste, dont 5 % ont un défaut.", null, pas("La pièce a un défaut. Quelle est la probabilité qu'elle vienne de $A$ ?", [[r`$P(A \cap D)$`, [[r`$0,7 \times 0,02 = 0,014$`, true], ["$0,7 + 0,02 = 0,72$", false, "Le long d'un chemin, on multiplie."]], "Calcule-la."], [r`$P(B \cap D) = 0,3 \times 0,05 = 0,015$`, [["$P(D) = 0,014 + 0,015 = 0,029$", true], [r`$P(D) = 0,014 \times 0,015$`, false, "Deux chemins différents : on additionne."]], "Et $P(D)$ ?"], ["$P(D) = 0,029$", [[r`$P_D(A) = \dfrac{0,014}{0,029}$`, true], ["$P_D(A) = 0,02$", false, "Ça, c'est $P_A(D)$."], [r`$P_D(A) = \dfrac{0,029}{0,014}$`, false, "Une probabilité ne dépasse jamais 1."]], "Remonte à la machine."]], r`$P_D(A) \approx 0,48$`, "$A$ fabrique 70 % des pièces, mais moins de la moitié des défauts.")) },
  ]),
];
export const defi = [E(r`**Défi.** $P(A) = 0,4$, $P(B) = 0,34$ et $P_{\bar A}(B) = 0,3$.`, null, nombre("Que vaut $P_A(B)$ ?", .4, r`$0,34 = 0,4x + 0,6 \times 0,3 = 0,4x + 0,18$, donc $x = \dfrac{0,16}{0,4} = 0,4$.`, { i: "Appelle $x$ la probabilité cherchée et écris les probabilités totales." })), E("**Défi.** Un sac contient 3 dés truqués, on en choisit un au hasard. Le premier donne 6 avec probabilité $0,1$, le deuxième $0,2$, le troisième $0,6$.", null, nombre("Quelle est la probabilité d'obtenir 6 ?", .3, r`Trois chemins : $\dfrac{1}{3}(0,1 + 0,2 + 0,6) = \dfrac{0,9}{3} = 0,3$.`))];
export const fiche = {
  idee: "« Sachant $A$ » veut dire : on ne regarde plus que les cas où $A$ est arrivé. Sur un arbre, on multiplie le long d'un chemin et on additionne les chemins.",
  cours: [["Probabilité de $B$ sachant $A$", r`$$P_A(B) = \dfrac{P(A \cap B)}{P(A)}$$`], ["Le long d'un chemin", r`$$P(A \cap B) = P(A) \times P_A(B)$$`], ["Probabilités totales", r`$$P(B) = P(A) \times P_A(B) + P(\bar A) \times P_{\bar A}(B)$$`]],
  methodes: [["Faire un arbre", ["Nomme les événements : $A$, $B$.", "Première série de branches : ce que l'on connaît sans condition.", "Deuxième série : les probabilités « parmi » ou « sachant ».", "Complète pour que chaque paire de branches fasse 1."], "70 % d'adultes, 40 % d'entre eux achètent : $P(A) = 0,7$ et $P_A(B) = 0,4$."],
    ["Remonter l'arbre : calculer $P_B(A)$", [r`Calcule $P(A \cap B)$ en multipliant.`, "Calcule $P(B)$ en additionnant les chemins.", r`Divise : $P_B(A) = \dfrac{P(A \cap B)}{P(B)}$.`], r`$\dfrac{0,03}{0,03 + 0,04} \approx 0,43$`]],
  pieges: [["Confondre $P_A(B)$ et $P_B(A)$.", "L'indice est le groupe que l'on regarde."], [r`Confondre $P_A(B)$ et $P(A \cap B)$.`, "« Parmi les adultes, 40 % achètent » et « 28 % sont des adultes qui achètent » sont deux choses différentes."], ["Additionner le long d'un chemin.", "Le long, on multiplie. Entre les chemins, on additionne."]],
  test: [["$P(A) = 0,5$ et $P_A(B) = 0,3$ : $P(A \\cap B)$ ?", "$0,15$"], [r`$P(A) = 0,2$ et $P(A \cap B) = 0,05$ : $P_A(B)$ ?`, "$0,05 \\div 0,2 = 0,25$"], [r`$P(A) = 0,5$, $P_A(B) = 0,3$, $P_{\bar A}(B) = 0,1$ : $P(B)$ ?`, "$0,15 + 0,05 = 0,2$"]],
};
export const cartes = [
  formule("Que veut dire $P_A(B)$ ?", "La probabilité de $B$ sachant que $A$ est arrivé : on ne regarde que le groupe $A$"),
  formule("Formule de $P_A(B)$", r`$\dfrac{P(A \cap B)}{P(A)}$`),
  formule(r`$P(A \cap B)$ sur un arbre`, r`$P(A) \times P_A(B)$ : on multiplie le long du chemin`),
  formule("Formule des probabilités totales", r`$P(B) = P(A \cap B) + P(\bar A \cap B)$` + "\nOn additionne les chemins qui mènent à $B$"),
  methode("Calculer $P_B(A)$ avec un arbre qui commence par $A$", [r`Je calcule $P(A \cap B)$ en multipliant`, "Je calcule $P(B)$ en additionnant les chemins", r`Je divise $P(A \cap B)$ par $P(B)$`]),
];
export const retenir = [r`$P_A(B) = \dfrac{P(A \cap B)}{P(A)}$ : on ne regarde que le groupe $A$.`, "Le long d'un chemin, on multiplie. Entre les chemins, on additionne."];
export const labo = arbre;
