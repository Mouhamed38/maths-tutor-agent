import { r, E, choix, nombre, but, tri, paires, partie, exemple, cours, formule, methode } from "../dsl.js";
import { V, B, G, O, R, DOUX, angleTex, cercleTrigo } from "./outils.js";
const N = ["0", "π/6", "π/3", "π/2", "2π/3", "5π/6", "π", "7π/6", "4π/3", "3π/2", "5π/3", "11π/6", "2π"], T = [0, 1, 3, 4, 5, 7, 8, 9, 11, 12, 13, 15, 16];
const deroule = (sinus) => ["libre", { w: 360, h: 190, init: { t: 0 }, curseurs: { t: { nom: "Tourner", max: 12, fmt: () => "" } }, dessine: (sc, s, x) => {
  const R = 45, cx = 55, cy = 92, X = (k) => 125 + 18.5 * k, f = sinus ? Math.sin : Math.cos, a = s.t * Math.PI / 6, c = sinus ? G : B;
  sc.rond(cx, cy, R, "none", { stroke: V, "stroke-width": 2 }); sc.seg(5, cy, 352, cy, DOUX, { "stroke-width": 1 }); sc.seg(cx, 38, cx, 146, DOUX, { "stroke-width": 1 });
  for (const v of [1, -1]) { sc.seg(X(0), cy - v * R, X(12), cy - v * R, "#1f2338"); sc.txt(116, cy - v * R + 4, v, DOUX, { "font-size": 10 }); }
  for (let k = 0; k <= 12; k++) { sc.seg(X(k), cy - 4, X(k), cy + 4, DOUX); if (k % 3 === 0) sc.txt(X(k), 160, N[k], k === s.t ? O : DOUX, { "font-size": 11 }); }
  const px = cx + R * Math.cos(a), py = cy - R * Math.sin(a); sc.seg(cx, cy, px, py, DOUX);
  if (sinus) { sc.seg(px, cy, px, py, c, { "stroke-width": 4 }); sc.seg(px, py, X(s.t), py, c, { "stroke-dasharray": "3 4", "stroke-width": 1.5 }); } else sc.seg(cx, cy, px, cy, c, { "stroke-width": 4 });
  sc.rond(px, py, 6, O); let d = ""; for (let i = 0; i <= s.t * 6; i++) d += `${i ? "L" : "M"}${X(i / 6)} ${cy - R * f(i * Math.PI / 36)}`; sc.chemin(d, c);
  sc.seg(X(s.t), cy, X(s.t), cy - R * f(a), c, { "stroke-width": 4 }); sc.rond(X(s.t), cy - R * f(a), 5, O);
  x.lire(`$x = ${angleTex(T[s.t])}$, et la hauteur de la courbe est $\\${sinus ? "sin" : "cos"} x$`);
} }];

export const intro = {
  pourquoi: "Dans une grande roue, à quelle hauteur es-tu après un quart de tour ? Le **sinus** donne la hauteur, le **cosinus** la position de gauche à droite. Avec eux, on décrit tout ce qui tourne ou qui oscille.",
  savoir: [r`lire $\cos x$ et $\sin x$ sur le cercle ;`, "retrouver les valeurs exactes sans tableau ;", r`résoudre $\cos x = \dfrac{1}{2}$ avec un dessin.`],
  avant: [r`Placer un angle en radians sur le cercle : $\pi$ est à gauche, $\dfrac{\pi}{2}$ en haut.`, "Lire les coordonnées d'un point."],
};
export const etapes = [
  ...partie("1. Deux ombres", [
    { titre: "La grande roue", ...E("Un point tourne sur le cercle de rayon 1. Tourne-le, et regarde ses deux ombres : la bleue sur l'axe horizontal, la verte sur l'axe vertical.", cercleTrigo({ k: 1 }), but("Amène le point tout en haut.", (s) => s.k === 4, { k: 4 }, "Tout en haut, l'ombre bleue a disparu : elle vaut 0. L'ombre verte est la plus longue possible : elle vaut 1.")) },
    cours("Cosinus et sinus", r`Chaque nombre $x$ donne un point du cercle. Ce point a deux coordonnées :` + "\n\n" + r`la première, horizontale, s'appelle le **cosinus** de $x$, noté $\cos x$ ;` + "\n\n" + r`la seconde, verticale, s'appelle le **sinus** de $x$, noté $\sin x$.` + "\n\n" + r`Le point est donc $(\cos x\,;\sin x)$. Comme le cercle a pour rayon 1, ces deux nombres sont toujours entre $-1$ et $1$.`, cercleTrigo({ k: 1 })),
    E("Aide-toi du cercle : pense à la position du point.", cercleTrigo({ k: 0 }), paires("Associe.", [[r`$\cos 0$`, "$1$"], [r`$\sin 0$`, "$0$"], [r`$\cos \pi$`, "$-1$"]], r`En $x = 0$ le point est à droite, en $(1\,;0)$. En $x = \pi$ il est à gauche, en $(-1\,;0)$.`)),
    { titre: "Les signes", ...E("À droite du cercle, le cosinus est positif ; à gauche, il est négatif. En haut, le sinus est positif ; en bas, il est négatif.", cercleTrigo({ k: 5 }), choix(r`Où a-t-on $\cos x < 0$ et $\sin x > 0$ ?`, ["En haut à gauche", "En haut à droite", "En bas à gauche"], 0, r`Cosinus négatif : à gauche. Sinus positif : en haut. C'est entre $\dfrac{\pi}{2}$ et $\pi$.`)) },
  ]),
  ...partie("2. Les valeurs exactes", [
    { titre: "Trois longueurs à retenir", ...E(r`Entre 0 et $\dfrac{\pi}{2}$, il n'y a que trois longueurs d'ombre à connaître : la courte $\dfrac{1}{2}$, la moyenne $\dfrac{\sqrt 2}{2} \approx 0,71$ et la longue $\dfrac{\sqrt 3}{2} \approx 0,87$. Passe sur 30°, 45° et 60°.`, cercleTrigo({ k: 1, montre: "deg cos sin" }), choix(r`À $\dfrac{\pi}{6}$ (30°), le point est bas. Que vaut $\sin\dfrac{\pi}{6}$ ?`, [r`$\dfrac{1}{2}$`, r`$\dfrac{\sqrt 3}{2}$`, r`$\dfrac{\sqrt 2}{2}$`], 0, "Le point est bas, donc l'ombre verticale est la courte. L'ombre horizontale est la longue.", { 1: "La longue, c'est l'ombre horizontale : le cosinus." })) },
    { titre: "À toi, sans regarder", ...E(r`Imagine le point : à $\dfrac{\pi}{3}$ (60°), il est haut et peu avancé. À $\dfrac{\pi}{4}$ (45°), les deux ombres sont égales.`, null, paires("Associe.", [[r`$\cos\dfrac{\pi}{3}$`, r`$\dfrac{1}{2}$`], [r`$\sin\dfrac{\pi}{4}$`, r`$\dfrac{\sqrt{2}}{2}$`], [r`$\cos\dfrac{\pi}{6}$`, r`$\dfrac{\sqrt{3}}{2}$`], [r`$\cos\dfrac{\pi}{2}$`, "$0$"]], "Retiens l'image « courte, moyenne, longue » plutôt qu'un tableau.")) },
    { titre: "Se servir des miroirs", ...E(r`$\dfrac{5\pi}{6}$ est le reflet de $\dfrac{\pi}{6}$ dans un miroir vertical. Va voir les deux positions.`, cercleTrigo({ k: 1 }), choix(r`On sait que $\cos\dfrac{\pi}{6} = \dfrac{\sqrt 3}{2}$. Combien vaut $\cos\dfrac{5\pi}{6}$ ?`, [r`$-\dfrac{\sqrt{3}}{2}$`, r`$\dfrac{\sqrt{3}}{2}$`, r`$-\dfrac{1}{2}$`], 0, "L'ombre a la même longueur, mais de l'autre côté : elle devient négative. Le sinus, lui, ne change pas.")) },
    { titre: "Tourner à l'envers", ...E(r`$-x$ est le reflet de $x$ dans un miroir horizontal : on tourne autant, mais vers le bas.`, null, tri("Vrai ou faux ?", ["Vrai", "Faux"], [[r`$\cos(-x) = \cos x$`, 0], [r`$\sin(-x) = -\sin x$`, 0], [r`$\sin(-x) = \sin x$`, 1], [r`$\cos(x + 2\pi) = \cos x$`, 0]], "L'ombre horizontale ne bouge pas. L'ombre verticale passe de haut en bas : elle change de signe. Et un tour complet ramène au même point.")) },
  ]),
  ...partie("3. Le lien entre les deux", [
    exemple("Pythagore sur le cercle", r`Le rayon, l'ombre bleue et l'ombre verte forment un triangle rectangle. Son grand côté est le rayon, 1. Donc :` + "\n\n" + r`$$\cos^2 x + \sin^2 x = 1$$` + "\n\n" + r`$\cos^2 x$ veut dire $(\cos x)^2$. Exemple : $\cos x = 0,6$, avec $x$ entre 0 et $\dfrac{\pi}{2}$. Cherchons $\sin x$.`, [[r`$0,6^2 + \sin^2 x = 1$`, "On remplace le cosinus."], [r`$\sin^2 x = 1 - 0,36 = 0,64$`, "On isole."], [r`$\sin x = 0,8$ ou $\sin x = -0,8$`, "Deux nombres ont pour carré 0,64."], [r`$\sin x = 0,8$`, r`Entre 0 et $\dfrac{\pi}{2}$, le point est en haut : le sinus est positif.`]]),
    { titre: "À toi", ...E(r`$\sin x = -0,8$, et le point est en bas à droite.`, null, nombre(r`Combien vaut $\cos x$ ?`, .6, r`$\cos^2 x = 1 - 0,64 = 0,36$. À droite, le cosinus est positif : $0,6$.`, { i: r`$\cos^2 x = 1 - 0,64$. Et à droite, quel est le signe du cosinus ?` })) },
  ]),
  ...partie("4. Les courbes", [
    { titre: "Dérouler le cercle", ...E("Fais tourner le point. Sa hauteur est reportée à droite, au fur et à mesure : elle dessine une vague. C'est la courbe de la fonction **sinus**.", deroule(true), but("Tourne jusqu'au point le plus **bas** de la vague.", (s) => s.t === 9, { t: 9 }, r`Le minimum $-1$ est atteint en $\dfrac{3\pi}{2}$, quand le point est tout en bas du cercle.`)) },
    cours("Ça recommence", r`Après un tour, $2\pi$, le point repasse aux mêmes endroits, et la vague recommence à l'identique. On dit que sinus et cosinus sont **périodiques**, de période $2\pi$.`),
    E("Voici la courbe du cosinus. Fais tourner le point.", deroule(false), choix("En quoi est-elle différente de celle du sinus ?", ["C'est la même vague, mais elle démarre en haut", "Elle monte plus haut", "Elle ne se répète pas"], 0, r`$\cos 0 = 1$ : elle démarre à son maximum. C'est la même vague, décalée d'un quart de tour.`)),
  ]),
  ...partie("5. Résoudre une équation", [
    exemple("Avec le dessin", r`On cherche tous les $x$ de $[0\,;2\pi[$ pour lesquels $\cos x = \dfrac{1}{2}$.`, [[r`On marque $\dfrac{1}{2}$ sur l'axe horizontal`, "C'est l'axe du cosinus."], ["On trace la verticale : elle coupe le cercle en 2 points", "Un en haut, un en bas."], [r`En haut : $\dfrac{\pi}{3}$`, "C'est l'angle dont l'ombre horizontale est la courte."], [r`En bas : $2\pi - \dfrac{\pi}{3} = \dfrac{5\pi}{3}$`, "Son reflet, vers le bas."]], cercleTrigo({ k: 3, montre: "cos" })),
    { titre: "À toi, avec le sinus", ...E("Cette fois, on regarde la hauteur du point. Deux points sont à la même hauteur : l'un à droite, l'autre à gauche.", cercleTrigo({ k: 0, montre: "sin" }), choix(r`Quelles sont les solutions de $\sin x = \dfrac{1}{2}$ sur $[0\,;2\pi[$ ?`, [r`$\dfrac{\pi}{6}$ et $\dfrac{5\pi}{6}$`, r`$\dfrac{\pi}{6}$ seulement`, r`$\dfrac{\pi}{3}$ et $\dfrac{5\pi}{3}$`], 0, r`$\dfrac{\pi}{6}$ à droite, et son reflet $\pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$ à gauche.`, { 1: "Regarde aussi à gauche du cercle, à la même hauteur.", 2: r`Là, c'est le cosinus qui vaut $\dfrac{1}{2}$.` })) },
  ]),
];
export const defi = [E("**Défi.** Pense à la hauteur sur le cercle.", cercleTrigo({ k: 0, montre: "sin" }), nombre(r`Combien de solutions a $\sin x = -\dfrac{\sqrt{2}}{2}$ sur $[0\,;4\pi[$ ?`, 4, r`Deux par tour ($\dfrac{5\pi}{4}$ et $\dfrac{7\pi}{4}$), et on fait deux tours : 4.`, { i: "Combien de tours y a-t-il dans cet intervalle ?" }))];
export const fiche = {
  idee: r`Un point tourne sur le cercle de rayon 1. Son abscisse est $\cos x$, son ordonnée est $\sin x$.`,
  cours: [["Définition", r`Le point du cercle associé à $x$ est $(\cos x\,;\sin x)$. Les deux sont entre $-1$ et $1$.`], ["Valeurs exactes", r`$\cos\dfrac{\pi}{6} = \dfrac{\sqrt 3}{2}$ et $\sin\dfrac{\pi}{6} = \dfrac{1}{2}$` + "\n\n" + r`$\cos\dfrac{\pi}{4} = \sin\dfrac{\pi}{4} = \dfrac{\sqrt 2}{2}$` + "\n\n" + r`$\cos\dfrac{\pi}{3} = \dfrac{1}{2}$ et $\sin\dfrac{\pi}{3} = \dfrac{\sqrt 3}{2}$`], ["Pythagore", r`$\cos^2 x + \sin^2 x = 1$`], ["Miroirs", r`$\cos(-x) = \cos x$ et $\sin(-x) = -\sin x$` + "\n\n" + r`$\cos(\pi - x) = -\cos x$ et $\sin(\pi - x) = \sin x$`], ["Période", r`Les courbes se répètent tous les $2\pi$.`]],
  methodes: [["Retrouver une valeur exacte", ["Place le point sur un croquis du cercle.", "Choisis la longueur : courte, moyenne ou longue.", "Choisis le signe : gauche ou bas donnent un moins."], r`$\cos\dfrac{5\pi}{6}$ : ombre longue, à gauche, donc $-\dfrac{\sqrt 3}{2}$.`],
    [r`Résoudre $\cos x = c$ ou $\sin x = c$`, ["Marque $c$ sur l'axe : horizontal pour cos, vertical pour sin.", "Trace la perpendiculaire : elle coupe le cercle en deux points.", "Lis les deux angles, dans l'intervalle demandé."], r`$\cos x = \dfrac{1}{2}$ sur $[0\,;2\pi[$ : $\dfrac{\pi}{3}$ et $\dfrac{5\pi}{3}$.`]],
  pieges: [["Échanger cosinus et sinus.", "Cosinus : horizontal. Sinus : vertical."], ["Ne donner qu'une solution.", "La droite coupe le cercle en deux points."], [r`Oublier le signe avec $\cos^2 x + \sin^2 x = 1$.`, "La racine carrée donne deux valeurs : le quart de cercle décide du signe."]],
  test: [[r`$\sin\dfrac{\pi}{3}$ ?`, r`$\dfrac{\sqrt 3}{2}$`], [r`$\cos\dfrac{3\pi}{4}$ ?`, r`$-\dfrac{\sqrt 2}{2}$`], [r`$\sin\left(-\dfrac{\pi}{6}\right)$ ?`, r`$-\dfrac{1}{2}$`], [r`Résous $\cos x = 0$ sur $[0\,;2\pi[$.`, r`$\dfrac{\pi}{2}$ et $\dfrac{3\pi}{2}$`]],
};
export const cartes = [
  formule(r`Coordonnées du point du cercle associé à $x$`, r`$(\cos x\,;\sin x)$`),
  formule(r`Cosinus et sinus de $\dfrac{\pi}{6}$ (30°)`, r`$\cos\dfrac{\pi}{6} = \dfrac{\sqrt 3}{2}$ et $\sin\dfrac{\pi}{6} = \dfrac{1}{2}$`),
  formule(r`Cosinus et sinus de $\dfrac{\pi}{4}$ (45°)`, r`Les deux valent $\dfrac{\sqrt 2}{2}$`),
  formule(r`Cosinus et sinus de $\dfrac{\pi}{3}$ (60°)`, r`$\cos\dfrac{\pi}{3} = \dfrac{1}{2}$ et $\sin\dfrac{\pi}{3} = \dfrac{\sqrt 3}{2}$`),
  formule(r`Lien entre $\cos x$ et $\sin x$`, r`$\cos^2 x + \sin^2 x = 1$`),
  formule(r`$\cos(-x)$ et $\sin(-x)$`, r`$\cos(-x) = \cos x$ et $\sin(-x) = -\sin x$`),
  methode(r`Résoudre $\cos x = \dfrac{1}{2}$ sur $[0\,;2\pi[$`, [r`Je marque $\dfrac{1}{2}$ sur l'axe horizontal`, "Je trace la verticale : deux points", r`En haut $\dfrac{\pi}{3}$, en bas $2\pi - \dfrac{\pi}{3} = \dfrac{5\pi}{3}$`]),
];
export const retenir = [r`Le point du cercle est $(\cos x\,;\sin x)$ : cosinus horizontal, sinus vertical.`, r`$\cos^2 x + \sin^2 x = 1$`, r`Trois longueurs : $\dfrac{1}{2}$, $\dfrac{\sqrt 2}{2}$, $\dfrac{\sqrt 3}{2}$. Le signe se lit sur le cercle.`];
export const labo = cercleTrigo();
