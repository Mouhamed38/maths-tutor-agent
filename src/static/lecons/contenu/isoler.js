import { r, E, choix, nombre, but, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, R } from "./outils.js";


const trajet = ["repere", { x: [0, 6], y: [0, 100], grad: 1, gradY: 10, h: 230, points: [{ nom: "P", x: 2, y: 50, pasY: 10, etiq: "", pas: 1 }], avant: (d, s) => d.poly([[0, 0], [s.P.x, 0], [s.P.x, s.P.y], [0, s.P.y]], "#7c6fff", { opacity: .5 }), lecture: (s) => `$t = ${fr(s.P.x)}$ h, $v = ${fr(s.P.y)}$ km/h, $d = ${fr(s.P.x * s.P.y)}$ km` }];
export const intro = {
  pourquoi: r`En physique, on te donne $d = v \times t$, et on te demande le temps. Plutôt que d'apprendre trois formules, tu vas apprendre à **retourner** la formule toi-même.`,
  savoir: ["isoler une lettre dans une formule ;", "remplacer ensuite par des nombres."],
  avant: ["Résoudre $2x + 3 = 9$ en faisant la même opération des deux côtés."],
};
export const etapes = [
  ...partie("1. Une formule, plusieurs questions", [
    { titre: "Distance, vitesse, temps", ...E(r`La distance est la vitesse multipliée par le temps : $d = v \times t$. Sur la figure, c'est l'**aire** du rectangle. Bouge le coin.`, trajet, but("Roule à 60 km/h pendant 3 heures.", (s) => s.P.x === 3 && s.P.y === 60, { P: { x: 3, y: 60 } }, r`$60 \times 3 = 180$ km.`, "Le temps se lit en bas, la vitesse à gauche.")) },
    { titre: "Dans l'autre sens", ...E("Tu as 200 km à faire, à 50 km/h. Combien d'heures ? Aide-toi du rectangle : on connaît l'aire et un côté.", trajet, choix("Quel calcul donne le temps ?", [r`$200 \div 50$`, r`$200 \times 50$`, "$200 - 50$"], 0, r`4 heures. $v$ multiplie $t$, donc pour trouver $t$ on **divise** par $v$ : $t = \dfrac{d}{v}$.`, { 1: "Tu trouverais 10 000 heures !" })) },
    cours("Isoler une lettre", r`**Isoler** $t$, c'est écrire la formule sous la forme « $t = \dots$ ».` + "\n\nOn fait exactement comme dans une équation : la même opération des deux côtés. Les autres lettres se comportent comme des nombres.\n\n" + r`$$d = v \times t \quad \text{donne} \quad \dfrac{d}{v} = t$$`),
  ]),
  ...partie("2. Défaire les opérations", [
    exemple("Commencer par la fin", "Isolons $x$ dans $y = 3x + b$. Pense aux chaussettes et aux chaussures : on enlève en premier ce qu'on a mis en dernier.", [["À partir de $x$ : on multiplie par 3, puis on ajoute $b$", "C'est l'ordre dans lequel la formule est fabriquée."], ["$y - b = 3x$", "On défait d'abord la dernière opération : on enlève $b$."], [r`$\dfrac{y - b}{3} = x$`, "Puis on défait la multiplication : on divise **tout** par 3."]]),
    { titre: "L'aire d'un triangle", ...E("", null, pas(r`Isole $h$ dans $A = \dfrac{b \times h}{2}$.`, [[r`$A = \dfrac{b \times h}{2}$`, [["$\\times 2$ des deux côtés", true], ["$\\div 2$ des deux côtés", false, "On défait une division par une **multiplication**."]], "Que défait-on d'abord ?"], [r`$2A = b \times h$`, [["$\\div b$ des deux côtés", true], ["$-b$ des deux côtés", false, "$b$ multiplie $h$."]], "Et ensuite ?"]], r`$h = \dfrac{2A}{b}$`, "")) },
    { titre: "Vérifier sur la figure", ...E(r`Avec la formule $h = \dfrac{2A}{b}$, calcule la hauteur d'un triangle d'aire 12 et de base 8. Puis construis-le.`, ["triangle", {}], but("Règle la base à 8 et la hauteur trouvée.", (s) => s.b === 8 && s.h === 3, { b: 8, h: 3 }, r`$h = \dfrac{2 \times 12}{8} = 3$.`)) },
    { titre: "À toi", ...E("Pour chaque formule, demande-toi : quelle opération touche la lettre que je veux ?", null, paires("Associe chaque formule à la lettre isolée.", [[r`$U = R \times I$`, r`$I = \dfrac{U}{R}$`], [r`$P = 2L + 2l$`, r`$L = \dfrac{P - 2l}{2}$`], [r`$\rho = \dfrac{m}{V}$`, r`$m = \rho \times V$`], [r`$v = a + b$`, "$a = v - b$"]], r`$\rho$ est une lettre grecque, « rho » : c'est la masse volumique en physique.`)) },
  ]),
  ...partie("3. Remplacer par des nombres", [
    exemple("Isoler, puis calculer", r`La formule $F = 1,8 \times C + 32$ donne la température en degrés Fahrenheit. Il fait 68 °F à New York. Combien en degrés Celsius ?`, [[r`$F - 32 = 1,8 \times C$`, "On isole d'abord $C$ : on enlève 32."], [r`$C = \dfrac{F - 32}{1,8}$`, "Puis on divise par 1,8."], [r`$C = \dfrac{68 - 32}{1,8} = \dfrac{36}{1,8} = 20$`, "On remplace **à la fin** seulement."], ["Il fait 20 °C", "La formule isolée servira pour toutes les autres températures."]]),
    { titre: "À toi", ...E(r`Avec $t = \dfrac{d}{v}$.`, null, nombre("Combien d'heures faut-il pour faire 270 km à 90 km/h ?", 3, r`$270 \div 90 = 3$ h.`, { u: "h", i: "Distance divisée par vitesse." })) },
    E(r`Le périmètre d'un rectangle est $P = 2L + 2l$, donc $L = \dfrac{P - 2l}{2}$.`, null, nombre("$P = 30$ et $l = 4$. Calcule la longueur $L$.", 11, r`$\dfrac{30 - 8}{2} = 11$. On vérifie : $22 + 8 = 30$.`, { i: "$30 - 2 \\times 4$, puis divisé par 2." })),
  ]),
];
export const defi = [
  E("**Défi.** L'aire d'un disque est $A = \\pi R^2$.", null, choix("Isole $R$ (positif).", [r`$R = \sqrt{\dfrac{A}{\pi}}$`, r`$R = \dfrac{\sqrt A}{\pi}$`, r`$R = \dfrac{A}{2\pi}$`], 0, r`$R^2 = \dfrac{A}{\pi}$, puis la racine carrée de **tout** le quotient.`, { 1: "La racine porte aussi sur $\\pi$.", 2: "On défait un carré par une racine carrée." })),
  E("**Défi.**", null, choix(r`Isole $x$ dans $y = \dfrac{1}{x} + 2$.`, [r`$x = \dfrac{1}{y - 2}$`, r`$x = \dfrac{1}{y} - 2$`, "$x = y - 2$"], 0, r`$y - 2 = \dfrac{1}{x}$, puis on prend l'inverse des deux côtés.`, { 1: "On prend l'inverse de **tout** $y - 2$." })),
];
export const fiche = {
  idee: "Isoler une lettre, c'est résoudre une équation où les autres lettres jouent le rôle de nombres.",
  cours: [["Défaire une opération", "$+$ se défait par $-$. $\\times$ se défait par $\\div$. Un carré se défait par une racine carrée."], ["L'ordre", "On défait en premier la **dernière** opération."]],
  methodes: [["Isoler une lettre", ["Repère les opérations faites sur la lettre, dans l'ordre.", "Défais-les en commençant par la dernière, des deux côtés.", "Écris « lettre = … »."], r`$y = 3x + b$ : $y - b = 3x$, puis $x = \dfrac{y - b}{3}$.`],
    ["Application numérique", ["Isole d'abord.", "Vérifie les unités.", "Remplace les lettres par les nombres."], r`$t = \dfrac{d}{v} = \dfrac{270}{90} = 3$ h`]],
  pieges: [[r`$d = v \times t$ donne $t = d - v$.`, r`$v$ multiplie : on divise, $t = \dfrac{d}{v}$.`], [r`$x = y - \dfrac{b}{3}$`, r`On divise **tout** : $\dfrac{y - b}{3}$.`]],
  test: [[r`Isole $R$ dans $U = R \times I$.`, r`$R = \dfrac{U}{I}$`], ["Isole $x$ dans $y = 2x - 5$.", r`$x = \dfrac{y + 5}{2}$`], [r`Isole $V$ dans $\rho = \dfrac{m}{V}$.`, r`$V = \dfrac{m}{\rho}$`]],
};
export const cartes = [
  methode("Isoler une lettre dans une formule", ["Je repère les opérations, dans l'ordre", "Je défais en commençant par la dernière", "La même opération des deux côtés"]),
  formule(r`$d = v \times t$ : isole $t$, puis $v$`, r`$t = \dfrac{d}{v}$ et $v = \dfrac{d}{t}$`),
  formule("Comment défaire + ; × ; un carré ?", "− ; ÷ ; une racine carrée"),
  formule("Isole $x$ dans $y = 3x + b$", r`$x = \dfrac{y - b}{3}$`),
  formule("Remplacer par les nombres : avant ou après avoir isolé ?", "Après : on isole d'abord"),
];
export const retenir = ["On défait les opérations, de la dernière à la première.", "On isole d'abord, on remplace par les nombres ensuite."];
export const labo = ["triangle", {}];
