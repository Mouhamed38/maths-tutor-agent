import { r, E, choix, nombre, but, partie, exemple, cours, formule, methode } from "../dsl.js";
import { B, G, O, axe, suivi, hasard } from "./outils.js";


const TAILLES = [10, 25, 100, 400, 1600];
const nuees = (p = {}) => ["libre", { w: 360, h: 215, init: { t: 0, g: 1 }, curseurs: { t: { nom: "Taille", min: 0, max: 4, fmt: (v) => TAILLES[v] + " lancers" } }, boutons: [["100 nouveaux échantillons", (s) => { s.g++; }]], dessine: (sc, s, x) => {
  const n = TAILLES[s.t], X = axe(sc, 0, 1, 185, .1), m = 1 / Math.sqrt(n), al = hasard(s.g * 10 + s.t); let k = 0;
  sc.rect(X(Math.max(0, .5 - m)), 8, X(Math.min(1, .5 + m)) - X(Math.max(0, .5 - m)), 177, B, { opacity: .15 }); sc.seg(X(.5), 8, X(.5), 185, G, { "stroke-width": 2, "stroke-dasharray": "5 4" });
  for (let i = 0; i < 100; i++) { let q = 0; for (let j = 0; j < n; j++) if (al() < .5) q++; const f = q / n; if (Math.abs(f - .5) <= m + 1e-9) k++; sc.rond(X(f), 14 + 1.65 * i, 2.8, O, { opacity: .8 }); }
  x.lire(`Un point : la fréquence de pile dans un échantillon de ${n} lancers.<br>**${k}** points sur 100 sont dans la bande bleue.`);
}, ...p }];
const T = suivi((l) => { const v = {}, d = [.31, .72, .08, .55]; v.pile = 0; l(3, v); d.forEach((a, i) => { v.k = i; l(4, v); v.a = a; l(5, v); if (a < .5) { v.pile++; l(6, v); } }); l(7, v, v.pile / 4); });
const simu = ["boucle", { code: ["from random import random", "", "n = 4", "pile = 0", "for k in range(n):", "    a = random()", "    if a < 0.5: pile = pile + 1", "print(pile / n)"], trace: T }];

export const intro = {
  pourquoi: "Un sondage interroge 1 000 personnes pour deviner ce que pensent des millions de gens. Comment est-ce possible ? Et pourquoi deux sondages faits le même jour ne donnent-ils pas le même résultat ?",
  savoir: ["comprendre ce qu'est un échantillon ;", "voir pourquoi les fréquences bougent, et comment les calmer ;", "simuler le hasard avec Python."],
  avant: [r`Fréquence : $\dfrac{\text{nombre de succès}}{\text{nombre d'essais}}$.`, "Une pièce équilibrée tombe sur pile avec une probabilité de 0,5."],
};
export const etapes = [
  ...partie("1. Le hasard bouge", [
    { titre: "Lancer un dé", ...E("La ligne verte est la probabilité d'obtenir 6. La courbe orange est la fréquence **observée**. Lance, encore et encore.", ["tirages", { p: 1 / 6, nom: "Nombre de 6" }], but("Fais au moins **600** lancers.", (s) => s.n >= 600, { n: 600, succes: 102, hist: [[1, 0], [30, .1], [200, .2], [600, .17]] }, r`Au début, la fréquence saute partout. Puis elle se stabilise près de $\dfrac{1}{6}$. C'est la **loi des grands nombres** : avec beaucoup d'essais, la fréquence est presque toujours proche de la probabilité.`)) },
    cours("Le vocabulaire", "Un **échantillon** de taille $n$, c'est le résultat de $n$ essais identiques et indépendants : 100 lancers de pièce, 1 000 personnes interrogées au hasard.\n\nLa **fréquence observée** $f$ change d'un échantillon à l'autre. On appelle cela la **fluctuation d'échantillonnage**.\n\nLa **probabilité** $p$, elle, ne change pas."),
    { titre: "Normal ou suspect ?", ...E("Tu lances 10 fois une pièce équilibrée et tu obtiens 7 piles.", null, choix("Que faut-il en penser ?", ["C'est tout à fait courant", "La pièce est truquée", "Le prochain lancer sera face"], 0, "Avec 10 lancers, les écarts sont grands. Et la pièce n'a pas de mémoire : le prochain lancer a toujours une chance sur deux.")) },
  ]),
  ...partie("2. La taille change tout", [
    { titre: "100 échantillons d'un coup", ...E("On lance une pièce. Chaque point orange est un échantillon entier. Augmente la taille des échantillons.", nuees(), but("Prends des échantillons de **1 600** lancers.", (s) => s.t === 4, { t: 4 }, "Les points se resserrent autour de 0,5. Plus l'échantillon est grand, moins la fréquence bouge.")) },
    { titre: "Le rythme", ...E(r`La bande bleue va de $0,5 - \dfrac{1}{\sqrt n}$ à $0,5 + \dfrac{1}{\sqrt n}$, où $n$ est la taille. Change la taille et recommence plusieurs fois.`, nuees({ init: { t: 2, g: 5 } }), choix("Combien d'échantillons tombent dans la bande ?", ["Presque tous, environ 95 sur 100", "Environ la moitié", "Toujours 100"], 0, r`L'écart entre $f$ et $p$ dépasse rarement $\dfrac{1}{\sqrt n}$. Rarement, mais cela arrive.`)) },
    exemple("Lire un sondage", "On interroge 400 personnes au hasard. 54 % disent oui.", [[r`$\dfrac{1}{\sqrt{400}} = \dfrac{1}{20} = 0,05$`, "L'écart habituel : 5 points de pourcentage."], ["De 49 % à 59 %", "54 % moins 5, 54 % plus 5 : la vraie proportion est probablement entre les deux."], ["On ne peut pas conclure", "49 %, c'est moins de la moitié. Le « oui » n'est pas sûr d'être majoritaire."]]),
    { titre: "À toi", ...E(r`On veut un écart habituel de 0,01, soit 1 point. Il faut donc $\dfrac{1}{\sqrt n} = 0,01$.`, null, choix("Combien de personnes interroger ?", ["10 000", "1 000", "100"], 0, r`$\sqrt n = 100$, donc $n = 100^2 = 10\,000$. Pour être 10 fois plus précis, il faut 100 fois plus de monde.`)) },
  ]),
  ...partie("3. Simuler avec Python", [
    { titre: "Une pièce dans l'ordinateur", ...E("`random()` donne un nombre au hasard entre 0 et 1. On décide : en dessous de 0,5, c'est pile. Avance ligne par ligne.", simu, nombre("Que vaut la fréquence affichée ?", .5, "0,31 et 0,08 sont plus petits que 0,5 : 2 piles sur 4 lancers.")) },
    { titre: "Changer la probabilité", ...E("Le nombre tombe entre 0 et 0,3 dans 30 % des cas.", null, choix("Comment simuler un événement de probabilité 0,3 ?", ["`if random() < 0.3:`", "`if random() > 0.3:`", "`if random() == 0.3:`"], 0, "La probabilité d'être en dessous de 0,3 est exactement 0,3.", { 1: "Au-dessus de 0,3, c'est dans 70 % des cas." })) },
    { titre: "Un dé", ...E("`randint(1, 6)` donne un entier au hasard de 1 à 6, les deux compris.", null, choix("Quelle ligne teste si la somme de deux dés vaut 7 ?", ["`if randint(1, 6) + randint(1, 6) == 7:`", "`if randint(1, 6) * 2 == 7:`", "`if randint(2, 12) == 7:`"], 0, "Il faut vraiment lancer deux dés. Avec `randint(2, 12)`, toutes les sommes auraient la même chance, ce qui est faux.", { 1: "Là, c'est le même dé compté deux fois." })) },
  ]),
];
export const defi = [E("**Défi.** Une usine annonce 10 % de jouets défectueux. On en contrôle 100, et on en trouve 25.", null, choix("Que penser ?", ["L'annonce est douteuse", "C'est normal, le hasard fluctue", "On est certain que l'usine ment"], 0, r`$\dfrac{1}{\sqrt{100}} = 0,1$. On s'attend à une fréquence entre 0 et 0,2. Avec 0,25, on est en dehors : c'est très étonnant, sans être une preuve absolue.`))];
export const fiche = {
  idee: "Une fréquence observée bouge d'un échantillon à l'autre. Plus l'échantillon est grand, plus elle est proche de la probabilité.",
  cours: [["Échantillon", "Le résultat de $n$ essais identiques et indépendants."], ["Loi des grands nombres", "Quand $n$ est grand, la fréquence observée est, sauf exception, proche de la probabilité."], ["Ordre de grandeur", r`L'écart entre $f$ et $p$ dépasse rarement $\dfrac{1}{\sqrt n}$.`], ["Python", "`random()` : un nombre entre 0 et 1.\n\n`randint(1, 6)` : un entier de 1 à 6."]],
  methodes: [["Simuler une fréquence", ["Mets un compteur à 0.", "Répète $n$ fois : tire au hasard, et ajoute 1 au compteur en cas de succès.", "Divise le compteur par $n$."], "`if random() < 0.3:` pour un succès de probabilité 0,3"], ["Juger un résultat", [r`Calcule $\dfrac{1}{\sqrt n}$.`, "Regarde si $f$ s'éloigne de $p$ de plus que cela.", "Si oui, c'est surprenant."], ""]],
  pieges: [["Croire que le hasard se rattrape.", "Après 5 piles, le lancer suivant a toujours une chance sur deux."], ["Conclure à partir de 10 essais.", "Un petit échantillon fluctue beaucoup."], ["Doubler la taille pour être deux fois plus précis.", "Il faut la multiplier par 4."]],
  test: [[r`Écart habituel pour $n = 100$ ?`, r`$\dfrac{1}{10} = 0,1$`], ["Dé lancé 6 000 fois : environ combien de 6 ?", "1 000"], ["Deux échantillons donnent-ils la même fréquence ?", "Presque jamais : elle fluctue."]],
};
export const cartes = [
  formule("Que dit la loi des grands nombres ?", "Avec beaucoup d'essais, la fréquence observée est presque toujours proche de la probabilité"),
  formule("Écart habituel entre $f$ et $p$ pour un échantillon de taille $n$", r`Rarement plus de $\dfrac{1}{\sqrt n}$`),
  formule("En Python, que font `random()` et `randint(1, 6)` ?", "`random()` : un nombre entre 0 et 1\n`randint(1, 6)` : un entier de 1 à 6"),
  methode("Simuler une fréquence en Python", ["Je mets un compteur à 0", "Je répète $n$ fois : je tire, j'ajoute 1 si c'est un succès", "Je divise le compteur par $n$"]),
];
export const retenir = ["La fréquence fluctue, la probabilité ne bouge pas.", "Plus l'échantillon est grand, moins la fréquence fluctue.", r`L'écart dépasse rarement $\dfrac{1}{\sqrt n}$.`];
export const labo = nuees();
