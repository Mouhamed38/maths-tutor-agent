import { r, E, choix, nombre, but, tri, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { O, plus } from "./outils.js";
const decale = ["repere", { x: [-3, 3], y: [-4, 6], h: 320, init: { c: 0 }, curseurs: { c: { nom: "$c$", min: -4, max: 4 } }, avant: (d) => { for (let c = -4; c <= 4; c++) d.courbe((x) => x * x + c, "#2b2f4a", undefined, 1.5); }, courbes: [{ f: (x, s) => x * x + s.c }], plus: (d) => d.pt(1, 3, "A", O), lecture: (s) => `$F(x) = x^2 ${plus(s.c)}$, et $F'(x) = 2x$` }];

export const intro = {
  pourquoi: "Le compteur d'une voiture donne sa vitesse à chaque instant. Peut-on retrouver la distance parcourue ? La vitesse est la dérivée de la position. Il faut donc faire le chemin **à l'envers** : c'est une primitive.",
  savoir: ["trouver une primitive des fonctions courantes ;", "comprendre pourquoi il y en a une infinité ;", "reconnaître une forme composée."],
  avant: [r`Les dérivées : $(x^2)' = 2x$, $(x^3)' = 3x^2$, $(\mathrm e^x)' = \mathrm e^x$, $(\ln x)' = \dfrac{1}{x}$.`, r`$(\mathrm e^u)' = u'\mathrm e^u$ et $(\ln u)' = \dfrac{u'}{u}$`],
};
export const etapes = [
  ...partie("1. La question à l'envers", [
    { titre: "Qui a été dérivé ?", ...E("Quelqu'un a dérivé une fonction et a trouvé $2x$.", null, choix("Quelle fonction a-t-il pu dériver ?", ["$x^2$", "$2$", "$2x^2$"], 0, "$(x^2)' = 2x$.", { 1: "Tu as dérivé $2x$ au lieu de remonter.", 2: "$(2x^2)' = 4x$." })) },
    cours("Une primitive", "Une **primitive** de $f$ est une fonction dont la dérivée est $f$. On la note souvent $F$ :\n\n$$F' = f$$\n\n$x^2$ est une primitive de $2x$.\n\nMais $x^2 + 5$ aussi, puisque la dérivée de 5 est 0. Et $x^2 - 1$ aussi. Une fonction a donc une **infinité** de primitives."),
    { titre: "Toute une famille", ...E("Ces courbes ont toutes les mêmes pentes. Elles sont juste décalées vers le haut ou vers le bas. On passe de l'une à l'autre en ajoutant un nombre $c$, une **constante**.", decale, but("Trouve la primitive de $2x$ qui passe par le point $A(1\\,;3)$.", (s) => s.c === 2, { c: 2 }, "$F(1) = 3$, donc $1^2 + c = 3$ et $c = 2$. Une seule information suffit pour choisir la bonne.")) },
  ]),
  ...partie("2. Les primitives à connaître", [
    cours("Pour $x^n$", "En dérivant, l'exposant diminue de 1. En remontant, il **augmente** de 1.\n\n" + r`$x^3$ vient de $x^4$. Mais $(x^4)' = 4x^3$ : il y a un 4 en trop, donc on divise par 4.` + "\n\n" + r`$$x^n \;\longrightarrow\; \dfrac{x^{n+1}}{n+1}$$` + "\n\nOn ajoute 1 à l'exposant, puis on divise par le nouvel exposant."),
    { titre: "Le tableau à l'envers", ...E("Lis tes dérivées de droite à gauche.", null, paires("Associe chaque fonction à une primitive.", [["$x^2$", r`$\dfrac{x^3}{3}$`], [r`$\mathrm e^x$`, r`$\mathrm e^x$`], [r`$\dfrac{1}{x}$, pour $x > 0$`, r`$\ln x$`], [r`$\cos x$`, r`$\sin x$`], [r`$\sin x$`, r`$-\cos x$`]], r`Pour $\sin x$ : la dérivée de $\cos x$ est $-\sin x$, donc il faut un moins pour corriger.`)) },
    { titre: "Terme par terme", ...E("Pour une somme, on traite chaque morceau. Un nombre devant reste devant.", null, pas(r`Trouve une primitive de $f(x) = 6x^2 - 4x + 5$.`, [["$6x^2$", [["$2x^3$", true], ["$12x$", false, "Ça, c'est la dérivée."]], r`$6 \times \dfrac{x^3}{3}$ ?`], ["$-4x$", [["$-2x^2$", true], ["$-4x^2$", false, "Dérive pour vérifier : tu trouverais $-8x$."]], r`$-4 \times \dfrac{x^2}{2}$ ?`], ["$5$", [["$5x$", true], ["$0$", false, "$0$ est la dérivée de 5. On cherche ce qui donne 5."]], "Et le nombre seul ?"]], "$F(x) = 2x^3 - 2x^2 + 5x$", "Le bon réflexe : **dériver** le résultat pour vérifier. Ça prend cinq secondes.")) },
  ]),
  ...partie("3. Avec une fonction dedans", [
    { titre: "Une exponentielle", ...E(r`$(\mathrm e^{3x})' = 3\,\mathrm e^{3x}$ : il sort un 3 en trop. Que faire pour le compenser ?`, null, choix(r`Quelle est une primitive de $\mathrm e^{3x}$ ?`, [r`$\dfrac{1}{3}\mathrm e^{3x}$`, r`$3\,\mathrm e^{3x}$`, r`$\mathrm e^{3x}$`], 0, r`On vérifie : $\left(\dfrac{1}{3}\mathrm e^{3x}\right)' = \dfrac{1}{3} \times 3\,\mathrm e^{3x} = \mathrm e^{3x}$.`, { 1: "Là, tu as dérivé." })) },
    { titre: "Reconnaître $u$ et $u'$", ...E("Les formules des composées, lues à l'envers. On cherche une fonction $u$ dont la dérivée $u'$ est **déjà là**.", null, paires("Associe chaque forme à une primitive.", [[r`$u'\,\mathrm e^u$`, r`$\mathrm e^u$`], [r`$\dfrac{u'}{u}$, avec $u > 0$`, r`$\ln u$`], [r`$u'\,u^2$`, r`$\dfrac{u^3}{3}$`], [r`$\dfrac{u'}{2\sqrt u}$`, r`$\sqrt u$`]], "")) },
    exemple("Quand il manque un nombre", r`Une primitive de $f(x) = \dfrac{x}{x^2 + 1}$.`, [["$u = x^2 + 1$ et $u' = 2x$", "En bas, on reconnaît $u$. En haut, on aimerait avoir $2x$."], ["On a $x$, pas $2x$", "Il manque un facteur 2."], [r`$f(x) = \dfrac{1}{2} \times \dfrac{2x}{x^2 + 1}$`, r`On met le 2, et on compense avec $\dfrac{1}{2}$ devant. Rien n'a changé.`], [r`$F(x) = \dfrac{1}{2}\ln(x^2 + 1)$`, r`$\dfrac{u'}{u}$ donne $\ln u$. Le $\dfrac{1}{2}$ reste devant.`]]),
    { titre: "À toi", ...E(r`$u = x^2$, donc $u' = 2x$.`, null, choix(r`Quelle est une primitive de $x\,\mathrm e^{x^2}$ ?`, [r`$\dfrac{1}{2}\mathrm e^{x^2}$`, r`$\mathrm e^{x^2}$`, r`$2\,\mathrm e^{x^2}$`, r`$\dfrac{x^2}{2}\mathrm e^{x^2}$`], 0, r`$x\,\mathrm e^{x^2} = \dfrac{1}{2} \times 2x\,\mathrm e^{x^2}$.`, { 1: r`Sa dérivée est $2x\,\mathrm e^{x^2}$ : deux fois trop.` })) },
    { titre: "Vérifier", ...E("Pas besoin de savoir la trouver pour savoir si elle est juste : on dérive.", null, tri("Est-ce bien une primitive ?", ["Oui", "Non"], [[r`$x \ln x - x$ pour $\ln x$`, 0], [r`$\dfrac{x^4}{3}$ pour $x^3$`, 1], [r`$-\mathrm e^{-x}$ pour $\mathrm e^{-x}$`, 0], [r`$-\dfrac{1}{x}$ pour $\dfrac{1}{x^2}$`, 0]], r`$(x \ln x - x)' = \ln x + 1 - 1 = \ln x$.`)) },
  ]),
  ...partie("4. De la vitesse à la distance", [
    { titre: "La voiture", ...E("Une voiture démarre. Sa vitesse, en m/s, est $v(t) = 6t$.", null, nombre("Quelle distance a-t-elle parcourue au bout de 5 s ?", 75, r`La position est une primitive de la vitesse : $d(t) = 3t^2$, avec $d(0) = 0$. Donc $d(5) = 75$ m.`, { u: "m", i: "Trouve une primitive de $6t$, puis remplace $t$ par 5." })) },
  ]),
];
export const defi = [E(r`**Défi.** $F$ est la primitive de $f(x) = 3x^2 + \dfrac{2}{x}$, pour $x > 0$, telle que $F(1) = 4$.`, null, nombre(r`On écrit $F(x) = x^3 + 2\ln x + c$. Que vaut $c$ ?`, 3, r`$F(1) = 1 + 0 + c = 4$, donc $c = 3$.`, { i: r`$\ln 1 = 0$.` }))];
export const fiche = {
  idee: "Trouver une primitive, c'est retrouver la fonction avant qu'on la dérive.",
  cours: [["Définition", "$F$ est une primitive de $f$ quand $F' = f$. Toutes les autres sont $F + c$, avec $c$ constante."], ["Primitives de base", r`$x^n \to \dfrac{x^{n+1}}{n+1}$` + "\n\n" + r`$\dfrac{1}{x} \to \ln x$ (pour $x > 0$)` + "\n\n" + r`$\mathrm e^x \to \mathrm e^x$ et $\mathrm e^{ax} \to \dfrac{1}{a}\mathrm e^{ax}$` + "\n\n" + r`$\cos x \to \sin x$ et $\sin x \to -\cos x$`], ["Avec $u$", r`$u'\mathrm e^u \to \mathrm e^u$` + "\n\n" + r`$\dfrac{u'}{u} \to \ln u$` + "\n\n" + r`$u'u^n \to \dfrac{u^{n+1}}{n+1}$` + "\n\n" + r`$\dfrac{u'}{2\sqrt u} \to \sqrt u$`]],
  methodes: [["Trouver une primitive avec $u$", ["Repère $u$ : dans l'exponentielle, au dénominateur, sous la puissance.", "Calcule $u'$ et cherche-le dans la fonction.", "S'il manque un nombre, ajoute-le et compense devant.", "Applique la formule, puis dérive pour vérifier."], r`$\dfrac{x}{x^2 + 1} = \dfrac{1}{2} \times \dfrac{2x}{x^2 + 1}$ donne $\dfrac{1}{2}\ln(x^2 + 1)$.`], ["Trouver **la** primitive avec une condition", ["Écris $F(x) + c$.", "Remplace par la condition.", "Trouve $c$."], "$x^2 + c$ avec $F(1) = 3$ : $c = 2$."]],
  pieges: [["Dériver au lieu de remonter.", "Vérifie toujours en dérivant ta réponse."], [r`$\mathrm e^{3x} \to 3\mathrm e^{3x}$`, r`$\dfrac{1}{3}\mathrm e^{3x}$`], [r`Compenser avec un $x$.`, "On ne peut compenser qu'avec un **nombre**, jamais avec $x$."]],
  test: [["Une primitive de $4x^3$ ?", "$x^4$"], [r`Une primitive de $\mathrm e^{-2x}$ ?`, r`$-\dfrac{1}{2}\mathrm e^{-2x}$`], [r`Une primitive de $\dfrac{2x}{x^2 + 5}$ ?`, r`$\ln(x^2 + 5)$`]],
};
export const cartes = [
  formule("Que veut dire « $F$ est une primitive de $f$ » ?", "$F' = f$"),
  formule("Primitive de $x^n$", r`$\dfrac{x^{n+1}}{n+1}$`),
  formule(r`Primitive de $\dfrac{1}{x}$, pour $x > 0$`, r`$\ln x$`),
  formule(r`Primitive de $\mathrm e^{ax}$`, r`$\dfrac{1}{a}\mathrm e^{ax}$`),
  formule(r`Primitives de $\cos x$ et de $\sin x$`, r`$\sin x$` + "\n" + r`$-\cos x$`),
  formule(r`Primitives de $u'\mathrm e^u$ et de $\dfrac{u'}{u}$ (avec $u > 0$)`, r`$\mathrm e^u$` + "\n" + r`$\ln u$`),
  methode("Trouver une primitive avec une fonction $u$ dedans", ["Je repère $u$ et je calcule $u'$", "J'ajoute le nombre qui manque et je compense devant", "J'applique la formule", "Je dérive pour vérifier"]),
];
export const retenir = ["$F$ est une primitive de $f$ si $F' = f$. Les autres sont $F + c$.", r`$x^n \to \dfrac{x^{n+1}}{n+1}$, $\dfrac{1}{x} \to \ln x$, $\mathrm e^{ax} \to \dfrac{1}{a}\mathrm e^{ax}$`, r`$u'\mathrm e^u \to \mathrm e^u$ et $\dfrac{u'}{u} \to \ln u$`];
export const labo = decale;
