import { r, E, choix, but, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";


export const intro = {
  pourquoi: "Un prix augmente de 20 %, puis baisse de 20 %. Retour au prix de départ ? Eh non. On va voir pourquoi, et comment calculer le vrai résultat sans se tromper.",
  savoir: ["enchaîner plusieurs évolutions ;", "calculer le pourcentage global ;", "traiter une évolution répétée plusieurs années."],
  avant: ["+20 % : on multiplie par $1,2$. −20 % : on multiplie par $0,8$.", "$T = CM - 1$ : un coefficient de $1,08$ correspond à +8 %."],
};
export const etapes = [
  ...partie("1. Deux évolutions à la suite", [
    { titre: "L'intuition trompe", ...E("Un prix de 100 € augmente de 20 %, puis baisse de 20 %. Règle les deux curseurs.", ["evolution", { deux: true }], but("Règle +20 % puis −20 % et regarde l'arrivée.", (s) => s.t1 === 20 && s.t2 === -20, { t1: 20, t2: -20 }, "On arrive à **96 €**. La hausse ajoute 20 % de 100 €, soit 20 €. Mais la baisse enlève 20 % de **120 €**, soit 24 €.")) },
    E("On retient de cet exemple que les pourcentages ne portent pas sur le même prix.", null, choix("Peut-on additionner les pourcentages de deux évolutions successives ?", ["Non, jamais", "Oui, toujours", "Oui, si ce sont deux hausses"], 0, "Même deux hausses de 10 % ne font pas 20 %, mais 21 % : la seconde porte sur un prix déjà augmenté.")),
    cours("On multiplie les coefficients", "À chaque évolution, le prix est multiplié. Deux évolutions, deux multiplications :\n\n" + r`$$100 \xrightarrow{\times 1,2} 120 \xrightarrow{\times 0,8} 96$$` + "\n\n" + r`On peut tout faire d'un coup : $1,2 \times 0,8 = 0,96$. C'est le **coefficient global**.` + "\n\n" + r`$$CM_{\text{global}} = CM_1 \times CM_2$$`),
  ]),
  ...partie("2. Calculer le taux global", [
    exemple("Les trois étapes", "Une hausse de 30 %, puis une baisse de 15 %. Quelle est l'évolution globale ?", [["$1,3$ et $0,85$", "1. On écrit les deux coefficients."], [r`$1,3 \times 0,85 = 1,105$`, "2. On les multiplie."], [r`$1,105 - 1 = 0,105 = 10,5\,\%$`, "3. On enlève 1 pour revenir au pourcentage."], ["Une hausse globale de 10,5 %", "Et non de 15 %, comme on pourrait le croire."]]),
    { titre: "À toi", ...E("Un prix augmente de 20 %, puis baisse de 10 %.", null, pas("Quelle est l'évolution globale ?", [["+20 % puis −10 %", [["$1,2$ et $0,9$", true], ["$0,2$ et $0,1$", false, "Il manque le 1 : on garde le prix de départ."], ["$1,2$ et $1,1$", false, "−10 % : on garde 90 % du prix."]], "Les deux coefficients ?"], [r`$1,2 \times 0,9$`, [["$1,08$", true], ["$2,1$", false, "On multiplie, on n'additionne pas."]], "Le coefficient global ?"], ["$CM = 1,08$", [["+8 %", true], ["+108 %", false, "Il faut enlever 1."]], "Le taux ?"]], "Une hausse de 8 %", "")) },
    { titre: "Deux fois moitié prix", ...E("Un magasin annonce « −50 %, puis encore −50 % ».", ["evolution", { deux: true, lecture: (s) => `Il reste ${Math.round((1 + s.t1 / 100) * (1 + s.t2 / 100) * 100)} % du prix` }], but("Applique les deux baisses. Est-ce gratuit ?", (s) => s.t1 === -50 && s.t2 === -50, { t1: -50, t2: -50 }, r`$0,5 \times 0,5 = 0,25$ : il reste un quart du prix. C'est une baisse de 75 %.`)) },
    { titre: "L'ordre", ...E("Essaie −10 % puis +20 %. Compare avec l'inverse, +20 % puis −10 %.", ["evolution", { deux: true, init: { t1: 0, t2: 0 } }], choix("Le prix final est-il le même ?", ["Oui, toujours", "Non, mieux vaut la baisse d'abord", "Cela dépend du prix de départ"], 0, r`$0,9 \times 1,2 = 1,2 \times 0,9$ : dans une multiplication, l'ordre ne compte pas.`)) },
    E("", null, tri("Au total : hausse, baisse ou retour au départ ?", ["Hausse", "Baisse", "Retour au départ"], [["+10 % puis −10 %", 1], ["Prix doublé, puis −50 %", 2], ["+50 % puis −30 %", 0], ["−20 % puis +25 %", 2]], r`$1,1 \times 0,9 = 0,99$. $2 \times 0,5 = 1$. $1,5 \times 0,7 = 1,05$. $0,8 \times 1,25 = 1$.`)),
  ]),
  ...partie("3. La même évolution, plusieurs fois", [
    exemple("Une puissance", "Un loyer augmente de 2 % chaque année, pendant 3 ans.", [[r`$1,02 \times 1,02 \times 1,02$`, "Une multiplication par an."], ["$= 1,02^3$", "C'est une puissance : trois fois le même facteur."], [r`$\approx 1,061$`, "Avec la calculatrice."], ["Une hausse de 6,1 % environ", "Un peu plus que 3 fois 2 %."]]),
    { titre: "À toi", ...E("Une ville perd 5 % de ses habitants chaque année, pendant 4 ans.", null, choix("Quel est le coefficient global ?", ["$0,95^4$", r`$0,95 \times 4$`, "$0,05^4$", "$0,8$"], 0, r`$0,95^4 \approx 0,81$ : une baisse d'environ 19 %.`, { 1: "On ne multiplie pas par 4 : on multiplie 4 fois par $0,95$.", 2: "On garde 95 % des habitants chaque année.", 3: "Tu as additionné les pourcentages : $4 \\times 5 = 20$." })) },
  ]),
];
export const defi = [E("**Défi.** Après une hausse de 60 % puis une seconde évolution, un prix a **doublé**.", ["evolution", { deux: true, max: 260, init: { t1: 60, t2: 0 } }], but("Trouve la seconde évolution.", (s) => s.t1 === 60 && s.t2 === 25, { t1: 60, t2: 25 }, r`$1,6 \times CM_2 = 2$, donc $CM_2 = 1,25$ : +25 %.`))];
export const fiche = {
  idee: "Quand des évolutions se suivent, on multiplie leurs coefficients. On n'additionne jamais les pourcentages.",
  cours: [["Coefficient global", r`$$CM_{\text{global}} = CM_1 \times CM_2$$`], ["Taux global", "$T = CM_{\\text{global}} - 1$"], ["Évolution répétée $n$ fois", "$CM_{\\text{global}} = CM^n$"]],
  methodes: [["Trouver le taux global", ["Écris chaque coefficient.", "Multiplie-les.", "Enlève 1 et mets en pourcentage."], r`+30 % puis −15 % : $1,3 \times 0,85 = 1,105$, soit +10,5 %.`]],
  pieges: [["+20 % puis −20 % : on revient au départ.", r`$1,2 \times 0,8 = 0,96$ : on perd 4 %.`], ["+2 % pendant 5 ans : +10 %.", r`$1,02^5 \approx 1,104$ : +10,4 %.`], ["Oublier d'enlever 1 à la fin.", "$1,08$ correspond à +8 %, pas à +108 %."]],
  test: [["+10 % puis +10 % ?", r`$1,1^2 = 1,21$ : +21 %`], ["−50 % puis +50 % ?", r`$0,5 \times 1,5 = 0,75$ : −25 %`], ["+3 % par an pendant 10 ans : quel coefficient ?", "$1,03^{10}$"]],
};
export const cartes = [
  formule("Deux évolutions successives : quel coefficient global ?", r`$CM_1 \times CM_2$`),
  formule("Peut-on additionner deux pourcentages d'évolution ?", "Non, jamais : on multiplie les coefficients"),
  methode("Trouver le taux global", ["J'écris chaque coefficient", "Je les multiplie", "J'enlève 1 et je mets en pourcentage"]),
  formule("La même évolution répétée $n$ fois", "Coefficient global : $CM^n$"),
  formule("+20 % puis −20 % : que se passe-t-il ?", r`$1,2 \times 0,8 = 0,96$ : une baisse de 4 %`),
];
export const retenir = [r`$CM_{\text{global}} = CM_1 \times CM_2$, puis on enlève 1.`, "Les pourcentages successifs ne s'additionnent **jamais**.", "Répétée $n$ fois : $CM^n$."];
export const labo = ["evolution", { deux: true, init: { t1: 20, t2: -20 } }];
