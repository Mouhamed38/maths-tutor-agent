import { E, choix, nombre, but, tri, pas, paires, ordre } from "../dsl.js";
import { fr } from "../base.js";
import { r, V, O, B, NOIR, TRAIT, ENCRE, nuage } from "./outils.js";
const allumettes = ["libre", { w: 360, h: 95, init: { n: 1 }, curseurs: { n: { nom: "Carrés $n$", min: 1, max: 6 } }, dessine: (sc, s, x) => {
  const c = 48, x0 = 180 - c * s.n / 2, t = { "stroke-width": 5, "stroke-linecap": "round" };
  sc.seg(x0, 22, x0, 22 + c, O, t);
  for (let i = 0; i < s.n; i++) { const u = x0 + c * i, k = i % 2 ? B : V; sc.seg(u + 5, 20, u + c - 5, 20, k, t); sc.seg(u + 5, 24 + c, u + c - 5, 24 + c, k, t); sc.seg(u + c, 25, u + c, 19 + c, k, t); }
  x.lire(r`$n = ${s.n}$ carré${s.n > 1 ? "s" : ""} : **${3 * s.n + 1}** allumettes`);
} }];
const machine = ["libre", { w: 360, h: 80, init: { n: 0 }, boutons: [["Appliquer la règle : × 2, puis − 1", (s) => { s.n = Math.min(5, s.n + 1); }], ["Recommencer", (s) => { s.n = 0; }]], dessine: (sc, s, x) => {
  let u = 2; for (let i = 0; i <= s.n; i++) { const cx = 32 + 59 * i; if (i) sc.txt(cx - 30, 44, "→", O, { "font-size": 16 }); sc.rect(cx - 21, 18, 42, 36, i === s.n ? V : TRAIT, { rx: 8 }); sc.txt(cx, 41, fr(u), i === s.n ? NOIR : ENCRE, { "font-weight": 700, "font-size": 15 }); sc.txt(cx, 72, "u" + "₀₁₂₃₄₅"[i], ENCRE); u = 2 * u - 1; }
  x.lire(r`$u_{n+1} = 2u_n - 1$, avec $u_0 = 2$`);
} }];
const carre = (n) => n * n - 2 * n;
export const etapes = [
  { titre: "Une liste de nombres, avec des numéros", ...E("Ajoute des carrés et compte les allumettes. À chaque numéro $n$ correspond **un** nombre : c'est une suite.", allumettes) },
  E("Chaque carré de plus demande 3 allumettes, et il y en a 1 au départ.", allumettes, nombre("Combien d'allumettes pour $n = 10$ carrés ?", 31, r`$u_n = 3n + 1$, donc $u_{10} = 3 \times 10 + 1 = 31$. Avec cette formule **explicite**, on calcule n'importe quel terme directement.`, { i: "3 par carré, plus celle du début." })),
  E("$n$ s'appelle le [[rang|Le numéro du terme dans la liste.]], $u_n$ s'appelle le [[terme|Le nombre écrit à cet emplacement de la liste.]] de rang $n$.", null, choix("Pour $u_n = 3n + 1$, que vaut $u_4$ ?", ["13", "4", "12", "17"], 0, r`On remplace $n$ par 4 : $3 \times 4 + 1 = 13$. Le rang est 4, le terme est 13.`, { 1: "4, c'est le rang, pas le terme." })),
  { titre: "Chaque terme fabrique le suivant", ...E("Autre façon de définir une suite : un départ, et une règle pour passer au suivant.", machine, but("Va jusqu'au terme $u_3$.", (s) => s.n === 3, { n: 3 }, r`$2 \to 3 \to 5 \to 9$ : $u_3 = 9$. C'est une relation de **récurrence** : pour connaître $u_3$, il faut passer par $u_1$ et $u_2$.`)) },
  E("À toi de faire la machine.", null, nombre("$u_0 = 1$ et $u_{n+1} = 3u_n + 2$. Calcule $u_2$.", 17, r`$u_1 = 3 \times 1 + 2 = 5$, puis $u_2 = 3 \times 5 + 2 = 17$.`, { i: "Calcule d'abord $u_1$." })),
  E("", null, tri("Comment est définie chaque suite ?", ["Formule explicite", "Récurrence"], [["$u_n = 5n - 2$", 0], ["$u_{n+1} = u_n + 4$", 1], ["$u_n = 2^n$", 0], ["$u_{n+1} = u_n^2$", 1], [r`$u_n = \dfrac{1}{n+1}$`, 0]], "Si $u_n$ apparaît à droite, il faut le terme d'avant : c'est une récurrence.")),
  { titre: "Dessiner une suite", ...E("Une suite se dessine avec des **points isolés**, un par rang : on ne les relie pas.", ["repere", { x: [-0.5, 4.5], y: [-2, 5], h: 270, points: [0, 1, 2, 3].map((n) => ({ nom: "P" + n, x: n, y: 1, axe: "y", etiq: "" })), lecture: (s) => r`$u_0 = ${fr(s.P0.y)}$, $u_1 = ${fr(s.P1.y)}$, $u_2 = ${fr(s.P2.y)}$, $u_3 = ${fr(s.P3.y)}$` }], but("Place les quatre premiers termes de $u_n = n^2 - 2n$.", (s) => [0, 1, 2, 3].every((n) => s["P" + n].y === carre(n)), Object.fromEntries([0, 1, 2, 3].map((n) => ["P" + n, { x: n, y: carre(n) }])), "$u_0 = 0$, $u_1 = 1 - 2 = -1$, $u_2 = 4 - 4 = 0$, $u_3 = 9 - 6 = 3$.", (s) => { const n = [0, 1, 2, 3].find((k) => s["P" + k].y !== carre(k)); return `Recalcule $u_${n}$ : remplace $n$ par ${n}.`; })) },
  E("Attention à la place du « + 1 ».", null, choix("Si $u_n = n^2 + 1$, que vaut $u_{n+1}$ ?", ["$(n+1)^2 + 1$", "$n^2 + 2$", "$n^2 + n + 1$", "$(n+1)^2$"], 0, "$u_{n+1}$ est le terme **suivant** : on remplace $n$ par $n + 1$ partout. $n^2 + 2$, ce serait $u_n + 1$.", { 1: "Ça, c'est $u_n + 1$ : le même terme, augmenté de 1." })),
  { titre: "Traduire une situation", ...E("Un compte contient 100 €. Chaque année, il gagne 5 %, puis on y dépose 20 €.", null, pas("Écris la suite $(u_n)$ des montants.", [["$u_0 = 100$", [[r`+5 % : $\times 1,05$`, true], [r`+5 % : $\times 0,05$`, false, "On garderait seulement les intérêts."], ["+5 % : $+5$", false, "5 % de la somme, pas 5 €."]], "Comment traduire la hausse ?"], [r`$1,05 \times u_n$`, [["puis $+ 20$", true], [r`puis $\times 20$`, false, "On dépose 20 €, on ne multiplie pas."]], "Et le dépôt ?"]], r`$u_{n+1} = 1,05\,u_n + 20$`, "Avec cette règle : $u_1 = 125$, $u_2 = 151,25$…")) },
];
export const defi = [
  E("**Défi.** La règle peut aussi contenir $n$.", null, nombre("$u_0 = 0$ et $u_{n+1} = u_n + n$. Calcule $u_4$.", 6, "$u_1 = 0 + 0 = 0$, $u_2 = 0 + 1 = 1$, $u_3 = 1 + 2 = 3$, $u_4 = 3 + 3 = 6$.", { i: "Pour calculer $u_1$, on prend $n = 0$." })),
];
export const retenir = ["Explicite : $u_n$ en fonction de $n$, calcul direct.", "Récurrence : un premier terme, et $u_{n+1}$ en fonction de $u_n$.", "$u_{n+1}$ (terme suivant) n'est pas $u_n + 1$."];
export const labo = allumettes;
