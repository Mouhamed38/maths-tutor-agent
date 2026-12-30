import { r, E, choix, nombre, tri, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, plus, tangente } from "./outils.js";
/** A glisse sur la courbe, et sa pente laisse une trace orange */
const trace = (f, df, y, nom) => ["repere", { x: [-3.5, 3.5], y, h: 320, init: { vus: [] }, courbes: [{ f }], points: [{ nom: "A", x: 0, y: f(0), sur: f, dom: [-3, 3], pas: .5, c: V }], plus: (d, s) => { const a = s.A.x; if (!s.vus.includes(a)) s.vus = [...s.vus, a]; tangente(d, a, f(a), df(a), G); for (const u of s.vus) d.pt(u, df(u), "", O); }, lecture: (s) => `$${nom}$ : en $x = ${fr(s.A.x)}$, la pente vaut $${fr(df(s.A.x))}$ (point orange)` }];
const carre = trace((x) => x * x, (x) => 2 * x, [-7, 10], "f(x) = x^2");

const rect = ["libre", { w: 300, h: 215, init: { h: 4 }, curseurs: { h: { nom: "Agrandir", max: 10, fmt: () => "" } }, dessine: (sc, s, x) => { const w = 190, H = 130, e = 5 * s.h; sc.rect(20, 10, w, H, V, { opacity: .8 }); sc.txt(115, 80, "u × v", "#0b0d17", { "font-weight": 700 }); sc.rect(20 + w, 10, e, H, B); sc.rect(20, 10 + H, w, e, G); sc.rect(20 + w, 10 + H, e, e, O); if (e > 15) { sc.txt(20 + w + e / 2, 80, "u′v", "#0b0d17", { "font-size": 11, "font-weight": 700 }); sc.txt(115, 14 + H + e / 2, "uv′", "#0b0d17", { "font-size": 11, "font-weight": 700 }); } x.lire("Bandes : $u'v$ et $uv'$. Le coin devient négligeable."); } }];
export const intro = {
  pourquoi: "On sait calculer la pente d'une courbe **en un point**, mais c'est long. La fonction dérivée donne la pente **partout à la fois**, avec quelques règles simples. C'est l'outil le plus utilisé de l'année.",
  savoir: ["dire ce que représente la fonction dérivée ;", "dériver une somme, un produit et un quotient ;", "calculer un nombre dérivé en deux lignes."],
  avant: ["$f'(a)$ est la pente de la tangente au point d'abscisse $a$.", r`Les puissances : $x^3 = x \times x \times x$.`],
};
export const etapes = [
  ...partie("1. Une pente en chaque point", [
    { titre: "La trace des pentes", ...E("Fais glisser A sur la courbe de $x^2$, de gauche à droite. À chaque position, le point orange est placé à une hauteur égale à la **pente** de la tangente. Regarde comment les points orange s'alignent.", carre, choix("Que vaut la pente en $x = 3$ ? Lis-la sous la figure.", ["6", "9", "3"], 0, "En $x = 1$ la pente vaut 2, en $x = 2$ elle vaut 4, en $x = 3$ elle vaut 6 : c'est toujours le double de $x$.", { 1: "9, c'est la hauteur de la courbe. On cherche la pente." })) },
    cours("La fonction dérivée", "À chaque $x$, on associe la pente de la courbe en ce point. On obtient une nouvelle fonction : la **fonction dérivée**, notée $f'$.\n\nPour $f(x) = x^2$, la pente en $x$ vaut toujours $2x$. On écrit $f'(x) = 2x$.\n\nPlus besoin de recommencer le calcul en chaque point : la pente en 10 vaut $f'(10) = 20$."),
    { titre: "À toi", ...E("$f(x) = x^2$ et $f'(x) = 2x$.", null, nombre("Quelle est la pente de la courbe au point d'abscisse $-4$ ?", -8, r`$f'(-4) = 2 \times (-4) = -8$. C'est négatif : la courbe descend.`, { i: "Remplace $x$ par $-4$ dans $2x$." })) },
  ]),
  ...partie("2. Les dérivées de base", [
    { titre: "Les plus simples", ...E("Pense à la pente.\n\nLa courbe de $f(x) = 7$ est une droite horizontale. La courbe de $f(x) = 5x$ est une droite qui monte de 5 quand on avance de 1.", null, paires("Associe chaque fonction à sa dérivée.", [["$7$", "$0$"], ["$5x$", "$5$"], ["$-3x$", "$-3$"], ["$x$", "$1$"]], "Un nombre seul ne varie pas : sa dérivée est 0. Pour une droite, la pente est la même partout.")) },
    cours("La règle des puissances", r`$$(x^n)' = n x^{n-1}$$` + "\n\nL'exposant **descend devant**, puis il **diminue de 1**.\n\n$x^2$ donne $2x$.\n\n$x^3$ donne $3x^2$.\n\n$x^4$ donne $4x^3$."),
    { titre: "À toi", ...E("", null, choix("Quelle est la dérivée de $x^5$ ?", ["$5x^4$", "$5x^5$", "$x^4$", "$4x^5$"], 0, "Le 5 descend devant, et l'exposant passe de 5 à 4.", { 1: "L'exposant doit diminuer de 1.", 2: "Le 5 doit descendre devant." })) },
    cours("Quand il y a un nombre devant", "Le nombre qui multiplie **reste**, et on multiplie.\n\n" + r`$4x^3$ donne $4 \times 3x^2 = 12x^2$.` + "\n\nEt pour une somme, on dérive **chaque morceau séparément**."),
    exemple("Dériver un polynôme", "$f(x) = 4x^3 - 5x^2 + 2x - 9$", [[r`$4x^3$ donne $4 \times 3x^2 = 12x^2$`, "Le 3 descend et multiplie le 4."], [r`$-5x^2$ donne $-5 \times 2x = -10x$`, "On garde le signe."], ["$2x$ donne $2$", "La pente de $2x$."], ["$-9$ donne $0$", "Un nombre seul disparaît."], ["$f'(x) = 12x^2 - 10x + 2$", "On rassemble les morceaux."]]),
    { titre: "À toi", ...E("", null, pas("Dérive $f(x) = 2x^3 + 4x^2 - 7x + 1$.", [["$2x^3$", [["$6x^2$", true], ["$6x^3$", false, "L'exposant diminue de 1."], ["$2x^2$", false, "Le 3 descend et multiplie le 2."]], "Le premier morceau ?"], ["$6x^2$, puis $+4x^2$", [["$+8x$", true], ["$+4x$", false, r`$4 \times 2 = 8$.`]], "Le deuxième ?"], ["$6x^2 + 8x$, puis $-7x + 1$", [["$-7$", true], ["$-7 + 1$", false, "Le nombre seul disparaît."], ["$-7x$", false, "La pente de $-7x$ est $-7$."]], "Et la fin ?"]], "$f'(x) = 6x^2 + 8x - 7$", "")) },
    { titre: "Trouver une pente en deux lignes", ...E("$f(x) = x^3 - 4x$. On dérive d'abord, on remplace **ensuite**.", null, nombre("Calcule $f'(2)$.", 8, "$f'(x) = 3x^2 - 4$, puis $f'(2) = 12 - 4 = 8$.", { i: "La dérivée est $3x^2 - 4$. Remplace $x$ par 2." })) },
    cours("Deux dérivées à apprendre", r`$$\left(\dfrac{1}{x}\right)' = -\dfrac{1}{x^2}$$` + "\n\n" + r`$$(\sqrt{x})' = \dfrac{1}{2\sqrt{x}}$$` + "\n\n" + r`La première est négative : la courbe de $\dfrac{1}{x}$ descend toujours. La seconde est positive : celle de $\sqrt{x}$ monte toujours, mais de moins en moins vite.`),
    E("", null, choix(r`Quelle est la dérivée de $f(x) = \dfrac{3}{x}$ ? Pense que $\dfrac{3}{x} = 3 \times \dfrac{1}{x}$.`, [r`$-\dfrac{3}{x^2}$`, r`$\dfrac{3}{x^2}$`, "$3$"], 0, "Le 3 reste devant, et on n'oublie pas le signe moins.", { 1: r`La courbe descend : la dérivée de $\dfrac{1}{x}$ est négative.` })),
  ]),
  ...partie("3. Dériver un produit", [
    { titre: "Un rectangle qui grandit", ...E("Un rectangle a pour côtés $u$ et $v$. Son aire est $u \\times v$. Agrandis-le un peu : l'aire gagne deux bandes et un petit coin.", rect, choix("Quand on agrandit très peu, quel morceau devient négligeable ?", ["Le coin orange", "La bande bleue", "La bande verte"], 0, "Le coin est minuscule à côté des bandes. Il reste donc deux morceaux : $u'v$ (la bande bleue) et $uv'$ (la bande verte).")) },
    cours("La formule du produit", "$$(uv)' = u'v + uv'$$\n\nAvec des mots : « la dérivée du premier fois le deuxième, plus le premier fois la dérivée du deuxième ».\n\n" + r`Ce n'est **pas** $u' \times v'$. Teste avec $x \times x = x^2$ : $1 \times 1 = 1$, alors que la bonne réponse est $2x$.`),
    exemple("Un produit fait ensemble", r`$f(x) = x^2(3x - 1)$`, [["$u = x^2$ et $v = 3x - 1$", "On nomme les deux facteurs."], ["$u' = 2x$ et $v' = 3$", "On les dérive chacun de leur côté."], [r`$f'(x) = 2x(3x - 1) + x^2 \times 3$`, "$u'v + uv'$, dans cet ordre."], ["$f'(x) = 6x^2 - 2x + 3x^2$", "On développe."], ["$f'(x) = 9x^2 - 2x$", "On regroupe."]]),
    { titre: "À toi", ...E("", null, pas(r`Dérive $f(x) = (2x + 1)(x - 5)$.`, [["$u = 2x + 1$ et $v = x - 5$", [["$u' = 2$ et $v' = 1$", true], ["$u' = 3$ et $v' = -5$", false, "Les nombres seuls disparaissent."]], "Les deux dérivées ?"], ["$u'v + uv'$", [[r`$2(x - 5) + (2x + 1) \times 1$`, true], [r`$2 \times 1$`, false, "Ça, c'est $u'v'$ : ce n'est pas la formule."]], "Remplace dans la formule."], ["$2x - 10 + 2x + 1$", [["$4x - 9$", true], ["$4x - 11$", false, "$-10 + 1 = -9$."]], "Regroupe."]], "$f'(x) = 4x - 9$", "")) },
  ]),
  ...partie("4. Dériver un quotient", [
    exemple("La formule du quotient", r`$$\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$$` + "\n\n" + r`Elle ressemble au produit, avec un **moins**, et on divise par $v^2$. Exemple : $f(x) = \dfrac{x}{x + 1}$.`, [["$u = x$ et $v = x + 1$", "Le haut et le bas."], ["$u' = 1$ et $v' = 1$", "Leurs dérivées."], [r`$f'(x) = \dfrac{1 \times (x + 1) - x \times 1}{(x + 1)^2}$`, "À cause du moins, l'ordre est important : on commence par $u'v$."], [r`$f'(x) = \dfrac{1}{(x + 1)^2}$`, "En haut, $x + 1 - x = 1$. On garde le bas en carré, sans développer."]]),
    { titre: "À toi", ...E(r`$f(x) = \dfrac{3x}{x + 2}$ : $u = 3x$, $v = x + 2$, donc $u' = 3$ et $v' = 1$.`, null, choix("Quelle est la dérivée ?", [r`$\dfrac{6}{(x + 2)^2}$`, r`$\dfrac{-6}{(x + 2)^2}$`, "$3$", r`$\dfrac{6x + 6}{(x + 2)^2}$`], 0, r`En haut : $3(x + 2) - 3x \times 1 = 6$.`, { 1: "Tu as échangé les deux termes : on commence par $u'v$.", 2: "On ne dérive pas le haut et le bas séparément.", 3: "Il y a un moins entre les deux termes." })) },
    { titre: "Choisir la bonne formule", ...E("Regarde ce qui relie les deux grands morceaux : un plus, un fois, ou une barre de fraction.", null, tri("Quelle formule utiliser ?", ["Somme", "Produit", "Quotient"], [[r`$x^2 + \sqrt{x}$`, 0], [r`$x\sqrt{x}$`, 1], [r`$\dfrac{2x - 1}{x + 3}$`, 2], [r`$(x^2 + 1)(x - 4)$`, 1], [r`$x^3 - \dfrac{1}{x}$`, 0]], "")) },
  ]),
];
export const defi = [E("**Défi.** Quand on remplace $x$ par $ax + b$, la pente est multipliée par $a$ : la dérivée de $g(ax + b)$ est $a\\,g'(ax + b)$.", null, choix("Dérive $f(x) = (5x - 2)^3$.", ["$15(5x - 2)^2$", "$3(5x - 2)^2$", "$15x^2$"], 0, r`La dérivée de $x^3$ est $3x^2$, et $a = 5$ : $5 \times 3(5x - 2)^2 = 15(5x-2)^2$.`, { 1: "Il manque le facteur 5." }))];
export const fiche = {
  idee: "La fonction dérivée $f'$ donne la pente de la courbe en chaque point. On la calcule avec un petit tableau de dérivées et trois règles.",
  cours: [["Dérivées à connaître", r`un nombre $k$ : $0$` + "\n\n$ax + b$ : $a$\n\n$x^2$ : $2x$\n\n$x^3$ : $3x^2$\n\n$x^n$ : $nx^{n-1}$\n\n" + r`$\dfrac{1}{x}$ : $-\dfrac{1}{x^2}$` + "\n\n" + r`$\sqrt{x}$ : $\dfrac{1}{2\sqrt{x}}$`], ["Somme et coefficient", "$(u + v)' = u' + v'$ et $(ku)' = k\\,u'$"], ["Produit", "$(uv)' = u'v + uv'$"], ["Quotient", r`$\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$`]],
  methodes: [["Dériver un polynôme", ["Traite chaque morceau séparément.", "L'exposant descend et multiplie, puis il diminue de 1.", "Les nombres seuls disparaissent."], "$4x^3 - 5x^2 + 2x - 9$ donne $12x^2 - 10x + 2$."],
    ["Dériver un produit ou un quotient", ["Écris $u$ et $v$.", "Calcule $u'$ et $v'$ à part.", "Remplace dans la formule, avec des parenthèses.", "Développe le haut et regroupe."], r`$x^2(3x - 1)$ : $2x(3x - 1) + 3x^2 = 9x^2 - 2x$.`],
    ["Calculer $f'(a)$", ["Dérive d'abord.", "Remplace $x$ par $a$ ensuite."], "$f(x) = x^3 - 4x$ : $f'(x) = 3x^2 - 4$, donc $f'(2) = 8$."]],
  pieges: [["$(uv)' = u'v'$", "$(uv)' = u'v + uv'$. Teste avec $x \\times x$."], ["Garder le nombre seul : $x^2 + 5$ donne $2x + 5$.", "Un nombre seul a une dérivée nulle : $2x$."], ["Remplacer $x$ avant de dériver.", "On obtiendrait un nombre, et sa dérivée serait 0."]],
  test: [["Dérive $3x^2 - 7x + 4$.", "$6x - 7$"], ["Dérive $x^4 + 2x^3$.", "$4x^3 + 6x^2$"], ["Dérive $(x + 1)(x - 2)$ avec la formule du produit.", r`$1 \times (x - 2) + (x + 1) \times 1 = 2x - 1$`], [r`Dérive $\dfrac{1}{x} + \sqrt{x}$.`, r`$-\dfrac{1}{x^2} + \dfrac{1}{2\sqrt{x}}$`]],
};
export const cartes = [
  formule("Dérivée de $x^n$", "$nx^{n-1}$\nExemple : $x^3$ donne $3x^2$"),
  formule("Dérivée d'un nombre seul, et de $ax + b$", "Un nombre seul : $0$\n$ax + b$ : $a$"),
  formule(r`Dérivée de $\dfrac{1}{x}$`, r`$-\dfrac{1}{x^2}$`),
  formule(r`Dérivée de $\sqrt{x}$`, r`$\dfrac{1}{2\sqrt{x}}$`),
  formule("Dérivée d'un produit $uv$", "$u'v + uv'$"),
  formule(r`Dérivée d'un quotient $\dfrac{u}{v}$`, r`$\dfrac{u'v - uv'}{v^2}$`),
  methode("Dériver un produit ou un quotient", ["J'écris $u$ et $v$", "Je calcule $u'$ et $v'$ à part", "Je remplace dans la formule avec des parenthèses", "Je développe et je regroupe"]),
];
export const retenir = [r`$x^n$ donne $nx^{n-1}$. Un nombre seul donne 0.`, "$(uv)' = u'v + uv'$", r`$\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$`];
export const labo = carre;
