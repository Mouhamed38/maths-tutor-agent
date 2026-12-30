import { r, E, choix, nombre, but, tri, paires, pas, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, O, DOUX, cercleTrigo } from "./outils.js";
const T = ["0", "π/6", "π/4", "π/3", "π/2", "2π/3", "3π/4", "5π/6", "π", "7π/6", "5π/4", "4π/3", "3π/2", "5π/3", "7π/4", "11π/6", "2π"], A = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360].map((a) => a * Math.PI / 180);
const tex = (k) => T[k].replace(/π/g, "\\pi").replace(/^(.*)\/(.*)$/, "\\dfrac{$1}{$2}");
/** Courbe graduée en quarts et sixièmes de π, liée à la pente */
const vague = (nom, f, f1, k0 = 1) => ["libre", { w: 350, h: 190, init: { k: k0 }, curseurs: { k: { nom: "$x$", max: 16, fmt: () => "" } }, dessine: (sc, s, x) => {
  const X = (t) => 15 + 320 * t / (2 * Math.PI), Y = (v) => 88 - 55 * v; for (const v of [-1, 0, 1]) { sc.seg(15, Y(v), 340, Y(v), v ? "#1f2338" : DOUX); if (v) sc.txt(7, Y(v) + 4, v, DOUX, { "font-size": 10 }); }
  T.forEach((t, i) => { sc.seg(X(A[i]), Y(0) - 4, X(A[i]), Y(0) + 4, DOUX); if (i % 4 === 0) sc.txt(X(A[i]), 182, t, i === s.k ? O : DOUX, { "font-size": 11 }); });
  let c = ""; for (let i = 0; i <= 120; i++) { const t = i * Math.PI / 60; c += `${i ? "L" : "M"}${X(t).toFixed(1)} ${Y(f(t)).toFixed(1)}`; } sc.chemin(c, V, { "stroke-width": 2.5 });
  const a = A[s.k], m = f1(a), e = .8 / Math.hypot(1, m); sc.seg(X(a - e), Y(f(a) - m * e), X(a + e), Y(f(a) + m * e), O, { "stroke-width": 3 }); sc.rond(X(a), Y(f(a)), 6, O);
  x.lire(r`$x = ${tex(s.k)}$, $${nom} x ${Math.abs(f(a) * 2 - Math.round(f(a) * 2)) < 1e-9 ? "=" : "\\approx"} ${fr(f(a))}$, pente $${Math.abs(m * 2 - Math.round(m * 2)) < 1e-9 ? "" : "\\approx "}${fr(m)}$`);
} }];
const sin = vague("\\sin", Math.sin, Math.cos), cos = vague("\\cos", Math.cos, (t) => -Math.sin(t), 0);

export const intro = {
  pourquoi: "Une grande roue, une marée, un son : tout ce qui se répète ressemble à une vague. Cette vague, c'est le sinus ou le cosinus. On apprend à la dériver et à résoudre des équations avec le cercle.",
  savoir: [r`dériver $\sin x$ et $\cos x$ ;`, "utiliser la parité et la période ;", "résoudre une équation et une inéquation sur le cercle."],
  avant: [r`Sur le cercle trigonométrique, $\cos x$ se lit à l'horizontale et $\sin x$ à la verticale.`, r`Un tour complet fait $2\pi$, un quart de tour $\dfrac{\pi}{2}$.`],
};
export const etapes = [
  ...partie("1. Du cercle à la vague", [
    { titre: "La hauteur d'une nacelle", ...E(r`Une nacelle de grande roue tourne. Sa hauteur monte, redescend, passe en bas, remonte : c'est $\sin x$. Déplace $x$.`, sin, but("Place le point tout en haut de la vague.", (s) => s.k === 4, { k: 4 }, r`En $\dfrac{\pi}{2}$, un quart de tour. Un sinus et un cosinus restent toujours entre $-1$ et 1.`)) },
    cours("Ça se répète", r`Après un tour complet, on est revenu au même point. La vague recommence tous les $2\pi$ :` + "\n\n" + r`$$\sin(x + 2\pi) = \sin x$$` + "\n\n" + r`$$\cos(x + 2\pi) = \cos x$$` + "\n\n" + r`On dit que $2\pi$ est leur **période**.`),
    { titre: "Aller plus vite", ...E(r`Avec $\cos(4x)$, on tourne quatre fois plus vite.`, null, choix("Quelle est sa période ?", [r`$\dfrac{\pi}{2}$`, r`$8\pi$`, r`$2\pi$`], 0, r`On fait un tour quatre fois plus vite : $\dfrac{2\pi}{4} = \dfrac{\pi}{2}$.`, { 1: "Plus vite, donc le tour dure **moins** longtemps." })) },
    cours("Les symétries", r`$\cos(-x) = \cos x$ : le cosinus est **pair**. Sa courbe est symétrique par rapport à l'axe vertical.` + "\n\n" + r`$\sin(-x) = -\sin x$ : le sinus est **impair**. Sa courbe est symétrique par rapport à l'origine.` + "\n\nPour tester une fonction, on remplace $x$ par $-x$, et on compare avec le départ."),
    { titre: "À toi", ...E("", null, tri("Paire, impaire ou ni l'un ni l'autre ?", ["Paire", "Impaire", "Ni l'un ni l'autre"], [[r`$\cos x + 3$`, 0], [r`$2\sin x$`, 1], [r`$x \sin x$`, 0], [r`$\sin x + \cos x$`, 2], [r`$\cos(2x)$`, 0]], r`$(-x) \times \sin(-x) = (-x) \times (-\sin x) = x \sin x$ : les deux moins s'annulent.`)) },
  ]),
  ...partie("2. Dériver", [
    { titre: "La pente du sinus", ...E("Déplace $x$ et lis la pente de la petite tangente orange.", sin, choix(r`En 0, au sommet, à la descente : à quoi ressemble cette pente ?`, [r`À $\cos x$`, r`À $\sin x$`, "Elle est constante"], 0, r`En 0, la pente vaut $1 = \cos 0$. Au sommet, elle est nulle, comme $\cos \dfrac{\pi}{2}$. En $\pi$, elle vaut $-1 = \cos \pi$.`)) },
    { titre: "La pente du cosinus", ...E("", cos, but(r`Place-toi où la pente de $\cos$ vaut exactement $-1$.`, (s) => s.k === 4, { k: 4 }, r`En $\dfrac{\pi}{2}$, où $\sin$ vaut 1. La pente du cosinus, c'est $-\sin x$.`)) },
    cours("Les deux dérivées", r`$$(\sin x)' = \cos x$$` + "\n\n" + r`$$(\cos x)' = -\sin x$$` + "\n\nLe signe moins est sur la dérivée du **cosinus**. Logique : juste après 0, le cosinus descend.\n\nAvec une fonction dedans, on multiplie par sa dérivée :\n\n" + r`$(\sin u)' = u' \cos u$ et $(\cos u)' = -u' \sin u$.`),
    { titre: "À toi", ...E("", null, paires("Associe chaque fonction à sa dérivée.", [[r`$\sin(3x)$`, r`$3\cos(3x)$`], [r`$\cos(3x)$`, r`$-3\sin(3x)$`], [r`$3\sin x$`, r`$3\cos x$`], [r`$x \sin x$`, r`$\sin x + x\cos x$`]], "La dernière est un produit : $u'v + uv'$.")) },
    { titre: "Étudier une fonction", ...E("", null, pas(r`Variations de $f(x) = x - \sin x$ sur $[0\,;2\pi]$.`, [[r`$f(x) = x - \sin x$`, [[r`$f'(x) = 1 - \cos x$`, true], [r`$f'(x) = 1 + \cos x$`, false, r`$(\sin x)' = \cos x$, et il y a un moins devant.`]], "Dérive."], [r`$f'(x) = 1 - \cos x$, et $\cos x \leqslant 1$`, [[r`$f'(x) \geqslant 0$`, true], ["$f'$ change de signe", false, "On enlève à 1 un nombre qui ne dépasse jamais 1."]], "Quel signe ?"]], "$f$ est croissante.", r`Pour trouver le signe, on pense toujours à : $-1 \leqslant \cos x \leqslant 1$.`)) },
  ]),
  ...partie("3. Résoudre avec le cercle", [
    { titre: "Une équation", ...E(r`On cherche les points du cercle dont le cosinus vaut $\dfrac{1}{2}$. Le cosinus se lit à l'horizontale : on trace une ligne **verticale** à $\dfrac{1}{2}$. Elle touche le cercle en deux points, l'un au-dessus de l'autre.`, cercleTrigo({ montre: "cos", k: 3 }), choix(r`Solutions de $\cos x = \dfrac{1}{2}$ dans $[-\pi\,;\pi]$ ?`, [r`$\dfrac{\pi}{3}$ et $-\dfrac{\pi}{3}$`, r`$\dfrac{\pi}{3}$ seulement`, r`$\dfrac{\pi}{6}$ et $-\dfrac{\pi}{6}$`], 0, r`Le point du bas est $-\dfrac{\pi}{3}$, au même endroit que $\dfrac{5\pi}{3}$ sur la figure.`, { 1: "Il y a aussi un point en bas.", 2: r`$\cos \dfrac{\pi}{6} = \dfrac{\sqrt 3}{2}$.` })) },
    { titre: "Une inéquation", ...E(r`$\cos x \leqslant \dfrac{1}{2}$ : tous les points **à gauche** de la ligne verticale. On lit l'arc de cercle, d'un bout à l'autre.`, cercleTrigo({ montre: "cos", k: 3 }), choix(r`Solutions dans $[-\pi\,;\pi]$ ?`, [r`De $-\pi$ à $-\dfrac{\pi}{3}$, et de $\dfrac{\pi}{3}$ à $\pi$`, r`De $-\dfrac{\pi}{3}$ à $\dfrac{\pi}{3}$`, r`De $\dfrac{\pi}{3}$ à $\pi$ seulement`], 0, r`On écrit $\left[-\pi\,;-\dfrac{\pi}{3}\right] \cup \left[\dfrac{\pi}{3}\,;\pi\right]$.`, { 1: r`Là, le cosinus est plus **grand** que $\dfrac{1}{2}$ : essaie $x = 0$.`, 2: "Et la moitié basse du cercle ?" })) },
    { titre: "Avec le sinus", ...E(r`Le sinus se lit à la verticale : la ligne est donc **horizontale**. Les deux points sont l'un à côté de l'autre.`, cercleTrigo({ montre: "sin", k: 1 }), choix(r`Solutions de $\sin x = \dfrac{1}{2}$ dans $[0\,;2\pi]$ ?`, [r`$\dfrac{\pi}{6}$ et $\dfrac{5\pi}{6}$`, r`$\dfrac{\pi}{6}$ et $-\dfrac{\pi}{6}$`, r`$\dfrac{\pi}{3}$ et $\dfrac{2\pi}{3}$`], 0, r`Même hauteur, à droite et à gauche : $\pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$.`, { 1: r`$-\dfrac{\pi}{6}$ est en bas : son sinus est $-\dfrac{1}{2}$.` })) },
  ]),
];
export const defi = [E(r`**Défi.** Un triangle isocèle a deux côtés de longueur 2, qui forment un angle $x$. Son aire est $2\sin x$.`, null, nombre("Pour quel angle, en degrés, l'aire est-elle maximale ?", 90, r`$2\cos x = 0$ pour $x = \dfrac{\pi}{2}$, soit 90° : le triangle rectangle, d'aire 2.`, { u: "degrés", i: "Pour quel angle le sinus est-il le plus grand ?" }))];
export const fiche = {
  idee: "Le sinus et le cosinus sont des vagues entre $-1$ et 1. Pour résoudre, on revient au cercle.",
  cours: [["Dérivées", r`$(\sin x)' = \cos x$ et $(\cos x)' = -\sin x$` + "\n\n" + r`$(\sin u)' = u'\cos u$ et $(\cos u)' = -u'\sin u$`], ["Période", r`$2\pi$ pour $\cos x$ et $\sin x$. $\dfrac{2\pi}{a}$ pour $\cos(ax)$, avec $a > 0$.`], ["Parité", r`$\cos(-x) = \cos x$ (paire) et $\sin(-x) = -\sin x$ (impaire).`], ["Équations", r`$\cos x = \cos a$ : $x = a$ ou $x = -a$. $\sin x = \sin a$ : $x = a$ ou $x = \pi - a$. À $2\pi$ près.`]],
  methodes: [["Résoudre une équation ou une inéquation", ["Dessine le cercle.", "Cosinus : ligne verticale. Sinus : ligne horizontale.", "Repère les deux points, ou l'arc.", "Écris les angles dans l'intervalle demandé."], r`$\cos x = \dfrac{1}{2}$ : $\pm\dfrac{\pi}{3}$.`], ["Étudier une fonction", ["Réduis l'intervalle grâce à la période et à la parité.", "Dérive.", r`Trouve le signe avec $-1 \leqslant \cos x \leqslant 1$ ou avec le cercle.`], r`$x - \sin x$ : $f' = 1 - \cos x \geqslant 0$.`]],
  pieges: [[r`$(\cos x)' = \sin x$`, r`$-\sin x$`], ["Oublier la deuxième solution.", "Il y a presque toujours deux points sur le cercle."], [r`Période de $\cos(2x)$ : $4\pi$.`, r`$\pi$ : elle va plus vite.`]],
  test: [[r`Dérivée de $\cos(2x)$ ?`, r`$-2\sin(2x)$`], [r`Solutions de $\sin x = 0$ dans $[0\,;2\pi]$ ?`, r`$0$, $\pi$ et $2\pi$`], [r`$f(x) = \sin(3x)$ : période ?`, r`$\dfrac{2\pi}{3}$`]],
};
export const cartes = [
  formule(r`Dérivée de $\sin x$`, r`$\cos x$`),
  formule(r`Dérivée de $\cos x$`, r`$-\sin x$`),
  formule(r`Dérivées de $\sin u$ et de $\cos u$`, r`$u'\cos u$` + "\n" + r`$-u'\sin u$`),
  formule(r`$\cos(-x)$ et $\sin(-x)$`, r`$\cos x$ (paire)` + "\n" + r`$-\sin x$ (impaire)`),
  methode(r`Résoudre $\cos x = k$ avec le cercle`, ["Je trace la ligne verticale d'abscisse $k$", "Je repère les deux points : $a$ et $-a$", "J'écris ceux qui sont dans l'intervalle"]),
  formule(r`Période de $\cos(ax)$`, r`$\dfrac{2\pi}{a}$`),
];
export const retenir = [r`$(\sin x)' = \cos x$ et $(\cos x)' = -\sin x$`, r`$\cos$ est paire, $\sin$ est impaire, de période $2\pi$.`, r`$\cos x = \cos a$ sur $[-\pi\,;\pi]$ : $x = a$ ou $x = -a$.`];
export const labo = sin;
