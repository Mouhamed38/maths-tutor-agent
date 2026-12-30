import { r, E, choix, nombre, but, paires, ordre, partie, exemple, cours, formule, methode } from "../dsl.js";
import { plus } from "./outils.js";


export const intro = {
  pourquoi: "Un prix baisse de 15 %, un loyer monte de 5 %. On peut calculer la remise, puis la soustraire. Mais il y a plus rapide : **une seule multiplication**. C'est la clé de tous les exercices sur les évolutions.",
  savoir: ["traduire « +12 % » ou « −8 % » par une multiplication ;", "calculer un prix d'arrivée en un coup ;", "retrouver le pourcentage d'évolution, ou le prix de départ."],
  avant: [r`$12\,\% = 0,12$ et $8\,\% = 0,08$.`, r`12 % de 50 €, c'est $0,12 \times 50$.`],
};
export const etapes = [
  ...partie("1. Une hausse, c'est une multiplication", [
    { titre: "Cent euros", ...E("Un prix de 100 € évolue. Bouge le curseur. Le nombre orange indique par combien le prix est **multiplié**.", ["evolution", { pas: 1 }], choix("Une hausse de 30 % multiplie le prix par combien ?", ["1,3", "0,3", "30"], 0, "100 € deviennent 130 €. On garde le prix entier (1) et on ajoute 30 % ($0,3$) : $1 + 0,3 = 1,3$.", { 1: r`$100 \times 0,3 = 30$ € : ça, c'est seulement l'augmentation.` })) },
    cours("Le coefficient multiplicateur", "Le nombre par lequel on multiplie s'appelle le **coefficient multiplicateur**, noté $CM$.\n\nHausse : on garde tout et on **ajoute**. $+30\\,\\%$ donne $1 + 0,30 = 1,30$.\n\nBaisse : on garde tout et on **enlève**. $-30\\,\\%$ donne $1 - 0,30 = 0,70$."),
    { titre: "Une petite hausse", ...E("", ["evolution", { pas: 1, lecture: (s) => `Évolution de ${s.t1} %` }], but("Trouve l'évolution qui multiplie le prix par **1,12**.", (s) => s.t1 === 12, { t1: 12 }, "$1,12 = 1 + 0,12$ : une hausse de 12 %.")) },
    { titre: "Et une baisse", ...E("Si on multiplie par $0,92$, on ne paie que 92 % du prix.", ["evolution", { pas: 1 }], but("Trouve l'évolution qui multiplie par **0,92**.", (s) => s.t1 === -8, { t1: -8 }, "$0,92 = 1 - 0,08$ : une baisse de 8 %.", "On garde 92 % du prix : combien de % a-t-on perdu ?")) },
    { titre: "Dans les deux sens", ...E("Attention à la place du zéro.", null, paires("Associe chaque coefficient à son évolution.", [["1,3", "+30 %"], ["1,03", "+3 %"], ["0,7", "−30 %"], ["0,97", "−3 %"]], "$0,97 = 1 - 0,03$. Plus grand que 1 : hausse. Plus petit que 1 : baisse.")) },
  ]),
  ...partie("2. Calculer le prix d'arrivée", [
    exemple("En un seul calcul", "Un manteau à 80 € est soldé : −15 %. Quel est son nouveau prix ?", [["$CM = 1 - 0,15 = 0,85$", "On enlève 15 %, il en reste 85 %."], [r`$80 \times 0,85 = 68$ €`, "Le prix de départ, fois le coefficient."], ["Vérification : la remise est de 12 €, et $80 - 12 = 68$", "Même résultat, en deux calculs au lieu d'un."]], ["evolution", { depart: 80, max: 120, pas: 5, init: { t1: -15 } }]),
    { titre: "À toi", ...E("Un abonnement à 40 € augmente de 10 %.", null, nombre("Quel est le nouveau prix ?", 44, r`$40 \times 1,1 = 44$ €.`, { u: "€", i: "Quel est le coefficient d'une hausse de 10 % ?" })) },
    E("Une télé à 500 € baisse de 20 %.", null, choix("Quel calcul donne le nouveau prix ?", [r`$500 \times 0,8$`, r`$500 \times 0,2$`, "$500 - 20$", r`$500 \times 1,2$`], 0, r`$500 \times 0,8 = 400$ €.`, { 1: "Ça, c'est le montant de la remise : 100 €.", 2: "20 %, ce n'est pas 20 €.", 3: "Ça, c'est une hausse." })),
  ]),
  ...partie("3. Trouver le pourcentage d'évolution", [
    { titre: "De 600 € à 630 €", ...E("Un loyer passe de 600 € à 630 €.", ["evolution", { depart: 600, max: 900, pas: 1, tmax: 40 }], but("Règle l'évolution pour atteindre 630 €.", (s) => s.t1 === 5, { t1: 5 }, r`5 %. Le loyer a gagné 30 €, et on compare ces 30 € aux 600 € **du départ** : $\dfrac{30}{600} = 0,05$.`)) },
    cours("Le taux d'évolution", r`Il compare la différence à la valeur **de départ** :` + "\n\n" + r`$$T = \dfrac{\text{arrivée} - \text{départ}}{\text{départ}}$$` + "\n\nOn peut aussi calculer le coefficient, puis enlever 1 : $CM = 630 \\div 600 = 1,05$, donc $T = 0,05 = 5\\,\\%$."),
    { titre: "À toi", ...E("Un article passe de 80 € à 68 €.", null, ordre("Construis le calcul du taux d'évolution.", ["(", "68", "−", "80", ")", "÷", "80"], ["68"], r`$\dfrac{68 - 80}{80} = \dfrac{-12}{80} = -0,15$ : une baisse de 15 %. Le signe moins annonce une baisse.`, { i: "Arrivée moins départ, puis on divise par le départ." })) },
    E("Un club passe de 50 à 60 membres.", null, nombre("Quel est le taux d'évolution, en % ?", 20, r`$\dfrac{60 - 50}{50} = \dfrac{10}{50} = 0,2 = 20\,\%$.`, { u: "%", i: "10 membres de plus, comparés aux 50 du départ." })),
  ]),
  ...partie("4. Retrouver le prix de départ", [
    exemple("Remonter le temps", "Après une hausse de 25 %, un abonnement coûte 50 €. Combien coûtait-il avant ?", [[r`avant $\times\ 1,25 = 50$`, "On écrit ce qui s'est passé."], [r`avant $= \dfrac{50}{1,25} = 40$ €`, "Pour défaire une multiplication, on **divise**."], [r`Vérification : $40 \times 1,25 = 50$`, "C'est bon."], ["Attention : enlever 25 % à 50 € donne 37,50 €. C'est faux", "Les 25 % portaient sur le prix d'avant, pas sur les 50 €."]]),
    { titre: "À toi", ...E("", null, nombre("Après une baisse de 20 %, un jeu coûte 32 €. Quel était son prix avant ?", 40, r`$32 \div 0,8 = 40$ €.`, { u: "€", i: "avant × 0,8 = 32" })) },
  ]),
];
export const defi = [
  E("**Défi.** Un prix est affiché 96 € après une remise de 20 %.", null, choix("Quel calcul donne le prix sans remise ?", [r`$96 \div 0,8$`, r`$96 \times 1,2$`, r`$96 \times 0,8$`, "$96 + 20$"], 0, r`$96 \div 0,8 = 120$ €. Alors que $96 \times 1,2 = 115,20$ € : les 20 % ne portent pas sur le même prix.`, { 1: "20 % de 96, ce n'est pas 20 % du prix de départ." })),
  E("**Défi.** Une population est multipliée par 3 en dix ans.", null, nombre("Quel est le taux d'évolution, en % ?", 200, r`$T = 3 - 1 = 2 = 200\,\%$.`, { u: "%", i: "$T = CM - 1$." })),
];
export const fiche = {
  idee: "Augmenter ou baisser d'un pourcentage, c'est multiplier par un seul nombre : le coefficient multiplicateur.",
  cours: [["Coefficient multiplicateur", r`Hausse de $t\,\%$ : $CM = 1 + \dfrac{t}{100}$` + "\n\n" + r`Baisse de $t\,\%$ : $CM = 1 - \dfrac{t}{100}$`], ["Taux d'évolution", r`$$T = \dfrac{\text{arrivée} - \text{départ}}{\text{départ}} = CM - 1$$`], ["Passer de l'un à l'autre", r`arrivée = départ $\times\ CM$` + "\n\n" + r`départ = arrivée $\div\ CM$`]],
  methodes: [["Calculer le prix d'arrivée", ["Trouve le coefficient.", "Multiplie le prix de départ."], r`80 € à −15 % : $80 \times 0,85 = 68$ €.`], ["Trouver le taux d'évolution", ["Calcule arrivée moins départ.", "Divise par le départ.", "Multiplie par 100."], r`De 80 à 68 : $\dfrac{-12}{80} = -15\,\%$.`], ["Retrouver le prix de départ", ["Écris : départ fois CM = arrivée.", "Divise l'arrivée par le coefficient."], r`$50 \div 1,25 = 40$ €`]],
  pieges: [["Diviser par l'arrivée.", "On compare toujours au **départ**."], ["+3 % donne 1,3.", "C'est $1,03$. $1,3$ correspond à +30 %."], ["Pour revenir en arrière, enlever le même pourcentage.", "On divise par le coefficient."]],
  test: [["CM d'une hausse de 7 % ?", "$1,07$"], ["CM d'une baisse de 40 % ?", "$0,6$"], ["De 200 à 250 : taux ?", r`$\dfrac{50}{200} = 25\,\%$`], ["60 € après +20 % : prix de départ ?", r`$60 \div 1,2 = 50$ €`]],
};
export const cartes = [
  formule("Coefficient multiplicateur d'une hausse de $t\\,\\%$", r`$1 + \dfrac{t}{100}$` + "\n+12 % donne 1,12"),
  formule("Coefficient multiplicateur d'une baisse de $t\\,\\%$", r`$1 - \dfrac{t}{100}$` + "\n−8 % donne 0,92"),
  formule("Taux d'évolution", r`$\dfrac{\text{arrivée} - \text{départ}}{\text{départ}}$`),
  formule("Je connais le CM : comment trouver le taux ?", "$T = CM - 1$"),
  methode("Calculer un prix après une évolution", ["Je trouve le coefficient", r`Prix d'arrivée = prix de départ $\times\ CM$`]),
  methode("Retrouver le prix avant une évolution", ["Je trouve le coefficient", r`Prix de départ = prix d'arrivée $\div\ CM$`]),
];
export const retenir = [r`Hausse : $CM = 1 + \dfrac{t}{100}$. Baisse : $CM = 1 - \dfrac{t}{100}$.`, r`Taux : $\dfrac{\text{arrivée} - \text{départ}}{\text{départ}}$.`, r`Départ $\times\ CM$ = arrivée. Pour revenir, on divise.`];
export const labo = ["evolution", { pas: 1 }];
