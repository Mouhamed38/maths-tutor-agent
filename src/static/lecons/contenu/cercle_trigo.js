import { r, E, choix, nombre, but, tri, paires, partie, exemple, cours, formule, methode } from "../dsl.js";
import { V, B, G, O, R, DOUX, rad, cercleTrigo } from "./outils.js";
const rayons = ["libre", { w: 340, h: 250, init: { n: 0 }, curseurs: { n: { nom: "Rayons posés", max: 6 } }, dessine: (sc, s, x) => {
  const R = 95, cx = 170, cy = 125, P = (t) => [cx + R * Math.cos(t), cy - R * Math.sin(t)]; sc.rond(cx, cy, R, "none", { stroke: DOUX, "stroke-width": 2 });
  sc.seg(cx, cy, cx + R, cy, O, { "stroke-width": 4 }); sc.txt(cx + R / 2, cy - 8, "rayon 1", O, { "font-size": 11 }); sc.seg(cx - R, cy, cx, cy, DOUX, { "stroke-dasharray": "4 4" });
  for (let i = 0; i < s.n; i++) { const [a, b] = P(i), [c, e] = P(i + 1), [u, v] = [cx + 113 * Math.cos(i + .5), cy - 113 * Math.sin(i + .5)]; sc.chemin(`M${a} ${b}A${R} ${R} 0 0 0 ${c} ${e}`, [V, B, G][i % 3], { "stroke-width": 7 }); sc.txt(u, v + 4, i + 1, [V, B, G][i % 3], { "font-weight": 700 }); }
  x.lire(s.n ? `Arc de longueur **${s.n}** : angle de **${s.n} radian${s.n > 1 ? "s" : ""}**` : "Pose des morceaux de longueur 1 sur le cercle.");
} }];

const DEM = ["libre", { w: 360, h: 80, init: { k: 0 }, boutons: [["Le demi-tour", 1], ["÷ 2", 2], ["÷ 3", 3], ["÷ 4", 4], ["÷ 6", 6]], choix: "k", dessine: (sc, s, x) => {
  const k = s.k || 1; for (let i = 0; i < k; i++) { sc.rect(20 + 320 * i / k + 1, 20, 320 / k - 2, 34, i ? "#1d2036" : V, { rx: 6 }); }
  sc.txt(20, 72, "0", DOUX, { "font-size": 11 }); sc.txt(340, 72, "180° = π", DOUX, { "font-size": 11, "text-anchor": "end" });
  x.lire(s.k ? r`${180 / k}° = $${k === 1 ? r`\pi` : r`\dfrac{\pi}{${k}}`}$` : "Choisis un partage.");
} }];
export const intro = {
  pourquoi: "Une grande roue, un ressort, le son, les marées : tout ce qui tourne ou se répète se décrit sur un cercle. Pour cela, on change d'unité d'angle : les degrés laissent la place aux **radians**.",
  savoir: ["expliquer ce qu'est un radian ;", "passer des degrés aux radians et retour ;", "placer un angle sur le cercle, même s'il fait plusieurs tours."],
  avant: [r`Le tour d'un cercle de rayon $R$ mesure $2 \times \pi \times R$, avec $\pi \approx 3,14$.`, "Un tour complet fait 360°, un demi-tour 180°."],
};
export const etapes = [
  ...partie("1. Mesurer un angle avec le rayon", [
    { titre: "Enrouler des rayons", ...E("Ce cercle a un rayon de 1. On prend une ficelle de longueur 1 et on la pose le long du cercle. Pose-en d'autres, bout à bout.", rayons, choix("Combien de ficelles faut-il pour faire un **demi-tour** ?", ["Un peu plus de 3", "Exactement 3", "Un peu plus de 6"], 0, r`3 ficelles ne suffisent pas tout à fait. Il en faut $\pi$, environ $3,14$. C'est même de là que vient le nombre $\pi$.`, { 2: "Ça, c'est pour le tour complet." })) },
    cours("Le radian", "Quand on parcourt sur le cercle une longueur égale au rayon, on a tourné d'un angle de **1 radian**.\n\nSur le cercle de rayon 1, l'angle en radians est donc simplement la **longueur parcourue**.\n\n" + r`Un demi-tour mesure $\pi$, et un tour complet mesure $2\pi$.`, rayons),
    E(r`$\pi$ radians, c'est un demi-tour.`, null, choix("Combien de degrés cela fait-il ?", ["180°", "360°", "3,14°"], 0, r`$\pi \text{ rad} = 180°$ : c'est la seule égalité à retenir.`, { 1: r`360°, c'est le tour complet : $2\pi$.`, 2: r`$\pi$ vaut environ 3,14 en **radians**, pas en degrés.` })),
  ]),
  ...partie("2. Convertir", [
    { titre: "Partager le demi-tour", ...E(r`Le demi-tour vaut 180°, ou $\pi$. Partage-le en 2, en 3, en 4 ou en 6.`, DEM, paires("Associe degrés et radians.", [["$90°$", r`$\dfrac{\pi}{2}$`], ["$60°$", r`$\dfrac{\pi}{3}$`], ["$45°$", r`$\dfrac{\pi}{4}$`], ["$30°$", r`$\dfrac{\pi}{6}$`]], r`$60 = 180 \div 3$, donc $60° = \dfrac{\pi}{3}$. Ces quatre angles reviennent sans arrêt.`)) },
    exemple("Des radians aux degrés", r`Convertissons $\dfrac{3\pi}{4}$ en degrés.`, [[r`On remplace $\pi$ par 180°`, "C'est la même quantité."], [r`$\dfrac{3 \times 180}{4} = \dfrac{540}{4} = 135$`, "On calcule."], [r`$\dfrac{3\pi}{4} = 135°$`, r`On peut aussi faire $3 \times 45°$, car $\dfrac{\pi}{4} = 45°$.`]]),
    { titre: "À toi", ...E("", null, nombre(r`Convertis $\dfrac{2\pi}{5}$ en degrés.`, 72, r`$\dfrac{2 \times 180}{5} = 72°$.`, { u: "°", i: r`Remplace $\pi$ par 180.` })) },
    exemple("Des degrés aux radians", "Convertissons 150° en radians.", [[r`$1° = \dfrac{\pi}{180}$`, "On partage le demi-tour en 180 petits morceaux."], [r`$150° = \dfrac{150\pi}{180}$`, "On en prend 150."], [r`$\dfrac{150}{180} = \dfrac{5}{6}$, donc $150° = \dfrac{5\pi}{6}$`, "On simplifie la fraction, ici par 30."]]),
    { titre: "À toi", ...E("", null, choix("Convertis 120° en radians.", [r`$\dfrac{2\pi}{3}$`, r`$\dfrac{3\pi}{2}$`, r`$\dfrac{\pi}{3}$`], 0, r`$\dfrac{120\pi}{180} = \dfrac{2\pi}{3}$ : deux fois 60°.`, { 1: r`$\dfrac{3\pi}{2} = 270°$.`, 2: r`$\dfrac{\pi}{3} = 60°$.` })) },
  ]),
  ...partie("3. Se placer sur le cercle", [
    cours("Le cercle trigonométrique", "C'est un cercle de rayon 1, avec un sens et un point de départ :\n\nle **départ** est le point le plus à droite ;\n\non tourne dans le sens **inverse** des aiguilles d'une montre. On l'appelle le sens direct.\n\nChaque nombre $x$ donne un point : on part du départ et on parcourt la longueur $x$ sur le cercle.", cercleTrigo({ montre: "deg", k: 0 })),
    { titre: "Place un angle", ...E("", cercleTrigo({ montre: "deg", k: 0 }), but(r`Place le point à $\dfrac{3\pi}{4}$.`, (s) => s.k === 6, { k: 6 }, r`$\dfrac{3\pi}{4} = 135°$ : plus qu'un quart de tour, moins qu'un demi-tour.`)) },
    { titre: "Sans les étiquettes", ...E("Cette fois, presque toutes les étiquettes ont disparu. Dans chaque quart de cercle, les trois repères sont à 30°, 45° et 60°.", cercleTrigo({ montre: "", k: 0, muet: true, lecture: () => "Quatre étiquettes seulement : $0$, $\\dfrac{\\pi}{2}$, $\\pi$, $\\dfrac{3\\pi}{2}$." }), but(r`Place le point à $\dfrac{7\pi}{6}$.`, (s) => s.k === 9, { k: 9 }, r`$\dfrac{7\pi}{6} = \pi + \dfrac{\pi}{6}$ : un demi-tour, puis 30° de plus.`, r`$\dfrac{7\pi}{6}$, c'est $\pi$ et encore $\dfrac{\pi}{6}$.`)) },
  ]),
  ...partie("4. Faire plusieurs tours", [
    { titre: "Tourner encore", ...E(r`Après un tour complet, $2\pi$, on revient au **même point**. On peut aussi tourner à l'envers : l'angle est alors négatif.`, null, tri(r`Où arrive-t-on ?`, [r`Comme $\dfrac{\pi}{2}$ (en haut)`, r`Comme $\pi$ (à gauche)`, "Comme $0$ (à droite)"], [[r`$\dfrac{5\pi}{2}$`, 0], [r`$-\pi$`, 1], [r`$4\pi$`, 2], [r`$3\pi$`, 1]], r`$\dfrac{5\pi}{2} = 2\pi + \dfrac{\pi}{2}$ : un tour, puis un quart. $4\pi$ : deux tours complets. $-\pi$ : un demi-tour à l'envers.`)) },
    cours("La mesure principale", r`Un même point correspond à une infinité de nombres : $\dfrac{\pi}{2}$, $\dfrac{5\pi}{2}$, $-\dfrac{3\pi}{2}$… Ils diffèrent toujours d'un nombre entier de tours.` + "\n\n" + r`Parmi eux, un seul est entre $-\pi$ (exclu) et $\pi$ (compris). On l'appelle la **mesure principale** de l'angle. Pour la trouver, on ajoute ou on enlève des tours de $2\pi$.`),
    exemple("Trouver la mesure principale", r`$\dfrac{17\pi}{4}$`, [[r`Un tour : $2\pi = \dfrac{8\pi}{4}$`, "On écrit le tour avec le même dénominateur."], [r`$\dfrac{17\pi}{4} - \dfrac{8\pi}{4} = \dfrac{9\pi}{4}$`, r`Encore plus grand que $\pi$ : on continue.`], [r`$\dfrac{9\pi}{4} - \dfrac{8\pi}{4} = \dfrac{\pi}{4}$`, r`C'est entre $-\pi$ et $\pi$ : terminé.`]]),
    { titre: "À toi", ...E("", null, choix(r`Quelle est la mesure principale de $\dfrac{13\pi}{6}$ ?`, [r`$\dfrac{\pi}{6}$`, r`$\dfrac{7\pi}{6}$`, r`$-\dfrac{\pi}{6}$`], 0, r`$\dfrac{13\pi}{6} - \dfrac{12\pi}{6} = \dfrac{\pi}{6}$.`, { 1: r`Un tour vaut $\dfrac{12\pi}{6}$, pas $\dfrac{6\pi}{6}$.` })) },
    { titre: "Longueur d'un arc", ...E(r`Sur un cercle de rayon $R$, un angle de $\alpha$ radians correspond à une longueur $R \times \alpha$ : c'est un agrandissement du cercle de rayon 1.`, null, nombre("Un pendule de 2 m balaie un angle de $1,5$ radian. Quelle distance parcourt son extrémité ?", 3, r`$2 \times 1,5 = 3$ m.`, { u: "m", i: r`Rayon $\times$ angle en radians.` })) },
  ]),
];
export const defi = [E("**Défi.** Avec un nombre négatif.", null, choix(r`Quelle est la mesure principale de $-\dfrac{7\pi}{3}$ ?`, [r`$-\dfrac{\pi}{3}$`, r`$\dfrac{\pi}{3}$`, r`$\dfrac{5\pi}{3}$`], 0, r`On ajoute un tour : $-\dfrac{7\pi}{3} + \dfrac{6\pi}{3} = -\dfrac{\pi}{3}$.`, { 2: r`C'est le même point, mais $\dfrac{5\pi}{3}$ dépasse $\pi$.` }))];
export const fiche = {
  idee: r`Sur un cercle de rayon 1, l'angle en radians est la longueur parcourue. Un demi-tour vaut $\pi$ radians, soit 180°.`,
  cours: [["L'égalité à retenir", r`$$\pi \text{ rad} = 180°$$`], ["Angles usuels", r`$30° = \dfrac{\pi}{6}$, $45° = \dfrac{\pi}{4}$, $60° = \dfrac{\pi}{3}$, $90° = \dfrac{\pi}{2}$`], ["Cercle trigonométrique", "Rayon 1, départ à droite, sens inverse des aiguilles d'une montre."], ["Plusieurs tours", r`$x$ et $x + 2\pi$ donnent le même point. La mesure principale est entre $-\pi$ (exclu) et $\pi$ (compris).`], ["Longueur d'un arc", r`$L = R \times \alpha$, avec $\alpha$ en radians.`]],
  methodes: [["Convertir", [r`Radians vers degrés : remplace $\pi$ par 180.`, r`Degrés vers radians : multiplie par $\dfrac{\pi}{180}$ et simplifie.`], r`$\dfrac{3\pi}{4} = \dfrac{3 \times 180}{4} = 135°$ et $150° = \dfrac{150\pi}{180} = \dfrac{5\pi}{6}$.`],
    ["Trouver la mesure principale", ["Écris le tour avec le même dénominateur.", r`Enlève ou ajoute des tours jusqu'à être entre $-\pi$ et $\pi$.`], r`$\dfrac{17\pi}{4} - \dfrac{16\pi}{4} = \dfrac{\pi}{4}$`]],
  pieges: [["Tourner dans le sens des aiguilles d'une montre.", "Le sens direct est l'inverse."], [r`Enlever $\pi$ au lieu de $2\pi$.`, r`Un tour complet fait $2\pi$. Avec $\pi$, on arrive de l'autre côté du cercle.`], ["Utiliser les degrés dans $L = R\\alpha$.", "La formule ne marche qu'en radians."]],
  test: [["Convertis 45° en radians.", r`$\dfrac{\pi}{4}$`], [r`Convertis $\dfrac{5\pi}{3}$ en degrés.`, "300°"], [r`Mesure principale de $\dfrac{7\pi}{2}$ ?`, r`$\dfrac{7\pi}{2} - \dfrac{8\pi}{2} = -\dfrac{\pi}{2}$`], [r`Où est le point $\dfrac{4\pi}{3}$ ?`, "Un demi-tour plus 60° : en bas à gauche."]],
};
export const cartes = [
  formule(r`$\pi$ radians, combien de degrés ?`, "$180°$"),
  formule("30°, 45°, 60° et 90° en radians", r`$\dfrac{\pi}{6}$, $\dfrac{\pi}{4}$, $\dfrac{\pi}{3}$ et $\dfrac{\pi}{2}$`),
  methode("Convertir des degrés en radians", [r`Je multiplie par $\dfrac{\pi}{180}$`, "Je simplifie la fraction", r`Exemple : $150° = \dfrac{150\pi}{180} = \dfrac{5\pi}{6}$`]),
  formule("Cercle trigonométrique : rayon, départ, sens", "Rayon 1\nDépart : le point à droite\nSens inverse des aiguilles d'une montre"),
  methode("Trouver la mesure principale d'un angle", ["J'écris un tour avec le même dénominateur", r`J'enlève ou j'ajoute des tours`, r`Je m'arrête entre $-\pi$ et $\pi$`]),
  formule(r`Longueur d'un arc de rayon $R$ et d'angle $\alpha$ (en radians)`, r`$R \times \alpha$`),
];
export const retenir = [r`$180° = \pi$ radians.`, r`$x$ et $x + 2\pi$ donnent le même point.`, r`Longueur d'arc : $R \times \alpha$, avec $\alpha$ en radians.`];
export const labo = cercleTrigo({ montre: "deg" });
