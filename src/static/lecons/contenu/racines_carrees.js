import { r, E, choix, nombre, but, tri, paires, ordre, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, DOUX, NOIR } from "./outils.js";


const carreau = (p = {}) => ["libre", { w: 360, h: 190, init: { A: 4 }, curseurs: { A: { nom: "Aire", min: 1, max: 16 } }, dessine: (sc, s, x) => {
  const c = Math.sqrt(s.A), e = 42, k = c * e, juste = Number.isInteger(c);
  sc.rect(96, 178 - k, k, k, juste ? G : V, { opacity: .8, rx: 2 }); if (juste) for (let i = 1; i < c; i++) { sc.seg(96 + i * e, 178 - k, 96 + i * e, 178, NOIR); sc.seg(96, 178 - i * e, 96 + k, 178 - i * e, NOIR); }
  sc.txt(96 + k / 2, 182 - k / 2, s.A, NOIR, { "font-weight": 700, "font-size": 18 }); sc.txt(86, 182 - k / 2, juste ? c : "?", O, { "text-anchor": "end", "font-weight": 700, "font-size": 16 });
  x.lire(juste ? `Aire ${s.A}, côté **${c}** : $\\sqrt{${s.A}} = ${c}$` : `Aire ${s.A}, côté environ ${fr(c, 2)} : $\\sqrt{${s.A}} \\approx ${fr(c, 2)}$`);
}, ...p }];
const deuxCarres = ["libre", { w: 360, h: 170, init: { a: 9, b: 4 }, curseurs: { a: { nom: "$a$", min: 1, max: 16 }, b: { nom: "$b$", min: 1, max: 16 } }, dessine: (sc, s, x) => {
  const e = 40, l = (v, y, c, t, u = 12) => { const w = Math.sqrt(v) * e; sc.rect(u, y, w, 28, c, { rx: 4 }); sc.txt(u + w / 2, y + 19, t, NOIR, { "font-weight": 700, "font-size": 12 }); return u + w; };
  sc.txt(12, 18, "√a + √b", DOUX, { "text-anchor": "start" }); l(s.b, 26, B, "√b", l(s.a, 26, V, "√a")); sc.txt(12, 92, "√(a + b)", DOUX, { "text-anchor": "start" }); l(s.a + s.b, 100, O, "√(a+b)");
  x.lire(`$\\sqrt{${s.a}} + \\sqrt{${s.b}} \\approx ${fr(Math.sqrt(s.a) + Math.sqrt(s.b))}$, mais $\\sqrt{${s.a + s.b}} \\approx ${fr(Math.sqrt(s.a + s.b))}$`);
} }];

export const intro = {
  pourquoi: "Un terrain carré a une aire de 49 m². Combien mesure son côté ? Trouver le côté d'un carré quand on connaît son aire, c'est exactement prendre une **racine carrée**.",
  savoir: [r`comprendre ce que veut dire $\sqrt a$ ;`, "simplifier une racine carrée ;", "éviter les fausses règles."],
  avant: [r`Un carré : $7^2 = 7 \times 7 = 49$.`, "Les premiers carrés : 1, 4, 9, 16, 25, 36, 49, 64, 81, 100."],
};
export const etapes = [
  ...partie("1. Le côté d'un carré", [
    { titre: "De l'aire au côté", ...E("Change l'aire du carré. Quand le côté est entier, le carré devient vert.", carreau(), but("Trouve le carré de côté 3.", (s) => s.A === 9, { A: 9 }, r`Son aire est $3 \times 3 = 9$. On dit que la **racine carrée** de 9 est 3.`)) },
    cours("La notation", r`$\sqrt{a}$ se lit « racine de $a$ ». C'est le nombre **positif** dont le carré vaut $a$.` + "\n\n" + r`$\sqrt{49} = 7$, car $7^2 = 49$ et 7 est positif.` + "\n\n" + r`$\sqrt{-4}$ n'existe pas : un carré n'est jamais négatif.`),
    { titre: "À toi", ...E("", null, paires("Associe.", [[r`$\sqrt{36}$`, "$6$"], [r`$\sqrt{100}$`, "$10$"], [r`$\sqrt{1}$`, "$1$"], [r`$\sqrt{0,25}$`, "$0,5$"]], r`$0,5 \times 0,5 = 0,25$.`)) },
    { titre: "Faire et défaire", ...E(r`Prendre la racine puis le carré, on revient au départ : $(\sqrt 7)^2 = 7$. C'est la définition même.`, null, nombre(r`$(\sqrt{13})^2 = {?}$`, 13, r`$\sqrt{13}$ est le nombre dont le carré vaut 13.`)) },
    { titre: "Et dans l'autre ordre ?", ...E("On prend le carré d'abord, puis la racine.", null, choix(r`$\sqrt{(-5)^2} = {?}$`, ["$5$", "$-5$", "Impossible"], 0, r`$(-5)^2 = 25$ et $\sqrt{25} = 5$. Une racine est toujours positive : en général, $\sqrt{a^2} = |a|$, la valeur absolue de $a$.`, { 1: "Une racine carrée n'est jamais négative." })) },
  ]),
  ...partie("2. Multiplier, oui. Additionner, non.", [
    { titre: "Un raccourci qui ne marche pas", ...E(r`En haut, on met bout à bout $\sqrt a$ et $\sqrt b$. En bas, $\sqrt{a + b}$. Change $a$ et $b$.`, deuxCarres, choix(r`Que constates-tu ?`, [r`$\sqrt{a + b}$ est toujours plus petit que $\sqrt a + \sqrt b$`, r`Les deux longueurs sont égales`, r`$\sqrt{a + b}$ est toujours plus grand`], 0, r`Avec 9 et 16 : $\sqrt 9 + \sqrt{16} = 7$, mais $\sqrt{25} = 5$. On ne coupe **jamais** une racine sur une addition.`)) },
    exemple("Et avec une multiplication ?", r`Comparons $\sqrt 4 \times \sqrt 9$ et $\sqrt{4 \times 9}$.`, [[r`$\sqrt 4 \times \sqrt 9 = 2 \times 3 = 6$`, "On prend les racines, puis on multiplie."], [r`$\sqrt{4 \times 9} = \sqrt{36} = 6$`, "On multiplie, puis on prend la racine."], ["C'est pareil !", r`Et c'est toujours vrai : le carré de $\sqrt a \times \sqrt b$ est $a \times b$.`]]),
    cours("Les deux règles", r`Pour $a$ et $b$ positifs :` + "\n\n" + r`$$\sqrt{a \times b} = \sqrt a \times \sqrt b$$` + "\n\n" + r`$$\sqrt{\dfrac{a}{b}} = \dfrac{\sqrt a}{\sqrt b} \quad (b \neq 0)$$` + "\n\n" + r`Aucune règle avec $+$ ni avec $-$.`),
    { titre: "Trier", ...E("", null, tri("Vrai ou faux ?", ["Vrai", "Faux"], [[r`$\sqrt{2} \times \sqrt{8} = \sqrt{16}$`, 0], [r`$\sqrt{9 + 16} = 3 + 4$`, 1], [r`$\sqrt{\dfrac{25}{4}} = \dfrac{5}{2}$`, 0], [r`$\sqrt{100 - 36} = 10 - 6$`, 1]], r`$\sqrt{100 - 36} = \sqrt{64} = 8$, pas 4.`)) },
  ]),
  ...partie("3. Simplifier une racine", [
    exemple(r`Écrire $\sqrt{50}$ plus simplement`, "L'idée : chercher un carré caché dans 50, pour le faire sortir de la racine.", [[r`$50 = 25 \times 2$`, "25 est un carré. On cherche le plus grand possible parmi 4, 9, 16, 25, 36..."], [r`$\sqrt{50} = \sqrt{25} \times \sqrt 2$`, "On coupe la multiplication."], [r`$\sqrt{50} = 5\sqrt 2$`, r`$\sqrt{25} = 5$ sort. On lit « 5 racine de 2 » : c'est $5 \times \sqrt 2$.`]]),
    { titre: "À toi", ...E("", null, pas(r`Simplifie $\sqrt{72}$.`, [[r`$\sqrt{72}$`, [[r`$\sqrt{36 \times 2}$`, true], [r`$\sqrt{8 \times 9}$`, false, "C'est juste, mais 36 est un carré plus grand : on finit plus vite."], [r`$\sqrt{70 + 2}$`, false, "On ne coupe pas une addition."]], "Trouve le plus grand carré caché."], [r`$\sqrt{36} \times \sqrt 2$`, [[r`$6\sqrt 2$`, true], [r`$36\sqrt 2$`, false, r`C'est $\sqrt{36}$ qui sort, donc 6.`]], "Fais sortir le carré."]], r`$\sqrt{72} = 6\sqrt 2$`, "")) },
    { titre: "Additionner des racines", ...E(r`$3\sqrt 2 + 4\sqrt 2$, c'est 3 paquets plus 4 paquets du même objet : $7\sqrt 2$. Avec des racines différentes, on ne peut pas regrouper.`, null, choix(r`$\sqrt{50} + \sqrt 2 = {?}$`, [r`$6\sqrt 2$`, r`$\sqrt{52}$`, r`$5\sqrt 4$`], 0, r`$\sqrt{50} = 5\sqrt 2$, et $5\sqrt 2 + 1\sqrt 2 = 6\sqrt 2$.`, { 1: "On n'additionne pas sous la racine." })) },
  ]),
  ...partie("4. Une racine en bas d'une fraction", [
    exemple("S'en débarrasser", r`On préfère ne pas avoir de racine en bas. Exemple : $\dfrac{6}{\sqrt 3}$.`, [[r`$\dfrac{6 \times \sqrt 3}{\sqrt 3 \times \sqrt 3}$`, r`On multiplie en haut et en bas par $\sqrt 3$ : la fraction ne change pas.`], [r`$\dfrac{6\sqrt 3}{3}$`, r`En bas, $\sqrt 3 \times \sqrt 3 = 3$.`], [r`$2\sqrt 3$`, "On simplifie 6 par 3."]]),
    { titre: "À toi", ...E("", null, choix(r`$\dfrac{10}{\sqrt 5} = {?}$`, [r`$2\sqrt 5$`, r`$\sqrt 2$`, r`$10\sqrt 5$`], 0, r`$\dfrac{10\sqrt 5}{5} = 2\sqrt 5$.`, { 1: r`$10 \div 5$ sous la racine ? Le 10 n'est pas sous une racine.` })) },
  ]),
];
export const defi = [E(r`**Défi.** On développe comme d'habitude, avec $(a + b)(a - b) = a^2 - b^2$.`, null, nombre(r`$(\sqrt 7 + 2)(\sqrt 7 - 2) = {?}$`, 3, r`$(\sqrt 7)^2 - 2^2 = 7 - 4 = 3$. Les racines ont disparu !`))];
export const fiche = {
  idee: r`$\sqrt a$ est le nombre positif dont le carré vaut $a$ : le côté d'un carré d'aire $a$.`,
  cours: [["Définition", r`Pour $a \geqslant 0$ : $\sqrt a \geqslant 0$ et $(\sqrt a)^2 = a$.`], ["Carré puis racine", r`$\sqrt{a^2} = |a|$`], ["Règles", r`Pour $a$ et $b$ positifs :` + "\n\n" + r`$\sqrt{ab} = \sqrt a \times \sqrt b$` + "\n\n" + r`$\sqrt{\dfrac{a}{b}} = \dfrac{\sqrt a}{\sqrt b}$ avec $b \neq 0$`], ["Addition", r`$\sqrt{a + b} < \sqrt a + \sqrt b$ si $a$ et $b$ sont strictement positifs.`]],
  methodes: [["Simplifier une racine", ["Cherche le plus grand carré qui divise le nombre : 4, 9, 16, 25, 36...", "Coupe la racine en deux.", "Fais sortir le carré."], r`$\sqrt{50} = \sqrt{25 \times 2} = 5\sqrt 2$`], ["Enlever une racine du bas", ["Multiplie en haut et en bas par cette racine.", "Simplifie."], r`$\dfrac{6}{\sqrt 3} = \dfrac{6\sqrt 3}{3} = 2\sqrt 3$`]],
  pieges: [[r`$\sqrt{9 + 16} = 3 + 4$`, r`$\sqrt{25} = 5$`], [r`$\sqrt{(-5)^2} = -5$`, "$5$ : une racine est positive."], [r`$\sqrt{25} = \pm 5$`, r`$\sqrt{25} = 5$. C'est l'équation $x^2 = 25$ qui a deux solutions.`]],
  test: [[r`$\sqrt{81}$ ?`, "9"], [r`Simplifie $\sqrt{12}$.`, r`$\sqrt{4 \times 3} = 2\sqrt 3$`], [r`$\sqrt 5 \times \sqrt{20}$ ?`, r`$\sqrt{100} = 10$`]],
};
export const cartes = [
  formule(r`Que veut dire $\sqrt a$ ?`, "Le nombre positif dont le carré vaut $a$"),
  formule(r`$\sqrt{a \times b} =$ ? et $\sqrt{\dfrac{a}{b}} =$ ?`, r`$\sqrt a \times \sqrt b$` + "\n" + r`$\dfrac{\sqrt a}{\sqrt b}$`),
  formule(r`A-t-on $\sqrt{a + b} = \sqrt a + \sqrt b$ ?`, r`Non ! $\sqrt{9 + 16} = 5$ mais $\sqrt 9 + \sqrt{16} = 7$`),
  formule(r`$\sqrt{a^2} =$ ?`, "$|a|$"),
  methode(r`Simplifier $\sqrt{50}$`, [r`Je cherche un carré caché : $50 = 25 \times 2$`, r`Je coupe : $\sqrt{25} \times \sqrt 2$`, r`J'obtiens $5\sqrt 2$`]),
  methode(r`Enlever la racine en bas de $\dfrac{6}{\sqrt 3}$`, [r`Je multiplie en haut et en bas par $\sqrt 3$`, r`$\dfrac{6\sqrt 3}{3}$`, r`$2\sqrt 3$`]),
];
export const retenir = [r`$\sqrt a$ est le nombre positif dont le carré vaut $a$.`, r`$\sqrt{ab} = \sqrt a \times \sqrt b$, mais rien avec $+$ ni $-$.`, r`$\sqrt{50} = \sqrt{25 \times 2} = 5\sqrt 2$`];
export const labo = carreau();
