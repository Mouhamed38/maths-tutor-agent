import { r, E, choix, nombre, but, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, DOUX, TRAIT, NOIR, nuage, cases } from "./outils.js";


const reglable = (p = {}) => nuage((n, s) => s.a * s.q ** n, { x: [-0.5, 6.5], y: [0, 16], gradY: 2, N: 6, curseurs: { a: { nom: "Départ $u_0$", min: 1, max: 16 }, q: { nom: "Raison $q$", min: .25, max: 2, pas: .25 } }, init: { a: 2, q: 1.5 }, lecture: (s) => r`$u_{n+1} = ${fr(s.q)}\,u_n$ : $${[0, 1, 2, 3].map((n) => fr(s.a * s.q ** n)).join("\\,;\\ ")}$…`, ...p });
const REP = [[1, "1 mm"], [1e3, "1 m"], [330e3, "Tour Eiffel"], [8849e3, "Everest"], [384400e6, "Lune"]];
const papier = ["libre", { w: 360, h: 100, init: { n: 0 }, curseurs: { n: { nom: "Pliages $n$", max: 42 } }, dessine: (sc, s, x) => {
  const e = .1 * 2 ** s.n, X = (mm) => 18 + 320 * (Math.log10(mm) + 1) / 13; sc.seg(10, 45, 350, 45, DOUX);
  sc.rect(X(.1), 38, Math.max(4, X(e) - X(.1)), 14, V, { rx: 4 });
  REP.forEach(([v, nom], i) => { const ok = e >= v; sc.seg(X(v), 32, X(v), 58, ok ? G : TRAIT, { "stroke-width": 2 }); sc.txt(X(v), i % 2 ? 24 : 74, nom, ok ? G : DOUX, { "font-size": 11, "text-anchor": i === 4 ? "end" : "middle" }); });
  const [q, u] = e < 1e3 ? [e, "mm"] : e < 1e6 ? [e / 1e3, "m"] : [e / 1e6, "km"]; x.lire(r`Épaisseur : $0,1 \times 2^{${s.n}}$ mm, soit **${fr(q, q > 100 ? 0 : 1)} ${u}**`);
} }];
const lin30 = (n) => 100 + 30 * n, exp20 = (n) => 100 * 1.2 ** n;

export const intro = {
  pourquoi: "Des bactéries qui doublent toutes les heures, un placement qui gagne 3 % par an, une voiture qui perd 20 % de sa valeur chaque année : à chaque étape, on **multiplie** par le même nombre. Ces suites démarrent doucement, puis surprennent.",
  savoir: ["reconnaître une suite géométrique et trouver sa raison ;", "calculer un terme lointain avec une puissance ;", "traduire une hausse ou une baisse en pourcentage répétée."],
  avant: [r`Une puissance : $2^3 = 2 \times 2 \times 2 = 8$.`, "Augmenter de 20 %, c'est multiplier par 1,2. Baisser de 20 %, c'est multiplier par 0,8."],
};
export const etapes = [
  ...partie("1. L'idée", [
    { titre: "Des bactéries qui doublent", ...E("Au départ, il y a 3 bactéries. Toutes les heures, leur nombre double. Fais passer les heures.", cases([3, 6, 12, 24, 48, 96], { avance: "Une heure passe", haut: "heure" }), but("Va jusqu'à l'heure 4.", (s) => s.vus === 5, { vus: 5, k: 4 }, "3, 6, 12, 24, 48. Chaque nombre est le double du précédent.")) },
    E("À l'heure 5, il y a 96 bactéries.", null, nombre("Combien y en a-t-il à l'heure 6 ?", 192, r`$96 \times 2 = 192$.`, { i: "Le nombre double encore." })),
    cours("Deux mots", "Une suite où l'on **multiplie toujours par le même nombre** s'appelle une suite **géométrique**.\n\nCe nombre s'appelle la **raison**. On la note $q$. Pour les bactéries, $q = 2$."),
    { titre: "Ça monte ou ça descend ?", ...E("Règle le départ et la raison. Regarde ce qui se passe quand la raison est plus petite que 1.", reglable(), but("Fabrique $16\\,;8\\,;4\\,;2$… : elle part de 16 et chaque terme est la moitié du précédent.", (s) => s.a === 16 && s.q === .5, { a: 16, q: .5 }, r`Prendre la moitié, c'est multiplier par 0,5. La raison est $q = 0,5$ et la suite descend, de moins en moins vite.`, (s) => s.a !== 16 ? "Règle d'abord le départ sur 16." : "Prendre la moitié, c'est multiplier par combien ?")) },
  ]),
  ...partie("2. Trouver la raison", [
    exemple("Comment faire ?", "On donne la suite $5\\,;15\\,;45\\,;135$…", [[r`$15 \div 5 = 3$`, "Pour trouver par combien on a multiplié, on divise."], [r`$45 \div 15 = 3$ et $135 \div 45 = 3$`, "On vérifie : c'est le même nombre à chaque fois."], ["$q = 3$", "La suite est géométrique de raison 3."]]),
    { titre: "À toi", ...E("Toujours « le suivant divisé par celui d'avant ».", null, nombre("$2\\,;8\\,;32\\,;128$… Quelle est la raison ?", 4, r`$8 \div 2 = 4$, et $32 \div 8 = 4$.`, { i: "Divise 8 par 2." })) },
    E("", null, nombre("$100\\,;50\\,;25$… Quelle est la raison ?", .5, r`$50 \div 100 = 0,5$. La suite descend : la raison est entre 0 et 1.`, { i: "Le suivant divisé par celui d'avant : $50 \\div 100$." })),
    { titre: "Ajouter ou multiplier ?", ...E("Arithmétique : on ajoute toujours le même nombre. Géométrique : on multiplie toujours par le même nombre.", null, tri("Range chaque suite.", ["Arithmétique (on ajoute)", "Géométrique (on multiplie)"], [["$2\\,;4\\,;6\\,;8$", 0], ["$2\\,;4\\,;8\\,;16$", 1], ["$9\\,;3\\,;1$", 1], ["$9\\,;6\\,;3$", 0], ["$u_{n+1} = 5u_n$", 1], ["$u_{n+1} = u_n + 5$", 0]], r`Pour $9\,;3\,;1$, on multiplie par $\dfrac{1}{3}$, c'est-à-dire qu'on divise par 3.`)) },
  ]),
  ...partie("3. Sauter directement au bon terme", [
    { titre: "Compter les multiplications", ...E("Au départ 3, puis on multiplie par 2 à chaque heure. Déplace le curseur et regarde les facteurs s'ajouter.", ["libre", { w: 360, h: 60, init: { n: 0 }, curseurs: { n: { nom: "Heure $n$", max: 7 } }, dessine: (sc, s, x) => { const l = 40; for (let i = 0; i <= s.n; i++) { sc.rect(12 + 42 * i, 12, l, 34, i ? G : V, { rx: 7 }); sc.txt(32 + 42 * i, 35, i ? "× 2" : "3", NOIR, { "font-weight": 700 }); } x.lire(s.n ? r`$u_{${s.n}} = 3 ${s.n > 1 ? r`\times 2^{${s.n}}` : r`\times 2`} = ${3 * 2 ** s.n}$` : "$u_0 = 3$"); } }], choix("À l'heure 5, combien de fois a-t-on multiplié par 2 ?", ["5 fois", "2 fois", "10 fois"], 0, r`Multiplier 5 fois de suite par 2, c'est multiplier par $2 \times 2 \times 2 \times 2 \times 2 = 2^5$.`)) },
    cours("La formule", r`Pour aller de $u_0$ à $u_n$, on multiplie $n$ fois par $q$. Multiplier $n$ fois par $q$, c'est multiplier par $q^n$. Donc :` + "\n\n" + r`$$u_n = u_0 \times q^n$$` + "\n\nLe départ n'est compté qu'une fois : la puissance porte seulement sur $q$."),
    exemple("Un exemple fait ensemble", "$u_0 = 5$ et $q = 2$. Cherchons $u_6$.", [["De $u_0$ à $u_6$ : 6 multiplications par 2", "Le rang passe de 0 à 6."], [r`$2^6 = 64$`, "$2, 4, 8, 16, 32, 64$ : on compte 6 nombres."], [r`$u_6 = 5 \times 64 = 320$`, "On calcule la puissance d'abord, puis on multiplie par le départ."]]),
    { titre: "À toi", ...E("", null, nombre("$u_0 = 4$ et $q = 3$. Calcule $u_3$.", 108, r`$u_3 = 4 \times 3^3 = 4 \times 27 = 108$.`, { i: r`$3^3 = 3 \times 3 \times 3 = 27$.` })) },
    E("Si on part d'un autre rang, on compte les multiplications entre les deux rangs, comme les sauts d'une suite arithmétique.", null, nombre("$u_2 = 12$ et $q = 2$. Calcule $u_5$.", 96, r`Du rang 2 au rang 5, il y a 3 multiplications : $12 \times 2^3 = 12 \times 8 = 96$. En général : $u_n = u_p \times q^{n-p}$.`, { i: "$5 - 2 = 3$ multiplications par 2." })),
    { titre: "La surprise des doublements", ...E("Une feuille mesure 0,1 mm d'épaisseur. À chaque pliage, l'épaisseur double. Devine : combien de pliages pour dépasser la tour Eiffel ?", papier, but("Trouve le **premier** pliage qui dépasse la tour Eiffel.", (s) => s.n === 22, { n: 22 }, r`22 pliages suffisent, en théorie : $0,1 \times 2^{22}$ mm font environ 419 m.`, (s) => s.n > 22 ? "Ça dépasse, mais est-ce le premier ?" : "Pas encore assez haut.")) },
  ]),
  ...partie("4. Les pourcentages répétés", [
    exemple("Un village qui grandit", "Un village a 1 000 habitants. Il gagne 3 % d'habitants chaque année.", [[r`$1\,000 + 3\,\% \text{ de } 1\,000 = 1\,000 \times 1,03$`, "Gagner 3 %, c'est garder les 100 % et ajouter 3 % : on multiplie par 1,03."], [r`Chaque année : $\times 1,03$`, "On multiplie toujours par le même nombre : la suite est géométrique de raison 1,03."], [r`$u_n = 1\,000 \times 1,03^n$`, "C'est le nombre d'habitants après $n$ années."]]),
    { titre: "À toi", ...E("Une voiture coûte 20 000 €. Chaque année, elle perd 10 % de sa valeur.", null, choix("Quelle est la raison de la suite des prix ?", ["$0,9$", "$0,1$", "$1,1$", "$-10$"], 0, r`Elle garde 90 % de sa valeur : on multiplie par 0,9. Donc $u_n = 20\,000 \times 0,9^n$.`, { 1: "0,1 donnerait ce qu'elle perd, pas ce qui reste.", 2: "1,1 correspond à une hausse de 10 %.", 3: "On n'enlève pas 10 €, on enlève 10 %." })) },
    { titre: "Qui gagne à long terme ?", ...E("Deux placements de 100 €. En **bleu** : 30 € de plus par an. En **violet** : 20 % de plus par an. Avance dans le temps.", ["repere", { x: [-0.5, 8.5], y: [0, 450], gradY: 50, h: 270, curseurs: { n: { nom: "Années $n$", max: 8 } }, init: { n: 1 }, plus: (d, s) => { for (let n = 0; n <= s.n; n++) { d.pt(n - .1, lin30(n), "", B); d.pt(n + .1, exp20(n), "", V); } }, lecture: (s) => `Année ${s.n} : bleu **${fr(lin30(s.n))} €**, violet **${fr(exp20(s.n), 0)} €**` }], nombre("À partir de quelle année le violet passe-t-il devant ?", 6, "Année 5 : 250 € contre 249 €. Année 6 : 280 € contre 299 €. Quand la raison est plus grande que 1, la suite géométrique finit toujours par gagner.", { i: "Avance d'année en année et compare les deux montants." })) },
  ]),
  ...partie("5. Retrouver la suite", [
    exemple("Avec deux termes", "$u_1 = 6$ et $u_4 = 48$, avec $q$ positif.", [["Du rang 1 au rang 4 : 3 multiplications", "$4 - 1 = 3$."], [r`$48 \div 6 = 8$, donc $q^3 = 8$`, "Les 3 multiplications réunies ont multiplié par 8."], [r`$q = 2$`, r`Car $2 \times 2 \times 2 = 8$.`], [r`$u_0 = 6 \div 2 = 3$`, "Pour reculer d'un rang, on divise par la raison."]]),
    { titre: "À toi", ...E("$u_0 = 5$ et $u_2 = 45$, avec $q$ positif.", null, pas("Trouve la suite.", [["$u_0 = 5$, $u_2 = 45$", [["$q^2 = 9$", true], ["$2q = 9$", false, "On multiplie 2 fois par $q$ : c'est $q^2$."], ["$q = 40$", false, "On ne fait pas une soustraction : on divise 45 par 5."]], "Que peut-on écrire ?"], ["$q^2 = 9$", [["$q = 3$", true], ["$q = 4,5$", false, r`$4,5 \times 4,5 = 20,25$, pas 9.`]], "Combien vaut $q$ ?"]], r`$u_n = 5 \times 3^n$`, "")) },
  ]),
];
export const defi = [E("**Défi.** Une voiture perd 20 % de sa valeur chaque année.", null, nombre("Au bout de combien d'années entières vaut-elle **moins de la moitié** de son prix ?", 4, r`On multiplie par 0,8 chaque année. $0,8^3 = 0,512$ et $0,8^4 \approx 0,41$ : il faut 4 ans.`, { i: r`Calcule $0,8^2$, $0,8^3$… jusqu'à passer sous 0,5.`, u: "ans" })), E("**Défi.** On multiplie par 2, **puis** on ajoute 1.", null, choix("$u_{n+1} = 2u_n + 1$, avec $u_0 = 1$. Quelle est sa nature ?", ["Ni arithmétique, ni géométrique", "Géométrique de raison 2", "Arithmétique de raison 1"], 0, r`$1, 3, 7, 15$ : on ajoute 2, puis 4 ; on multiplie par 3, puis par $\dfrac{7}{3}$. Rien n'est constant.`))];
export const fiche = {
  idee: "Dans une suite géométrique, on multiplie toujours par le même nombre : la raison $q$. Répéter une hausse ou une baisse en pourcentage donne toujours une suite géométrique.",
  cours: [["Définition", r`$u_{n+1} = q \times u_n$ : le terme suivant est le terme actuel multiplié par la raison.`], ["Terme de rang $n$", r`$$u_n = u_0 \times q^n$$` + "\n\n" + r`Si on part d'un autre rang $p$ : $u_n = u_p \times q^{n-p}$.`], ["Pourcentages", r`Hausse de $t\,\%$ répétée : $q = 1 + \dfrac{t}{100}$. Baisse de $t\,\%$ répétée : $q = 1 - \dfrac{t}{100}$.`], ["Sens de variation (départ positif)", "$q > 1$ : la suite monte de plus en plus vite. $0 < q < 1$ : elle descend et s'approche de 0."]],
  methodes: [["Trouver la raison", ["Divise un terme par celui d'avant.", "Vérifie sur un autre couple de termes."], r`$5\,;15\,;45$… : $15 \div 5 = 3$, donc $q = 3$.`],
    ["Calculer un terme lointain", ["Compte les multiplications.", "Calcule la puissance de $q$.", "Multiplie par le départ."], r`$u_0 = 5$, $q = 2$ : $u_6 = 5 \times 2^6 = 320$.`],
    ["Traduire un pourcentage répété", ["Transforme le pourcentage en multiplication.", "Ce nombre est la raison $q$.", r`Écris $u_n = u_0 \times q^n$.`], r`20 000 € qui perdent 10 % par an : $u_n = 20\,000 \times 0,9^n$.`]],
  pieges: [[r`Calculer $(u_0 \times q)^n$.`, "La puissance porte seulement sur $q$. Calcule $q^n$ d'abord."], ["Croire que +3 % répété 10 fois fait +30 %.", r`On multiplie : $1,03^{10} \approx 1,34$, donc environ +34 %.`], ["Prendre $q = 0,1$ pour une baisse de 10 %.", "Il reste 90 % : $q = 0,9$."]],
  test: [["$u_0 = 2$ et $q = 5$. Combien vaut $u_3$ ?", r`$2 \times 5^3 = 2 \times 125 = 250$`], ["Un prix de 80 € augmente de 5 % par an. Écris son prix après $n$ années.", r`$u_n = 80 \times 1,05^n$`], ["$u_3 = 40$ et $q = 2$. Combien vaut $u_2$ ?", r`On recule d'un rang : $40 \div 2 = 20$.`], ["$81\\,;27\\,;9\\,;3$… Quelle est la raison ?", r`$27 \div 81 = \dfrac{1}{3}$`]],
};
export const cartes = [
  formule("Suite géométrique : comment passe-t-on d'un terme au suivant ?", r`On multiplie toujours par le même nombre, la raison $q$` + "\n" + r`$u_{n+1} = q \times u_n$`),
  formule("Suite géométrique : $u_n$ à partir de $u_0$", r`$u_n = u_0 \times q^n$`),
  formule("Suite géométrique : $u_n$ à partir de $u_p$", r`$u_n = u_p \times q^{n-p}$`),
  formule(r`Hausse de $t\,\%$ à chaque étape : quelle raison ?`, r`$q = 1 + \dfrac{t}{100}$` + "\nExemple : +3 % donne $q = 1,03$"),
  formule(r`Baisse de $t\,\%$ à chaque étape : quelle raison ?`, r`$q = 1 - \dfrac{t}{100}$` + "\nExemple : −20 % donne $q = 0,8$"),
  methode("Trouver la raison d'une suite géométrique", ["Je divise un terme par celui d'avant", "Je vérifie sur un autre couple de termes"]),
  formule("Arithmétique ou géométrique : comment choisir ?", "On ajoute toujours le même nombre : arithmétique\nOn multiplie toujours par le même nombre : géométrique"),
];
export const retenir = [r`On multiplie toujours par la raison $q$ : $u_{n+1} = q \times u_n$.`, r`$u_n = u_0 \times q^n$ : on calcule la puissance d'abord.`, r`Un pourcentage répété donne une suite géométrique, avec $q = 1 + \dfrac{t}{100}$.`];
export const labo = reglable();
