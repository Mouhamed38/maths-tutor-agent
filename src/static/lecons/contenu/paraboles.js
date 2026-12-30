import { r, E, choix, nombre, but, paires, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, DOUX, plus } from "./outils.js";
const can = (a, m, k) => r`${a === 1 ? "" : a === -1 ? "-" : fr(a)}${m ? `(x ${m > 0 ? "-" : "+"} ${fr(Math.abs(m))})^2` : "x^2"} ${plus(k)}`;
const reglable = (init, cible, p = {}) => ["repere", { x: [-6, 6], y: [-6, 8], h: 330, init, curseurs: { a: { nom: "$a$ (ouverture)", min: -2, max: 2, pas: .5 }, m: { nom: "$\\alpha$ (gauche, droite)", min: -4, max: 4 }, k: { nom: "$\\beta$ (bas, haut)", min: -4, max: 6 } },
  courbes: [...(cible ? [{ f: cible, c: DOUX }] : []), { f: (x, s) => s.a * (x - s.m) ** 2 + s.k }], plus: (d, s) => { if (s.a) { d.seg(s.m, -6, s.m, 8, G, { "stroke-dasharray": "4 5" }); d.pt(s.m, s.k, "S", O); } }, lecture: (s) => s.a ? `$f(x) = ${can(s.a, s.m, s.k)}$` : `$a = 0$ : ce n'est plus une parabole`, ...p }];
const deux = (init, cible, p = {}) => ["repere", { x: [-6, 6], y: [-10, 8], h: 330, init, curseurs: { a: { nom: "$a$", min: -2, max: 2 }, p: { nom: "$x_1$", min: -5, max: 5 }, q: { nom: "$x_2$", min: -5, max: 5 } }, courbes: [...(cible ? [{ f: cible, c: DOUX }] : []), { f: (x, s) => s.a * (x - s.p) * (x - s.q) }], plus: (d, s) => { d.pt(s.p, 0, "", O); d.pt(s.q, 0, "", O); }, lecture: (s) => `$f(x) = ${s.a === 1 ? "" : s.a === -1 ? "-" : fr(s.a)}${s.p ? `(x ${plus(-s.p)})` : "x"}${s.q ? `(x ${plus(-s.q)})` : s.p ? "x" : r`\times x`}$`, ...p }];

const carreCompl = ["libre", { w: 300, h: 200, init: { g: 0 }, curseurs: { g: { nom: "Couper et recoller", max: 100, fmt: () => "" } }, dessine: (sc, s, x) => {
    const t = s.g / 100, c = 100, b = 42; sc.rect(20, 10, c, c, V, { opacity: .8 }); sc.txt(70, 66, "x²", "#0b0d17", { "font-size": 18, "font-weight": 700 });
    sc.rect(20 + c, 10, b, c, B, { opacity: .8 }); sc.txt(20 + c + b / 2, 64, "3x", "#0b0d17", { "font-weight": 700 });
    // La seconde moitié pivote d'un quart de tour pour se glisser sous le carré
    const u = 20 + c + 1.5 * b + (c / 2 - c - 1.5 * b) * t + 45 * Math.sin(Math.PI * t), v = 10 + c / 2 + (c / 2 + b / 2) * t + 30 * Math.sin(Math.PI * t);
    sc.rect(u - b / 2, v - c / 2, b, c, B, { opacity: .8, transform: `rotate(${90 * t} ${u} ${v})` }); sc.txt(u, v + 5, "3x", "#0b0d17", { "font-weight": 700 });
    if (t === 1) { sc.rect(20 + c, 10 + c, b, b, "none", { stroke: O, "stroke-width": 2, "stroke-dasharray": "5 4" }); sc.txt(20 + c + b / 2, 10 + c + b / 2 + 5, "9", O, { "font-weight": 700 }); }
    x.lire(t === 1 ? "$x^2 + 6x = (x + 3)^2 - 9$" : "$x^2 + 6x$, soit $x^2 + 3x + 3x$");
  } }];
const jet = (x) => -x * x + 4 * x;
export const intro = {
  pourquoi: "Un ballon de basket, un jet d'eau, l'arche d'un pont : toutes ces courbes ont la même forme, la **parabole**. Savoir lire et construire une parabole permet de trouver le point le plus haut, le bénéfice maximal ou l'endroit où le ballon retombe.",
  savoir: ["trouver le sommet d'une parabole ;", "passer d'une écriture à une autre ;", "choisir l'écriture qui répond le plus vite à la question."],
  avant: ["Lire les coordonnées d'un point.", r`Développer : $(x + 3)^2 = x^2 + 6x + 9$.`],
};
export const etapes = [
  ...partie("1. Découvrir la parabole", [
    { titre: "Un jet d'eau", ...E("L'eau part du sol, monte, puis retombe. À la distance $x$, elle est à la hauteur $h(x)$, en mètres. Déplace le point le long du jet.", ["repere", { x: [-1, 5], y: [-1, 5], h: 280, courbes: [{ f: jet, dom: [0, 4], c: B }], points: [{ nom: "P", x: 1, y: 3, dom: [0, 4], sur: jet, etiq: "" }], lecture: (s) => `À ${fr(s.P.x)} m : hauteur **${fr(s.P.y)} m**` }], but("Place le point au plus haut du jet.", (s) => s.P.x === 2, { P: { x: 2, y: 4 } }, "Le point le plus haut est $(2\\,;4)$ : à 2 m du départ, l'eau est à 4 m de haut. On l'appelle le **sommet**.")) },
    E("Regarde le jet : la descente est la copie exacte de la montée, retournée comme dans un miroir.", null, nombre("L'eau part de $x = 0$ et retombe en $x = 4$. Où est le sommet ?", 2, "Au milieu : $(0 + 4) \\div 2 = 2$. La parabole est symétrique, et l'axe du miroir passe par le sommet.", { i: "Cherche le milieu entre 0 et 4." })),
    cours("Le vocabulaire", "Une fonction de la forme $f(x) = ax^2 + bx + c$, avec $a \\neq 0$, s'appelle une fonction **du second degré**, ou un **trinôme**. Le mot « second degré » vient du carré, $x^2$.\n\n$a$, $b$ et $c$ sont des nombres fixés, les **coefficients**. Pour $f(x) = 2x^2 - 5x + 1$, on a $a = 2$, $b = -5$ et $c = 1$.\n\nSa courbe est une **parabole**."),
    E("Le signe qui est devant un nombre fait partie du coefficient.", null, choix("Pour $f(x) = -x^2 + 4x - 7$, que valent $a$, $b$ et $c$ ?", ["$a = -1$, $b = 4$, $c = -7$", "$a = 1$, $b = 4$, $c = 7$", "$a = 0$, $b = 4$, $c = -7$"], 0, r`$-x^2$, c'est $-1 \times x^2$ : donc $a = -1$.`, { 1: "Garde les signes avec les nombres.", 2: "S'il n'y avait pas de $x^2$, $a$ serait nul. Ici, il y en a $-1$." })),
  ]),
  ...partie("2. Lire le sommet", [
    { titre: "Trois réglages", ...E("Le premier curseur ouvre ou retourne la parabole. Le deuxième la déplace vers la gauche ou la droite, le troisième vers le bas ou le haut. Amène la courbe violette sur la grise.", reglable({ a: 1, m: 0, k: 0 }, (x) => (x - 2) ** 2 - 3), but("Superpose les deux courbes.", (s) => s.a === 1 && s.m === 2 && s.k === -3, { a: 1, m: 2, k: -3 }, r`Tu as mis le sommet en $(2\,;-3)$, et la formule est devenue $(x - 2)^2 - 3$. Les deux nombres du sommet sont écrits dedans.`, (s) => s.m !== 2 ? "Commence par placer le sommet au bon endroit, de gauche à droite." : "Le sommet doit être à la hauteur $-3$, avec la même ouverture.")) },
    cours("La forme canonique", r`$$f(x) = a(x - \alpha)^2 + \beta$$` + "\n\n" + r`Cette écriture s'appelle la **forme canonique**. $\alpha$ (alpha) et $\beta$ (bêta) sont deux lettres grecques. Le sommet est le point $S(\alpha\,;\beta)$.` + "\n\n" + r`Pourquoi ? Un carré n'est jamais négatif. Il vaut 0 quand $x = \alpha$, et il reste alors $\beta$.` + "\n\nSi $a > 0$, la parabole est tournée vers le haut et le sommet est un **minimum**. Si $a < 0$, elle est tournée vers le bas et le sommet est un **maximum**."),
    E("Attention au signe : on lit le nombre qui **annule** la parenthèse.", null, choix("Quel est le sommet de la parabole d'équation $y = 3(x - 5)^2 + 2$ ?", [r`$(5\,;2)$`, r`$(-5\,;2)$`, r`$(3\,;2)$`, r`$(2\,;5)$`], 0, "$x - 5$ vaut 0 quand $x = 5$, et il reste $y = 2$.", { 1: "Pour quelle valeur de $x$ a-t-on $x - 5 = 0$ ?", 2: "3 règle l'ouverture, pas la position." })),
    E("Et avec un plus dans la parenthèse ?", null, choix("Quel est le sommet pour $y = (x + 4)^2 - 1$ ?", [r`$(-4\,;-1)$`, r`$(4\,;-1)$`, r`$(4\,;1)$`], 0, "$x + 4 = 0$ quand $x = -4$.", { 1: "Remplace $x$ par 4 dans la parenthèse : obtiens-tu 0 ?" })),
    { titre: "À toi, retournée", ...E("La parabole grise est tournée vers le bas : que doit valoir le signe de $a$ ?", reglable({ a: 1, m: 0, k: 0 }, (x) => -.5 * (x + 1) ** 2 + 4), but("Superpose les deux courbes.", (s) => s.a === -.5 && s.m === -1 && s.k === 4, { a: -.5, m: -1, k: 4 }, "$f(x) = -0,5(x + 1)^2 + 4$. $a$ est négatif : le sommet $(-1\\,;4)$ est un maximum.", (s) => s.a >= 0 ? "Elle est tournée vers le bas : $a$ est négatif." : "Place le sommet en $(-1\\,;4)$, puis règle l'ouverture.")) },
  ]),
  ...partie("3. Trouver le sommet par le calcul", [
    exemple("À partir de la forme développée", r`On donne $f(x) = 2x^2 - 12x + 5$. Le sommet a pour abscisse $\alpha = -\dfrac{b}{2a}$. On calcule ensuite sa hauteur en remplaçant $x$ par $\alpha$.`, [["$a = 2$, $b = -12$", "On lit les coefficients, avec leur signe."], [r`$\alpha = -\dfrac{-12}{2 \times 2} = \dfrac{12}{4} = 3$`, "Moins devant $-12$ : cela donne $+12$."], [r`$\beta = f(3) = 2 \times 9 - 12 \times 3 + 5$`, "On remplace $x$ par 3."], ["$\\beta = 18 - 36 + 5 = -13$", "Le sommet est $S(3\\,;-13)$. C'est un minimum, car $a = 2$ est positif."]]),
    { titre: "À toi", ...E(r`$f(x) = x^2 - 8x + 3$, et $\alpha = -\dfrac{b}{2a}$.`, null, nombre(r`Calcule $\alpha$.`, 4, r`$-\dfrac{-8}{2 \times 1} = \dfrac{8}{2} = 4$.`, { i: "$a = 1$ et $b = -8$." })) },
    E(r`Même fonction : $f(x) = x^2 - 8x + 3$ et $\alpha = 4$.`, null, nombre(r`Calcule $\beta = f(4)$.`, -13, r`$16 - 32 + 3 = -13$. Donc $f(x) = (x - 4)^2 - 13$.`, { i: r`$4^2 - 8 \times 4 + 3$.` })),
    { titre: "Sans formule : compléter le carré", ...E("$x^2 + 6x$, c'est un carré de côté $x$ et une bande. Coupe la bande en deux et recolle les morceaux autour du carré.", carreCompl, choix("Une fois recollé, que manque-t-il pour avoir un grand carré de côté $x + 3$ ?", ["Un petit carré de 9", "Un petit carré de 3", "Rien"], 0, r`Il manque un coin de $3 \times 3 = 9$. Donc $x^2 + 6x = (x + 3)^2 - 9$.`, { 1: "Ce coin mesure 3 sur 3." })) },
    E("On vient de voir que $x^2 + 6x = (x + 3)^2 - 9$.", null, choix("Alors $x^2 + 6x + 10 = $ ?", ["$(x + 3)^2 + 1$", "$(x + 3)^2 + 10$", "$(x + 6)^2 - 26$"], 0, "$(x + 3)^2 - 9 + 10 = (x + 3)^2 + 1$. C'est la forme canonique, trouvée sans formule.", { 1: "Il faut enlever le coin de 9 qu'on a ajouté." })),
  ]),
  ...partie("4. La forme factorisée", [
    { titre: "Deux points sur l'axe", ...E("Les nombres où la courbe coupe l'axe horizontal s'appellent les **racines** : ce sont les $x$ pour lesquels $f(x) = 0$. Place les deux points orange.", deux({ a: 1, p: 0, q: 1 }, (x) => (x + 1) * (x - 3)), but("Superpose les deux courbes.", (s) => s.a === 1 && Math.min(s.p, s.q) === -1 && Math.max(s.p, s.q) === 3, { a: 1, p: -1, q: 3 }, r`Les racines sont $-1$ et $3$, et $f(x) = (x + 1)(x - 3)$. Si une parenthèse vaut 0, tout le produit vaut 0.`, "Regarde où la courbe grise coupe l'axe horizontal.")) },
    cours("La forme factorisée", r`$$f(x) = a(x - x_1)(x - x_2)$$` + "\n\nIci, $x_1$ et $x_2$ sont les deux racines. Comme la parabole est symétrique, le sommet est juste au milieu des racines."),
    { titre: "À toi", ...E("", null, nombre("Une parabole a pour racines $-2$ et $8$. Quelle est l'abscisse du sommet ?", 3, r`$\dfrac{-2 + 8}{2} = \dfrac{6}{2} = 3$.`, { i: "C'est le milieu : ajoute les deux, puis divise par 2." })) },
    { titre: "Choisir la bonne écriture", ...E("La même fonction peut s'écrire de trois façons. Chacune montre quelque chose.", null, paires("Quelle écriture répond le plus vite à chaque question ?", [["Quel est le minimum ?", "$(x - 1)^2 - 4$"], ["Où coupe-t-elle l'axe horizontal ?", "$(x + 1)(x - 3)$"], ["Que vaut $f(0)$ ?", "$x^2 - 2x - 3$"]], "Canonique : le sommet. Factorisée : les racines. Développée : $f(0) = c$. Développe les deux premières, tu retrouveras la troisième.")) },
  ]),
];
export const defi = [E("**Défi.** Une parabole a pour sommet $S(2\\,;-4)$ et passe par $A(0\\,;8)$.", null, nombre("Que vaut $a$ ?", 3, r`$f(x) = a(x - 2)^2 - 4$, et $f(0) = 4a - 4$ doit valoir 8. Donc $4a = 12$ et $a = 3$.`, { i: "Écris la forme canonique avec $a$ inconnu, puis remplace $x$ par 0." }))];
export const fiche = {
  idee: "Une fonction du second degré a pour courbe une parabole, symétrique autour de son sommet. Ses trois écritures montrent trois choses : le sommet, les racines, la valeur en 0.",
  cours: [["Forme développée", "$f(x) = ax^2 + bx + c$ avec $a \\neq 0$. On y lit $f(0) = c$."], ["Forme canonique", r`$$f(x) = a(x - \alpha)^2 + \beta$$` + "\n\n" + r`Sommet : $S(\alpha\,;\beta)$, avec $\alpha = -\dfrac{b}{2a}$ et $\beta = f(\alpha)$.`], ["Forme factorisée", r`$$f(x) = a(x - x_1)(x - x_2)$$` + "\n\n$x_1$ et $x_2$ sont les racines. Le sommet est au milieu."], ["Sens", "$a > 0$ : tournée vers le haut, minimum au sommet. $a < 0$ : tournée vers le bas, maximum au sommet."]],
  methodes: [["Trouver le sommet", ["Lis $a$ et $b$ avec leurs signes.", r`Calcule $\alpha = -\dfrac{b}{2a}$.`, r`Calcule $\beta = f(\alpha)$.`], r`$f(x) = 2x^2 - 12x + 5$ : $\alpha = 3$, $\beta = -13$, donc $S(3\,;-13)$.`],
    ["Mettre sous forme canonique sans formule", ["Prends la moitié du nombre devant $x$.", "Écris le carré, puis enlève le coin ajouté.", "Regroupe les nombres."], "$x^2 + 6x + 10 = (x + 3)^2 - 9 + 10 = (x + 3)^2 + 1$"]],
  pieges: [["Lire le sommet de $(x + 4)^2 - 1$ en $x = 4$.", "$x + 4 = 0$ quand $x = -4$."], ["Oublier le signe de $b$.", "Dans $2x^2 - 12x + 5$, $b = -12$."], [r`Calculer $\alpha = -\dfrac{b}{2} \times a$.`, "On divise par $2a$ en entier."]],
  test: [["Sommet de $y = -2(x - 1)^2 + 7$ ? Minimum ou maximum ?", "$S(1\\,;7)$, un maximum car $a = -2$."], [r`$f(x) = x^2 + 4x - 1$ : que vaut $\alpha$ ?`, r`$-\dfrac{4}{2} = -2$`], ["Racines 1 et 7 : abscisse du sommet ?", "4"], ["Complète le carré : $x^2 + 10x$", "$(x + 5)^2 - 25$"]],
};
export const cartes = [
  formule("Forme canonique et sommet d'une parabole", r`$f(x) = a(x - \alpha)^2 + \beta$` + "\n" + r`Sommet : $S(\alpha\,;\beta)$`),
  formule("Abscisse du sommet de $ax^2 + bx + c$", r`$\alpha = -\dfrac{b}{2a}$`),
  formule("Que dit le signe de $a$ pour une parabole ?", "$a > 0$ : tournée vers le haut, minimum\n$a < 0$ : tournée vers le bas, maximum"),
  formule("Forme factorisée d'un trinôme de racines $x_1$ et $x_2$", "$a(x - x_1)(x - x_2)$"),
  formule("Où est le sommet par rapport aux racines ?", r`Au milieu : $\dfrac{x_1 + x_2}{2}$`),
  methode("Trouver le sommet de $ax^2 + bx + c$", ["Je lis $a$ et $b$ avec leurs signes", r`Je calcule $\alpha = -\dfrac{b}{2a}$`, r`Je remplace $x$ par $\alpha$ : j'obtiens $\beta$`]),
  methode("Compléter le carré : $x^2 + 6x + 10$", ["Je prends la moitié de 6 : c'est 3", "$x^2 + 6x = (x + 3)^2 - 9$", "J'ajoute 10 : $(x + 3)^2 + 1$"]),
];
export const retenir = [r`Forme canonique $a(x - \alpha)^2 + \beta$ : le sommet est $(\alpha\,;\beta)$.`, r`$\alpha = -\dfrac{b}{2a}$ et $\beta = f(\alpha)$.`, "$a > 0$ : minimum. $a < 0$ : maximum."];
export const labo = reglable({ a: 1, m: 2, k: -3 });
