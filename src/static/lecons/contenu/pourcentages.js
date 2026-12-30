import { r, E, choix, nombre, but, tri, paires, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";


export const intro = {
  pourquoi: "Moins 30 % sur un jean, 20 % de TVA, 75 % de batterie : les pourcentages sont partout. Ils servent à **comparer** des parts, en faisant comme si le tout valait 100.",
  savoir: ["passer d'un pourcentage à un nombre décimal ou à une fraction ;", "calculer 15 % de 60 € ;", "retrouver un pourcentage ou un total."],
  avant: ["Diviser par 100, c'est décaler la virgule de deux rangs : $45 \\div 100 = 0,45$.", r`Une proportion est $\dfrac{\text{partie}}{\text{tout}}$.`],
};
export const etapes = [
  ...partie("1. Sur 100", [
    { titre: "Cent cases", ...E("« Pour cent » veut dire « sur 100 ». Voici 100 cases. Colories-en quelques-unes : la fraction, le nombre à virgule et le pourcentage changent ensemble.", ["grille", { colonnes: true }], but("Colorie **45 %** du carré.", (s) => s.n === 45, { n: 45 }, r`$45\,\% = \dfrac{45}{100} = 0,45$. Trois écritures du même nombre.`, (s) => `Tu en es à ${s.n} %.`)) },
    cours("Lire un pourcentage", r`$$t\,\% = \dfrac{t}{100}$$` + "\n\nPour passer d'un pourcentage à un nombre à virgule, on divise par 100 : $72\\,\\% = 0,72$.\n\nDans l'autre sens, on multiplie par 100 : $0,3 = 30\\,\\%$."),
    { titre: "Les petits pourcentages", ...E("", ["grille", { colonnes: true, init: { n: 5 }, lecture: (s) => `${s.n} cases sur 100` }], choix("Comment s'écrit 5 % avec une virgule ?", ["0,05", "0,5", "5,0"], 0, r`$5 \div 100 = 0,05$.`, { 1: "0,5, c'est la moitié du carré : 50 %.", 2: "5, c'est 500 % !" })) },
    { titre: "À connaître par cœur", ...E("Ces quatre-là reviennent sans arrêt.", null, paires("Associe.", [["50 %", r`$\dfrac{1}{2}$ : la moitié`], ["25 %", r`$\dfrac{1}{4}$ : le quart`], ["10 %", r`$\dfrac{1}{10}$ : le dixième`], ["20 %", r`$\dfrac{1}{5}$ : le cinquième`]], "Et 75 %, c'est trois quarts.")) },
  ]),
  ...partie("2. Calculer un pourcentage de quelque chose", [
    exemple("15 % de 60 €", "Une remise de 15 % sur un article à 60 €. De combien d'euros est-elle ?", [[r`$15\,\% = 0,15$`, "On transforme le pourcentage."], [r`$0,15 \times 60 = 9$ €`, "Le mot « de » se traduit par une **multiplication**."], ["De tête : 10 % font 6 €, 5 % font 3 €, donc 9 €", "10 %, c'est diviser par 10. Et 5 %, c'est la moitié de 10 %."]]),
    { titre: "À toi", ...E("", ["doubleDroite", { haut: "%", bas: "€", max: 100, grad: 10, k: .8, init: { x: 10 }, lecture: (s) => `${s.x} % de 80 €` }], nombre("Combien font 30 % de 80 € ?", 24, r`$0,3 \times 80 = 24$ €. De tête : 10 % font 8 €, donc 30 % font 24 €.`, { u: "€", i: "Combien font 10 % de 80 € ?" })) },
    { titre: "L'astuce", ...E(r`$a\,\%$ de $b$ est toujours égal à $b\,\%$ de $a$. On peut choisir le calcul le plus facile.`, null, choix("Comment calculer 16 % de 25 de tête ?", ["25 % de 16 : le quart de 16, soit 4", "16 fois 25, soit 400", "25 moins 16, soit 9"], 0, "25 %, c'est le quart. Et le quart de 16, c'est 4.", { 1: "Il manque la division par 100.", 2: "Un pourcentage n'est pas une soustraction." })) },
  ]),
  ...partie("3. Trouver le pourcentage", [
    { titre: "Ramener à 100", ...E("Un lycée de 800 élèves a 160 internes. Quel pourcentage cela fait-il ? Les deux droites avancent ensemble : 800 élèves, c'est 100 %.", ["doubleDroite", { haut: "%", bas: "Élèves", max: 100, grad: 10, k: 8, u1: "\\%", u2: r`\text{ élèves}` }], but("Place le point sur 160 élèves.", (s) => s.x === 20, { x: 20 }, r`20 %. Par le calcul : $\dfrac{160}{800} = 0,2 = 20\,\%$.`, (s) => `Là, tu es à ${s.x * 8} élèves.`)) },
    exemple("La méthode", "Dans une classe de 25 élèves, 9 portent des lunettes. Quel pourcentage ?", [[r`$\dfrac{\text{partie}}{\text{tout}} = \dfrac{9}{25}$`, "La partie en haut, le tout en bas."], ["$9 \\div 25 = 0,36$", "On fait la division."], [r`$0,36 = 36\,\%$`, "On multiplie par 100."]]),
    { titre: "À toi", ...E("", null, nombre("Il y a 12 filles dans un groupe de 40 personnes. Quel pourcentage ?", 30, r`$12 \div 40 = 0,3 = 30\,\%$.`, { u: "%", i: "Partie divisée par tout, puis fois 100." })) },
  ]),
  ...partie("4. Remonter au total", [
    { titre: "On connaît la partie", ...E("150 élèves mangent à la cantine : c'est 60 % de l'école. Combien y a-t-il d'élèves ? Règle le total jusqu'à ce que 60 % de l'école tombe pile sur 150.", ["barres", { max: 500, pas: 50, echelle: 500, grad: 50, nomX: "École", init: { x: 150 }, lignes: [{ nom: "école", morceaux: [["", (x) => x]] }, { nom: "60 % école", morceaux: [["", (x) => x * .6]] }, { nom: "cantine", morceaux: [["", 150]] }] }], but("Fais coïncider les deux dernières barres.", (s) => s.x === 250, { x: 250 }, r`$0,6 \times \text{école} = 150$, donc école $= \dfrac{150}{0,6} = 250$. On **divise** par le pourcentage.`, (s) => `60 % de ${s.x}, c'est ${fr(s.x * .6)}.`)) },
    { titre: "Multiplier ou diviser ?", ...E("Si tu connais le **tout**, tu multiplies. Si tu connais la **partie**, tu divises.", null, tri("Quel calcul ?", ["Multiplier par 0,2", "Diviser par 0,2"], [["20 % de 50 €", 0], ["8 élèves font 20 % de la classe : combien d'élèves ?", 1], ["La remise de 20 % sur 35 €", 0], ["12 € représentent 20 % du prix : quel prix ?", 1]], "Un repère : en remontant au total, on doit trouver un nombre **plus grand**.")) },
    { titre: "À toi", ...E("", null, nombre("18 € représentent 30 % du prix. Quel est le prix ?", 60, r`$18 \div 0,3 = 60$ €. On vérifie : 30 % de 60 €, c'est 18 €.`, { u: "€", i: "On connaît la partie : on divise par 0,3." })) },
  ]),
  ...partie("5. Un pourcentage d'un pourcentage", [
    { titre: "Parmi eux", ...E("40 % des élèves sont en Première : règle la largeur. **Parmi eux**, 60 % étudient l'espagnol : règle la hauteur.", ["carre", { da: 10, db: 10, nomA: "Première", nomB: "Espagnol parmi eux", courtA: "Première", courtB: "espagnol", fmtA: (v) => v * 10 + " %", fmtB: (v) => v * 10 + " %", lecture: (s) => `$${fr(s.a / 10)} \\times ${fr(s.b / 10)} = ${fr(s.a * s.b / 100)}$ du lycée`, init: { a: 1, b: 1 } }], but("Construis la zone violette.", (s) => s.a === 4 && s.b === 6, { a: 4, b: 6 }, r`$0,4 \times 0,6 = 0,24$ : 24 % du lycée. On multiplie, on n'additionne pas.`)) },
  ]),
];
export const defi = [
  E("**Défi.** Dans une entreprise, 30 % des salariés sont cadres, et 40 % des cadres sont des femmes. Les femmes cadres sont 18.", null, nombre("Combien de salariés compte l'entreprise ?", 150, r`$0,3 \times 0,4 = 0,12$, puis $\dfrac{18}{0,12} = 150$.`, { u: "salariés", i: "Quelle part de toute l'entreprise représentent les femmes cadres ?" })),
  E("**Défi.** Dans un club, 50 % des filles et 30 % des garçons jouent en compétition.", null, choix("Peut-on dire que 80 % du club joue en compétition ?", ["Non : ce ne sont pas des pourcentages du même tout", "Oui, 50 + 30 = 80", "Oui, si le club a 100 membres"], 0, "50 % **des filles** et 30 % **des garçons** : les deux tout sont différents, on ne peut pas additionner.")),
];
export const fiche = {
  idee: "Un pourcentage est une part, quand on fait comme si le tout valait 100.",
  cours: [["Écritures", r`$t\,\% = \dfrac{t}{100}$. Exemple : $45\,\% = 0,45$ et $5\,\% = 0,05$.`], ["À connaître", r`50 % : la moitié. 25 % : le quart. 20 % : le cinquième. 10 % : le dixième. 75 % : les trois quarts.`], ["Les trois questions", r`Partie = tout $\times\ t\,\%$` + "\n\n" + r`Pourcentage = $\dfrac{\text{partie}}{\text{tout}}$` + "\n\n" + r`Tout = $\dfrac{\text{partie}}{t\,\%}$`]],
  methodes: [["Calculer $t\\,\\%$ d'un nombre", ["Transforme en nombre à virgule.", "Multiplie."], r`15 % de 60 € : $0,15 \times 60 = 9$ €.`], ["Calculer de tête", ["Trouve 10 % en divisant par 10.", "Déduis-en 5 % (la moitié), 20 % (le double), 30 % (le triple)."], "15 % de 60 : 6 + 3 = 9."], ["Trouver un pourcentage", ["Divise la partie par le tout.", "Multiplie par 100."], r`$9 \div 25 = 0,36 = 36\,\%$`]],
  pieges: [["$5\\,\\% = 0,5$", "$0,5$, c'est 50 %. $5\\,\\% = 0,05$."], ["Multiplier au lieu de diviser pour trouver le total.", "Le total doit être plus grand que la partie."], ["Additionner des pourcentages de groupes différents.", "Ils ne portent pas sur le même tout."]],
  test: [["25 % de 48 ?", "12"], ["7 % en nombre à virgule ?", "$0,07$"], ["15 élèves sur 60 : quel pourcentage ?", r`$25\,\%$`], ["9 € font 15 % du prix : quel prix ?", r`$9 \div 0,15 = 60$ €`]],
};
export const cartes = [
  formule("$t\\,\\%$ en fraction", r`$\dfrac{t}{100}$` + "\nExemple : $5\\,\\% = 0,05$"),
  formule("Calculer $t\\,\\%$ d'un nombre", "On multiplie le nombre par $t\\,\\%$\n" + r`15 % de 60 : $0,15 \times 60 = 9$`),
  formule("Trouver un pourcentage", r`$\dfrac{\text{partie}}{\text{tout}}$, puis fois 100`),
  formule("Je connais la partie et le pourcentage : comment trouver le tout ?", r`partie $\div\ t\,\%$` + "\n" + r`18 € font 30 % : $18 \div 0,3 = 60$ €`),
  formule("Fractions de 50 %, 25 %, 20 %, 10 % et 75 %", r`$\dfrac{1}{2}$, $\dfrac{1}{4}$, $\dfrac{1}{5}$, $\dfrac{1}{10}$ et $\dfrac{3}{4}$`),
  methode("Calculer un pourcentage de tête", ["10 % : je divise par 10", "5 % : la moitié de 10 %", "20 %, 30 % : le double, le triple de 10 %"]),
];
export const retenir = [r`$t\,\% = \dfrac{t}{100}$`, "Je connais le tout : je multiplie. Je connais la partie : je divise.", "10 %, c'est diviser par 10 : tout le reste s'en déduit."];
export const labo = ["grille", { colonnes: true, init: { n: 25 } }];
