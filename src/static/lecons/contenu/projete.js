import { r, E, choix, nombre, but, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, DOUX, TRAIT, ENCRE, plan } from "./outils.js";


const P = (x, y) => ({ x, y });
const court = ["libre", { w: 360, h: 190, init: { h: 2 }, curseurs: { h: { nom: "Point N", min: 0, max: 14, fmt: () => "" } }, dessine: (sc, s, x) => {
  const N = 20 + 23 * s.h, d = Math.hypot(8 - s.h, 6) ; sc.seg(10, 165, 350, 165, V, { "stroke-width": 3 }); for (let i = 0; i <= 14; i++) sc.seg(20 + 23 * i, 160, 20 + 23 * i, 170, TRAIT);
  sc.seg(204, 27, N, 165, s.h === 8 ? G : O, { "stroke-width": 3 }); if (s.h === 8) sc.chemin("M204 153L216 153L216 165", G); sc.rond(204, 27, 6, B); sc.txt(218, 24, "M", B, { "font-weight": 700 }); sc.rond(N, 165, 6, s.h === 8 ? G : O); sc.txt(N, 186, s.h === 8 ? "H" : "N", s.h === 8 ? G : O, { "font-weight": 700 }); sc.txt(340, 155, "(d)", V);
  x.lire(`Distance ${s.h === 8 ? "MH" : "MN"} ${Number.isInteger(d) ? "=" : "≈"} **${fr(d)}**`);
} }];
const cercle = ["libre", { w: 340, h: 200, init: { a: 30 }, curseurs: { a: { nom: "Angle", min: 10, max: 80, pas: 10, fmt: (v) => v + "°" } }, dessine: (sc, s, x) => {
  const t = s.a * Math.PI / 180, L = 165, ox = 70, oy = 180, c = Math.cos(t), q = Math.sin(t), px = ox + L * c, py = oy - L * q;
  sc.seg(ox, oy, px, oy, B, { "stroke-width": 5 }); sc.seg(px, oy, px, py, G, { "stroke-width": 5 }); sc.seg(ox, oy, px, py, O, { "stroke-width": 4 }); sc.chemin(`M${px - 11} ${oy}L${px - 11} ${oy - 11}L${px} ${oy - 11}`, DOUX);
  sc.txt((ox + px) / 2, oy + 16, "cos " + s.a + "°", B, { "font-weight": 700 }); sc.txt(px + 34, (oy + py) / 2, "sin " + s.a + "°", G, { "font-weight": 700 }); sc.txt((ox + px) / 2 - 14, (oy + py) / 2 - 8, "1", O, { "font-weight": 700, "font-size": 16 });
  x.lire(`$\\cos ${s.a}° \\approx ${fr(c, 3)}$ et $\\sin ${s.a}° ${s.a === 30 ? "=" : "\\approx"} ${fr(q, 3)}$<br>$\\cos^2 + \\sin^2 = ${fr(c * c + q * q, 3)}$`);
} }];
const tri3 = ["libre", { w: 360, h: 160, init: {}, dessine: (sc) => { sc.poly([[40, 140], [300, 140], [106, 28]], "rgba(154,143,255,.15)", { stroke: V, "stroke-width": 2 }); sc.seg(106, 28, 106, 140, O, { "stroke-width": 3 }); sc.chemin("M106 128L118 128L118 140", O); sc.txt(30, 146, "B", ENCRE, { "font-weight": 700 }); sc.txt(314, 146, "C", ENCRE, { "font-weight": 700 }); sc.txt(106, 20, "A", ENCRE, { "font-weight": 700 }); sc.txt(106, 157, "H", O, { "font-weight": 700 }); sc.txt(122, 90, "6", O, { "font-weight": 700 }); sc.txt(210, 156, "BC = 14", DOUX, { "font-weight": 700 }); } }];

export const intro = {
  pourquoi: "Tu es dans un champ et tu veux rejoindre la route au plus vite. Par où aller ? Tout droit, à l'équerre. Le point où tu arrives a un nom : le **projeté orthogonal**. Il sert dès qu'on parle de hauteur ou de distance.",
  savoir: ["placer un projeté orthogonal ;", "calculer la distance d'un point à une droite ;", r`utiliser $\cos^2 \alpha + \sin^2 \alpha = 1$.`],
  avant: ["Pythagore : le carré de l'hypoténuse est la somme des deux autres carrés.", r`$\cos = \dfrac{\text{côté adjacent}}{\text{hypoténuse}}$ et $\sin = \dfrac{\text{côté opposé}}{\text{hypoténuse}}$.`],
};
export const etapes = [
  ...partie("1. Le plus court chemin", [
    { titre: "Rejoindre la route", ...E("M est dans le champ, la droite $(d)$ est la route. Déplace N le long de la route.", court, but("Trouve le chemin le plus court.", (s) => s.h === 8, { h: 8 }, "Le plus court est perpendiculaire à la route. Le point d'arrivée s'appelle $H$.")) },
    cours("Le projeté orthogonal", r`Le **projeté orthogonal** de $M$ sur la droite $(d)$ est le point $H$ de $(d)$ tel que $(MH)$ est **perpendiculaire** à $(d)$. « Orthogonal » veut dire « à angle droit ».` + "\n\nLa longueur $MH$ s'appelle la **distance** de $M$ à la droite.\n\nSi $M$ est déjà sur la droite, son projeté est lui-même."),
    exemple("Pourquoi c'est le plus court ?", "Prenons un autre point $N$ sur la droite.", [["Le triangle $MHN$ est rectangle en $H$", "Car $(MH)$ est perpendiculaire à la droite."], ["$MN^2 = MH^2 + HN^2$", "Pythagore : $[MN]$ est l'hypoténuse."], ["$HN^2 > 0$", "Car $N$ n'est pas $H$."], ["$MN > MH$", "Tout autre chemin est plus long. C'est prouvé."]]),
    { titre: "À toi", ...E("$H$ est le projeté orthogonal de $M$ sur $(d)$. $N$ est sur $(d)$, $MN = 10$ et $HN = 8$.", null, nombre("Quelle est la distance de $M$ à la droite $(d)$ ?", 6, r`$MH^2 = 10^2 - 8^2 = 36$, donc $MH = 6$.`, { i: "$[MN]$ est l'hypoténuse du triangle $MHN$." })) },
  ]),
  ...partie("2. Les hauteurs", [
    cours("Dans un triangle", "La **hauteur** issue de $A$ est la droite qui passe par $A$ et qui est perpendiculaire à $(BC)$. Elle coupe $(BC)$ au point $H$ : c'est le projeté orthogonal de $A$ sur $(BC)$.\n\n" + r`$$\text{Aire} = \dfrac{\text{base} \times \text{hauteur}}{2} = \dfrac{BC \times AH}{2}$$`, tri3),
    { titre: "Calculer une aire", ...E("$BC = 14$ et $AH = 6$.", tri3, nombre("Quelle est l'aire du triangle ?", 42, r`$\dfrac{14 \times 6}{2} = 42$.`)) },
    { titre: "Un projeté dans un carré", ...E("$ABCD$ est un carré.", plan({ avant: (d) => { const A = P(4, 1), b = P(10, 1), C = P(10, 7), D = P(4, 7); d.poly([A, b, C, D], "rgba(154,143,255,.15)", { stroke: V, "stroke-width": 2 }); d.pt(A, "A", ENCRE, -12, 5); d.pt(b, "B", ENCRE, 12, 5); d.pt(C, "C", ENCRE, 12, 0); d.pt(D, "D", ENCRE, -12, 0); }, h: 8 }), choix("Quel est le projeté orthogonal de $C$ sur $(AB)$ ?", ["$B$", "$A$", "Le milieu de $[AB]$"], 0, "$(CB)$ est perpendiculaire à $(AB)$, et $B$ est sur $(AB)$.")) },
  ]),
  ...partie("3. Cosinus et sinus se tiennent la main", [
    { titre: "Toujours 1", ...E("Dans ce triangle rectangle, l'hypoténuse mesure 1. Alors un côté vaut exactement le cosinus, l'autre le sinus. Change l'angle.", cercle, choix(r`Que vaut $\cos^2 + \sin^2$ ?`, ["Toujours 1", "Cela dépend de l'angle", "Toujours 2"], 0, "C'est Pythagore dans ce triangle : la somme des carrés des deux côtés est $1^2 = 1$.")) },
    cours("La relation", r`Pour tout angle aigu $\alpha$ (« alpha ») :` + "\n\n" + r`$$\cos^2 \alpha + \sin^2 \alpha = 1$$` + "\n\n" + r`$\cos^2 \alpha$ veut dire $(\cos \alpha)^2$ : le carré du cosinus.` + "\n\nSi on connaît l'un, on trouve donc l'autre, sans connaître l'angle."),
    { titre: "À toi", ...E(r`$\alpha$ est un angle aigu et $\cos \alpha = 0,6$.`, null, pas(r`Trouve $\sin \alpha$.`, [[r`$0,6^2 + \sin^2 \alpha = 1$`, [[r`$\sin^2 \alpha = 1 - 0,36 = 0,64$`, true], [r`$\sin^2 \alpha = 1 - 0,6 = 0,4$`, false, "Il faut le **carré** de 0,6."]], "Isole."], [r`$\sin^2 \alpha = 0,64$`, [[r`$\sin \alpha = 0,8$`, true], [r`$\sin \alpha = 0,32$`, false, "On prend la racine carrée, on ne divise pas par 2."]], "Termine."]], r`$\sin \alpha = 0,8$`, "Pour un angle aigu, le sinus est positif.")) },
  ]),
];
export const defi = [E("**Défi.** Un triangle $ABC$ est rectangle en $A$, avec $AB = 6$, $AC = 8$ et $BC = 10$. Son aire peut se calculer de deux façons.", null, nombre("Quelle est la distance de $A$ à la droite $(BC)$ ?", 4.8, r`Aire : $\dfrac{6 \times 8}{2} = 24$. Et aussi $\dfrac{10 \times AH}{2} = 24$, donc $AH = 4,8$.`, { i: "Calcule l'aire avec l'angle droit, puis avec la base $[BC]$." }))];
export const fiche = {
  idee: "Le projeté orthogonal d'un point sur une droite est le point de la droite le plus proche.",
  cours: [["Projeté orthogonal", "$H$ est sur $(d)$ et $(MH)$ est perpendiculaire à $(d)$."], ["Distance d'un point à une droite", "C'est $MH$, la plus courte de toutes."], ["Hauteur et aire", r`Aire du triangle : $\dfrac{BC \times AH}{2}$, avec $H$ projeté de $A$ sur $(BC)$.`], ["Cosinus et sinus", r`$\cos^2 \alpha + \sin^2 \alpha = 1$`]],
  methodes: [["Calculer la distance d'un point à une droite", ["Place le projeté $H$ et marque l'angle droit.", "Repère un triangle rectangle.", "Utilise Pythagore, un cosinus ou un sinus, ou une aire."], "$MN = 10$, $HN = 8$ : $MH = 6$"], ["Trouver un sinus avec un cosinus", [r`Écris $\cos^2 \alpha + \sin^2 \alpha = 1$.`, "Remplace, isole, prends la racine."], r`$\cos \alpha = 0,6$ : $\sin \alpha = 0,8$`]],
  pieges: [["Croire que le projeté est toujours entre $B$ et $C$.", "Il peut tomber en dehors du segment, sur la droite."], [r`$\cos \alpha + \sin \alpha = 1$`, "Ce sont les **carrés** qui s'ajoutent."], [r`Lire $\cos^2 \alpha$ comme $\cos(\alpha^2)$.`, r`C'est $(\cos \alpha)^2$.`]],
  test: [["Projeté orthogonal d'un point de la droite sur cette droite ?", "Lui-même."], [r`$\sin \alpha = 0,8$, $\alpha$ aigu : $\cos \alpha$ ?`, "0,6"], ["Base 10, hauteur 5 : aire du triangle ?", "25"]],
};
export const cartes = [
  formule("Qu'est-ce que le projeté orthogonal de $M$ sur $(d)$ ?", "Le point $H$ de $(d)$ tel que $(MH)$ est perpendiculaire à $(d)$\nC'est le point de $(d)$ le plus proche de $M$"),
  formule("Relation entre cosinus et sinus", r`$\cos^2 \alpha + \sin^2 \alpha = 1$`),
  formule("Aire d'un triangle avec une hauteur", r`$\dfrac{BC \times AH}{2}$`),
  methode(r`Trouver $\sin \alpha$ quand $\cos \alpha = 0,6$ ($\alpha$ aigu)`, [r`$0,36 + \sin^2 \alpha = 1$`, r`$\sin^2 \alpha = 0,64$`, r`$\sin \alpha = 0,8$`]),
];
export const retenir = ["Le projeté orthogonal est le point de la droite le plus proche.", "La distance d'un point à une droite se mesure à l'équerre.", r`$\cos^2 \alpha + \sin^2 \alpha = 1$`];
export const labo = court;
