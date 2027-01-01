import { r, E, choix, nombre, but, tri, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { V, G, TRAIT, NOIR } from "./outils.js";


const arb = ["libre", { w: 360, h: 190, init: { n: 60, e: 0 }, choix: "n", boutons: [["60", 60], ["84", 84], ["90", 90]], curseurs: { e: { nom: "Étapes", min: 0, max: 3 } }, dessine: (sc, s, x) => { let r = s.n; const f = []; let X = 90, Y = 28; const P = []; for (let p = 2, q = s.n; q > 1;) if (q % p === 0) { P.push(p); q /= p; } else p++; const m = Math.min(s.e, P.length - 1); sc.txt(X, Y + 6, s.n, V, { "font-weight": 700, "font-size": 20 }); for (let i = 0; i < m; i++) { const p = P[i]; r /= p; sc.seg(X - 6, Y + 12, X - 34, Y + 36, TRAIT); sc.seg(X + 6, Y + 12, X + 44, Y + 36, TRAIT); sc.rond(X - 40, Y + 46, 15, G); sc.txt(X - 40, Y + 52, p, NOIR, { "font-weight": 700 }); const fin = i === P.length - 2; if (fin) sc.rond(X + 52, Y + 46, 15, G); sc.txt(X + 52, Y + 52, r, fin ? NOIR : V, { "font-weight": 700, "font-size": fin ? 15 : 20 }); f.push(p); X += 52; Y += 46; } x.lire(`$${s.n} = ${[...f, m ? r : ""].filter((q) => q !== "").join(" \\times ") || s.n}$` + (m === P.length - 1 ? " : tout est premier, c'est fini." : "")); } }];

export const intro = {
  pourquoi: "Comme les atomes composent la matière, les nombres premiers composent tous les nombres. Une fois un nombre démonté en facteurs premiers, on voit tout de suite ses diviseurs, et on simplifie les fractions d'un seul coup.",
  savoir: ["décomposer un nombre en facteurs premiers ;", "rendre une fraction irréductible ;", "résoudre des problèmes de partage."],
  avant: ["Premiers jusqu'à 30 : 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.", "Critères de divisibilité."],
};
export const etapes = [
  ...partie("1. Démonter un nombre", [
    { titre: "L'arbre", ...E("On cherche le plus petit nombre premier qui divise 60. On le sort (en vert), et on continue avec ce qui reste.", arb, but("Décompose complètement **84**.", (s) => s.n === 84 && s.e === 3, { n: 84, e: 3 }, "$84 = 2 \\times 2 \\times 3 \\times 7$. On s'arrête quand il ne reste que des nombres premiers.")) },
    cours("Une seule décomposition", "Tout nombre entier plus grand que 1 s'écrit comme un produit de nombres premiers. Et il n'y a **qu'une seule** façon de le faire (à l'ordre près).\n\nOn écrit les facteurs répétés avec une puissance :\n\n$$84 = 2^2 \\times 3 \\times 7$$"),
    { titre: "À toi", ...E("Divise par 2 tant que tu peux, puis par 3, puis par 5...", null, paires("Associe.", [["$36$", "$2^2 \\times 3^2$"], ["$50$", "$2 \\times 5^2$"], ["$72$", "$2^3 \\times 3^2$"], ["$45$", "$3^2 \\times 5$"]], "$72 = 2 \\times 36 = 2 \\times 2 \\times 18 = 2 \\times 2 \\times 2 \\times 9$.")) },
    { titre: "Premier ou pas ?", ...E("Pour savoir si 97 est premier, on essaie 2, 3, 5, 7. Pas besoin d'aller plus loin : $11 \\times 11 = 121$ dépasse 97.", null, choix("97 est-il premier ?", ["Oui", "Non, il est divisible par 7", "Non, il est divisible par 3"], 0, "$7 \\times 13 = 91$ et $7 \\times 14 = 98$ : non. $9 + 7 = 16$ : non. 97 est premier.")) },
  ]),
  ...partie("2. Simplifier d'un seul coup", [
    exemple("Rayer les facteurs communs", r`Simplifier $\dfrac{84}{60}$`, [[r`$\dfrac{2 \times 2 \times 3 \times 7}{2 \times 2 \times 3 \times 5}$`, "On décompose le haut et le bas."], [r`$\dfrac{\cancel{2} \times \cancel{2} \times \cancel{3} \times 7}{\cancel{2} \times \cancel{2} \times \cancel{3} \times 5}$`, "On raye les facteurs présents en haut **et** en bas."], [r`$\dfrac{7}{5}$`, "Plus rien en commun : la fraction est **irréductible**."]]),
    { titre: "À toi", ...E("", null, paires("Rends ces fractions irréductibles.", [[r`$\dfrac{36}{45}$`, r`$\dfrac{4}{5}$`], [r`$\dfrac{50}{75}$`, r`$\dfrac{2}{3}$`], [r`$\dfrac{45}{72}$`, r`$\dfrac{5}{8}$`]], r`$\dfrac{45}{72} = \dfrac{3 \times 3 \times 5}{2 \times 2 \times 2 \times 3 \times 3}$.`)) },
    { titre: "Irréductible ?", ...E("Une fraction est irréductible si le haut et le bas n'ont aucun diviseur commun, à part 1.", null, tri("Range.", ["Irréductible", "On peut simplifier"], [[r`$\dfrac{8}{9}$`, 0], [r`$\dfrac{21}{35}$`, 1], [r`$\dfrac{15}{16}$`, 0], [r`$\dfrac{13}{26}$`, 1]], r`$\dfrac{21}{35}$ : par 7. $\dfrac{13}{26} = \dfrac{1}{2}$. 8 et 9 ne sont pas premiers, mais ils n'ont rien en commun.`)) },
  ]),
  ...partie("3. Des problèmes", [
    { titre: "Des lots identiques", ...E("$84 = 2^2 \\times 3 \\times 7$ stylos et $60 = 2^2 \\times 3 \\times 5$ gommes. On veut des sacs tous identiques, sans reste.", null, nombre("Combien de sacs peut-on faire au maximum ?", 12, "On prend tout ce qui est commun : $2 \\times 2 \\times 3 = 12$. Chaque sac : 7 stylos et 5 gommes.", { i: "Quels facteurs sont présents dans les deux ?" })) },
    { titre: "Se retrouver", ...E("Un bus passe toutes les 12 min, un autre toutes les 18 min. Ils viennent de passer ensemble.", null, nombre("Dans combien de minutes passeront-ils de nouveau ensemble ?", 36, "12, 24, **36**. 18, **36**. Le premier multiple commun.", { u: "min" })) },
  ]),
];
export const defi = [E("**Défi.** $n = 2^3 \\times 5^2 \\times 7$.", null, choix("Lequel **n'est pas** un diviseur de $n$ ?", ["$16$", "$35$", "$50$", "$28$"], 0, "$16 = 2^4$ : il faudrait quatre facteurs 2, et $n$ n'en a que trois. Les autres se fabriquent avec les facteurs de $n$."))];
export const fiche = {
  idee: "Les nombres premiers sont les briques de tous les nombres.",
  cours: [["Décomposition", "Unique, à l'ordre près : $84 = 2^2 \\times 3 \\times 7$"], ["Fraction irréductible", "Aucun facteur commun en haut et en bas."]],
  methodes: [["Décomposer", ["Divise par 2 tant que possible.", "Puis par 3, 5, 7, 11...", "Arrête-toi quand il reste un nombre premier."], "$60 = 2^2 \\times 3 \\times 5$"], ["Rendre irréductible", ["Décompose le haut et le bas.", "Raye les facteurs communs.", "Multiplie ce qui reste."], r`$\dfrac{84}{60} = \dfrac{7}{5}$`]],
  pieges: [["Laisser un facteur non premier : $36 = 4 \\times 9$.", "$36 = 2^2 \\times 3^2$"], ["Rayer des termes d'une addition.", "On raye seulement des **facteurs** (multiplications)."]],
  test: [["Décompose 28.", "$2^2 \\times 7$"], [r`Simplifie $\dfrac{28}{42}$.`, r`$\dfrac{2}{3}$`], ["51 est-il premier ?", "Non : $3 \\times 17$"]],
};
export const cartes = [
  methode("Décomposer un nombre en facteurs premiers", ["Je divise par 2 tant que possible", "Puis par 3, 5, 7, 11...", "J'arrête quand il reste un nombre premier"]),
  methode("Rendre une fraction irréductible", ["Je décompose le haut et le bas", "Je raye les facteurs communs"]),
  formule("Qu'est-ce qu'une fraction irréductible ?", "Une fraction dont le haut et le bas n'ont que 1 comme diviseur commun"),
  formule("Nombre maximum de lots identiques", "Le produit de tous les facteurs premiers communs"),
];
export const retenir = ["Une seule décomposition pour chaque nombre.", "On raye les facteurs communs.", "Lots identiques : facteurs communs."];
export const labo = arb;
