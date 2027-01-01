// Exercices maison : pour les chapitres où MathALÉA n'a rien (ou presque) d'auto-corrigé.
// Chaque exercice fabrique une question au hasard, avec sa correction. Les titres sont dans src/exercices_maison.py.
import { fr, pgcd } from "./base.js";

const r = String.raw;
/** Nombre négatif entre parenthèses */
const p = (x) => (x < 0 ? `(${fr(x)})` : fr(x));
/** a x + b en LaTeX */
const lin = (a, b, x = "x") => (a === 0 ? fr(b) : `${a === 1 ? "" : a === -1 ? "-" : fr(a)}${x}${b ? ` ${b > 0 ? "+" : "-"} ${fr(Math.abs(b))}` : ""}`);
const plus = (b) => (b < 0 ? `- ${fr(-b)}` : `+ ${fr(b)}`);
const frac = (a, b) => { const d = pgcd(a, b) * (b < 0 ? -1 : 1); a /= d; b /= d; return b === 1 ? fr(a) : `${a < 0 ? "-" : ""}\\dfrac{${Math.abs(a)}}{${b}}`; };
const s = (n) => (n > 1 ? "s" : "");
// Types de réponse
const nombre = (q, rep, corr, o = {}) => ({ q, rep, corr, ...o });
const choix = (q, bonne, fausses, corr, o = {}) => ({ q, bonne, fausses: [...new Set(fausses)].filter((f) => f !== bonne).slice(0, 3), corr, ...o });
const ouiNon = (q, oui, corr, o = {}) => choix(q, oui ? "Oui" : "Non", [oui ? "Non" : "Oui"], corr, { fixe: ["Oui", "Non"], ...o });

export const EXOS = {
  // ---- 5e : une grandeur en fonction d'une autre
  "M-dependance_5-1": (h) => {
    const a = h.e(2, 9), b = h.e(2, 6), n = h.e(3, 12);
    return h.c([
      () => nombre(`Un taxi demande ${a} € au départ, puis ${b} € par kilomètre. Le prix pour $n$ kilomètres est $${b}n + ${a}$.\n\nQuel est le prix pour ${n} km ?`, b * n + a, `On remplace $n$ par ${n} : $${b} \\times ${n} + ${a} = ${b * n} + ${a} = ${b * n + a}$ €.`, { u: "€" }),
      () => nombre(`Une plante mesure ${a} cm. Elle grandit de ${b} cm par semaine. Après $s$ semaines, elle mesure $${a} + ${b}s$ centimètres.\n\nCombien mesure-t-elle après ${n} semaines ?`, b * n + a, `On remplace $s$ par ${n} : $${a} + ${b} \\times ${n} = ${a} + ${b * n} = ${b * n + a}$ cm. La multiplication se fait d'abord.`, { u: "cm" }),
      () => { const T = 10 * h.e(5, 9), k = h.e(2, 4), m = h.e(3, 10); return nombre(`Une cuve contient ${T} L d'eau. Elle perd ${k} L par minute. Après $t$ minutes, il reste $${T} - ${k}t$ litres.\n\nCombien reste-t-il de litres après ${m} minutes ?`, T - k * m, `On remplace $t$ par ${m} : $${T} - ${k} \\times ${m} = ${T} - ${k * m} = ${T - k * m}$ L.`, { u: "L" }); },
    ])();
  },
  "M-dependance_5-2": (h) => {
    const a = h.e(10, 25), b = h.e(2, 8);
    return h.c([
      () => choix(`Un club demande ${a} € d'inscription, puis ${b} € par séance. On note $n$ le nombre de séances.\n\nQuelle formule donne le prix total ?`, `$${a} + ${b}n$`, [`$${a + b}n$`, `$${a}n + ${b}$`, `$${a * b}n$`], `L'inscription se paie **une seule fois** : ${a}. Chaque séance coûte ${b} €, donc $n$ séances coûtent $${b}n$. Total : $${a} + ${b}n$.`),
      () => choix(`Un carré a un côté de longueur $c$.\n\nQuelle formule donne son périmètre ?`, "$4c$", ["$c^2$", "$c + 4$", "$2c$"], "Un carré a 4 côtés de longueur $c$ : $c + c + c + c = 4c$. Et $c^2$, c'est son aire."),
      () => choix(`Une bougie mesure ${a} cm. Elle perd ${b > 4 ? 2 : b} cm par heure. On note $t$ le nombre d'heures.\n\nQuelle formule donne sa hauteur ?`, `$${a} - ${b > 4 ? 2 : b}t$`, [`$${a} + ${b > 4 ? 2 : b}t$`, `$${a - (b > 4 ? 2 : b)}t$`, `$${b > 4 ? 2 : b}t - ${a}$`], `On part de ${a} cm et on **enlève** ${b > 4 ? 2 : b} cm pour chaque heure.`),
      () => choix(`Un rectangle a une largeur de ${b} cm et une longueur de $L$ cm.\n\nQuelle formule donne son aire, en cm² ?`, `$${b}L$`, [`$2L + ${2 * b}$`, `$L + ${b}$`, `$${2 * b}L$`], `Aire d'un rectangle : largeur × longueur, donc $${b} \\times L = ${b}L$.`),
    ])();
  },
  "M-dependance_5-3": (h) => {
    const a = h.e(3, 12), b = h.e(2, 7), n = h.e(3, 12), T = b * n + a;
    return h.c([
      () => nombre(`Le prix de $n$ tours de manège est $${b}n + ${a}$ euros, avec l'entrée du parc. Sami a payé ${T} €.\n\nCombien a-t-il fait de tours ?`, n, `On enlève l'entrée : $${T} - ${a} = ${b * n}$. Puis on partage : $${b * n} \\div ${b} = ${n}$ tours.`),
      () => nombre(`La hauteur d'eau dans un aquarium après $t$ minutes est $${a} + ${b}t$ centimètres.\n\nAu bout de combien de minutes y a-t-il ${T} cm d'eau ?`, n, `L'eau a monté de $${T} - ${a} = ${b * n}$ cm, à ${b} cm par minute : $${b * n} \\div ${b} = ${n}$ minutes.`, { u: "min" }),
    ])();
  },
  "M-dependance_5-4": (h) => {
    const [x, y, pq] = h.c([["la durée du trajet", "la distance parcourue", "Plus on roule longtemps, plus on va loin."], ["le nombre de croissants achetés", "le prix à payer", "Le prix change quand on achète plus de croissants."], ["le côté d'un carré", "l'aire du carré", "On choisit le côté, et l'aire en découle."], ["l'heure de la journée", "la température dehors", "L'heure avance toute seule, et la température change avec elle."], ["le nombre de pages lues", "le nombre de pages qui restent", "On lit, et le nombre de pages restantes diminue."], ["la quantité d'essence achetée", "le montant affiché à la pompe", "On choisit les litres, le montant suit."]]);
    return choix(`On étudie deux grandeurs : ${h.m([x, y]).join(" et ")}.\n\nQuelle phrase est la plus naturelle ?`, `${y[0].toUpperCase() + y.slice(1)} en fonction de ${x.replace(/^le /, "@le ").replace("de @le ", "du ").replace("@", "")}`.replace("de le ", "du "), [`${x[0].toUpperCase() + x.slice(1)} en fonction de ${y}`.replace("de le ", "du ")], `${pq} On étudie donc ${y} **en fonction de** ${x}.`.replace("**en fonction de** le ", "**en fonction du** "));
  },

  // ---- 4e
  "M-reciproque_pythagore_4-1": (h) => {
    const [a, b, c] = h.c([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]), k = a < 6 ? h.e(1, 3) : 1, oui = h.c([true, false]), A = a * k, B = b * k, C = c * k + (oui ? 0 : h.c([1, -1])), [x, y, z] = h.m([["AB", A], ["AC", B], ["BC", C]]);
    return ouiNon(`Un triangle ABC a pour côtés ${[x, y, z].map(([n, v]) => `$${n} = ${v}$ cm`).join(", ")}.\n\nEst-il rectangle ?`, A * A + B * B === C * C, `Le plus grand côté est [BC].\n\nD'une part : $BC^2 = ${C}^2 = ${fr(C * C)}$.\n\nD'autre part : $AB^2 + AC^2 = ${A}^2 + ${B}^2 = ${fr(A * A + B * B)}$.\n\n${oui ? "Il y a égalité : d'après la réciproque du théorème de Pythagore, ABC est rectangle en A." : "Les deux résultats sont différents : ABC n'est pas rectangle."}`);
  },
  "M-reciproque_pythagore_4-2": (h) => {
    const [a, b, c] = h.c([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [9, 12, 15]]), S = h.m(["R", "S", "T"]), cote = (i, j) => [S[i], S[j]].sort().join("");
    return choix(`Un triangle RST vérifie : ${h.m([[cote(0, 1), a], [cote(0, 2), b], [cote(1, 2), c]]).map(([n, v]) => `$${n} = ${v}$`).join(", ")}. On a vérifié que $${c}^2 = ${a}^2 + ${b}^2$.\n\nEn quel sommet est l'angle droit ?`, `En ${S[0]}`, [`En ${S[1]}`, `En ${S[2]}`], `Le plus grand côté est [${cote(1, 2)}]. L'angle droit est **en face**, au sommet qui n'est pas dans ce nom : ${S[0]}.`);
  },
  "M-pyramides_4-1": (h) => {
    const a = h.e(2, 9), b = h.e(2, 8), c = h.e(1, 4) * 3;
    return h.c([
      () => nombre(`Une pyramide a pour base un rectangle de ${a} cm sur ${b} cm, et pour hauteur ${c} cm.\n\nQuel est son volume ?`, a * b * c / 3, `Aire de la base : $${a} \\times ${b} = ${a * b}$ cm².\n\n$\\mathcal{V} = \\dfrac{${a * b} \\times ${c}}{3} = ${a * b * c / 3}$ cm³.`, { u: "cm³" }),
      () => nombre(`Une pyramide a pour base un carré de côté ${a} m, et pour hauteur ${c} m.\n\nQuel est son volume ?`, a * a * c / 3, `Aire de la base : $${a}^2 = ${a * a}$ m².\n\n$\\mathcal{V} = \\dfrac{${a * a} \\times ${c}}{3} = ${a * a * c / 3}$ m³.`, { u: "m³" }),
      () => choix(`Un cône a un rayon de ${a} cm et une hauteur de ${c} cm.\n\nQuel est son volume exact ?`, `$${a * a * c / 3}\\pi$ cm³`, [`$${a * a * c}\\pi$ cm³`, `$${2 * a * c / 3}\\pi$ cm³`, `$${a * c}\\pi$ cm³`, `$${a * a * c / 3 + a}\\pi$ cm³`], `$\\mathcal{V} = \\dfrac{\\pi \\times ${a}^2 \\times ${c}}{3} = \\dfrac{${a * a * c}\\pi}{3} = ${a * a * c / 3}\\pi$ cm³.`),
    ])();
  },
  "M-pyramides_4-2": (h) => {
    const B = h.e(4, 20), H = h.e(1, 5) * 3, V = B * H / 3;
    return nombre(`Une pyramide a un volume de ${V} cm³ et une base d'aire ${B} cm².\n\nQuelle est sa hauteur ?`, H, `$${V} = \\dfrac{${B} \\times h}{3}$, donc $${B} \\times h = ${V} \\times 3 = ${3 * V}$, et $h = ${3 * V} \\div ${B} = ${H}$ cm.`, { u: "cm" });
  },

  // ---- 3e : inéquations
  "M-inequations_3-1": (h) => {
    const a = h.z(-5, 5), b = h.e(-9, 9), x = h.z(-5, 5), v = a * x + b, c = v + h.c([-2, -1, 0, 1, 2]), sg = h.c([["<", (u, w) => u < w], [">", (u, w) => u > w], ["\\leqslant", (u, w) => u <= w], ["\\geqslant", (u, w) => u >= w]]), ok = sg[1](v, c);
    return ouiNon(`Le nombre $${fr(x)}$ est-il solution de l'inéquation $${lin(a, b)} ${sg[0]} ${fr(c)}$ ?`, ok, `On remplace $x$ par $${fr(x)}$ : $${fr(a)} \\times ${p(x)} ${b ? plus(b) : ""} = ${fr(v)}$.\n\nA-t-on $${fr(v)} ${sg[0]} ${fr(c)}$ ? ${ok ? "Oui" : "Non"}, donc $${fr(x)}$ ${ok ? "est" : "n'est pas"} solution.`);
  },
  "M-inequations_3-2": (h) => {
    const a = h.c([-5, -4, -3, -2, 2, 3, 4, 5]), b = h.z(-9, 9), k = h.e(-6, 6), c = a * k + b, S = ["<", ">", "\\leqslant", "\\geqslant"], i = h.e(0, 3), inv = [1, 0, 3, 2], j = a < 0 ? inv[i] : i;
    return choix(`Résous l'inéquation $${lin(a, b)} ${S[i]} ${fr(c)}$.`, `$x ${S[j]} ${fr(k)}$`, [`$x ${S[inv[j]]} ${fr(k)}$`, `$x ${S[j]} ${fr(k ? -k : a)}$`, `$x ${S[inv[j]]} ${fr(k ? -k : a)}$`], `On ${b > 0 ? "enlève" : "ajoute"} ${Math.abs(b)} des deux côtés : $${lin(a, 0)} ${S[i]} ${fr(c - b)}$.\n\nOn divise par $${fr(a)}$, qui est **${a < 0 ? "négatif : on retourne le signe" : "positif : le signe ne change pas"}**.\n\n$x ${S[j]} ${fr(k)}$`);
  },
  "M-inequations_3-3": (h) => {
    const prix = h.e(5, 9), red = prix - h.e(2, 4), n = h.e(5, 15), carte = (prix - red) * n;
    return h.c([
      () => nombre(`À la piscine, l'entrée coûte ${prix} €. Avec une carte à ${carte} €, l'entrée ne coûte plus que ${red} €.\n\nÀ partir de combien d'entrées la carte est-elle **strictement** plus avantageuse ?`, n + 1, `On note $x$ le nombre d'entrées : $${carte} + ${red}x < ${prix}x$.\n\nOn enlève $${red}x$ : $${carte} < ${lin(prix - red, 0)}$, donc $x > ${n}$.\n\nÀ ${n} entrées, c'est le même prix. La carte devient plus avantageuse à partir de **${n + 1}** entrées.`),
      () => { const L = h.e(3, 9), M = h.e(5, 14), P = 2 * (L + M); return nombre(`Un rectangle a une largeur de ${L} cm. Son périmètre doit être inférieur ou égal à ${P} cm.\n\nQuelle est la plus grande longueur possible ?`, M, `On note $x$ la longueur : $2x + ${2 * L} \\leqslant ${P}$, donc $2x \\leqslant ${P - 2 * L}$, et $x \\leqslant ${M}$.`, { u: "cm" }); },
      () => { const m = h.e(3, 8), d = h.e(10, 30), q = h.e(5, 12), r0 = h.e(1, m - 1), T = d + m * q + r0; return nombre(`Inès a ${T} €. Elle achète un livre à ${d} €, puis des carnets à ${m} € chacun.\n\nCombien de carnets peut-elle acheter au maximum ?`, q, `$${d} + ${m}x \\leqslant ${T}$, donc $${m}x \\leqslant ${T - d}$, et $x \\leqslant ${fr((T - d) / m)}$.\n\n$x$ est un nombre entier : ${q} carnets au maximum.`); },
    ])();
  },

  // ---- Seconde
  "M-parite-1": (h) => {
    const a = h.z(-6, 6), b = h.z(-9, 9), [f, t, c] = h.c([
      [`x^2 ${plus(b)}`, 0, `$f(-x) = (-x)^2 ${plus(b)} = x^2 ${plus(b)} = f(x)$`],
      [`${lin(a, 0, "x^2")} ${plus(b)}`, 0, `$(-x)^2 = x^2$, donc $f(-x) = f(x)$`],
      [`${lin(a, 0, "x^3")} ${b > 0 ? "+" : "-"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}x`, 1, `$(-x)^3 = -x^3$, donc tous les signes changent : $f(-x) = -f(x)$`],
      [`\\dfrac{${fr(b)}}{x}`, 1, `$f(-x) = \\dfrac{${fr(b)}}{-x} = -\\dfrac{${fr(b)}}{x} = -f(x)$`],
      [`x^2 ${b > 0 ? "+" : "-"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}x`, 2, `$f(1) = ${1 + b}$ et $f(-1) = ${1 - b}$ : ni égaux, ni opposés`],
      [lin(a, b), 2, `$f(1) = ${fr(a + b)}$ et $f(-1) = ${fr(b - a)}$ : ni égaux, ni opposés`],
      [`|x| ${plus(b)}`, 0, `$|-x| = |x|$, donc $f(-x) = f(x)$`]]), N = ["Paire", "Impaire", "Ni paire, ni impaire"];
    return choix(`La fonction $f$ définie ${f.includes("dfrac") ? "pour tout réel $x$ non nul" : "sur $\\mathbb{R}$"} par $f(x) = ${f}$ est-elle paire ou impaire ?`, N[t], N, `${c}.\n\n${["La fonction est **paire**.", "La fonction est **impaire**.", "Elle n'est **ni paire, ni impaire**."][t]}`, { fixe: N });
  },
  "M-parite-2": (h) => {
    const a = h.e(1, 9), b = h.z(-9, 9), pair = h.c([true, false]);
    return nombre(`$f$ est une fonction **${pair ? "paire" : "impaire"}** définie sur $\\mathbb{R}$, et $f(${a}) = ${fr(b)}$.\n\nCombien vaut $f(-${a})$ ?`, pair ? b : -b, pair ? `$f$ est paire : $f(-x) = f(x)$. Donc $f(-${a}) = f(${a}) = ${fr(b)}$.` : `$f$ est impaire : $f(-x) = -f(x)$. Donc $f(-${a}) = -f(${a}) = ${fr(-b)}$.`);
  },
  "M-parite-3": (h) => {
    const pair = h.c([true, false]), a = h.e(1, 4), b = a + h.e(1, 4), cr = h.c([true, false]), sens = (c) => (c ? "croissante" : "décroissante");
    return choix(`$f$ est une fonction **${pair ? "paire" : "impaire"}**. Elle est ${sens(cr)} sur $[${a}\\ ;\\ ${b}]$.\n\nQue peut-on dire sur $[-${b}\\ ;\\ -${a}]$ ?`, `Elle est ${sens(pair ? !cr : cr)}`, [`Elle est ${sens(pair ? cr : !cr)}`, "On ne peut rien dire"], pair ? `La courbe est symétrique par rapport à l'axe vertical, comme dans un miroir. Le sens de variation s'inverse : elle est ${sens(!cr)}.` : `La courbe est symétrique par rapport à l'origine : un demi-tour. Le sens de variation ne change pas : elle est ${sens(cr)}.`);
  },
  "M-echantillonnage-1": (h) => {
    const n = h.c([20, 25, 40, 50, 80, 100, 200]), k = h.e(Math.ceil(n * .2), Math.floor(n * .7));
    return nombre(`Dans un échantillon de ${n} personnes, ${k} portent des lunettes.\n\nQuelle est la fréquence observée ? (en écriture décimale)`, k / n, `$\\dfrac{${k}}{${n}} = ${fr(k / n, 4)}$, soit ${fr(100 * k / n, 2)} %.`);
  },
  "M-echantillonnage-2": (h) => {
    const P = h.c([.1, .2, .3, .4, .5, .6, .25]), n = h.c([100, 200, 400, 1000]);
    return h.c([
      () => nombre(`La probabilité d'un succès est ${fr(P)}. On simule un échantillon de taille ${n}.\n\nAutour de combien de succès s'attend-on ?`, P * n, `$${fr(P)} \\times ${n} = ${fr(P * n)}$. Le nombre obtenu ne sera pas exactement celui-là : il varie d'un échantillon à l'autre.`),
      () => { const T = h.m([20, 200, 2000, 50, 500]).slice(0, 3), m = Math.max(...T); return choix(`On simule des échantillons d'un même lancer de pièce, de trois tailles : ${T.join(", ")}.\n\nPour quelle taille les fréquences seront-elles, en général, les plus proches de 0,5 ?`, `${m}`, T.map(String), `Plus l'échantillon est grand, moins la fréquence bouge. La plus grande taille est ${m}.`); },
    ])();
  },
  "M-echantillonnage-3": (h) => {
    const n = h.c([100, 500, 1000]), P = h.c([.2, .3, .4, .6]), c = h.c([0, 1]);
    return choix(c ? "Que renvoie ce programme ?" : "Que modélise `random() < " + P + "` dans ce programme ?", c ? "La fréquence des succès dans l'échantillon" : `Un succès de probabilité ${fr(P)}`, c ? ["Le nombre de succès", "La probabilité exacte du succès", "La taille de l'échantillon"] : [`Un succès de probabilité ${fr(1 - P)}`, "Un nombre entier entre 0 et 1", `Un échantillon de taille ${fr(P)}`], c ? "`s` compte les succès. On le divise par la taille de l'échantillon : c'est une fréquence **observée**, qui change à chaque exécution." : `\`random()\` donne un nombre au hasard entre 0 et 1. Il est plus petit que ${fr(P)} dans ${fr(100 * P)} % des cas.`, { code: ["from random import random", "", "def simule():", "    s = 0", `    for i in range(${n}):`, `        if random() < ${P}:`, "            s = s + 1", `    return s / ${n}`] });
  },
  "M-echantillonnage-4": (h) => {
    const q = h.c([5, 10, 20, 25, 40, 50, 100]), n = q * q, P = h.c([.3, .4, .5, .6]), v = h.e(0, 1);
    return v ? nombre(`On prélève un échantillon de taille ${fr(n)}. L'écart habituel entre la fréquence observée et la probabilité est d'environ $\\dfrac{1}{\\sqrt{n}}$.\n\nCombien vaut cet écart ? (en écriture décimale)`, 1 / q, `$\\sqrt{${fr(n)}} = ${q}$, donc $\\dfrac{1}{${q}} = ${fr(1 / q, 3)}$, soit ${fr(100 / q)} %.`)
      : nombre(`On veut un écart habituel $\\dfrac{1}{\\sqrt{n}}$ égal à ${fr(1 / q, 3)}, autour d'une probabilité de ${fr(P)}.\n\nQuelle taille d'échantillon $n$ faut-il ?`, n, `$\\sqrt{n} = \\dfrac{1}{${fr(1 / q, 3)}} = ${q}$, donc $n = ${q}^2 = ${fr(n)}$. La probabilité ${fr(P)} ne sert pas ici.`);
  },
  "M-logique-1": (h) => {
    const a = h.e(2, 9), [q, b, f, c] = h.c([
      [`$x > ${a}$`, `$x \\leqslant ${a}$`, [`$x < ${a}$`, `$x \\geqslant ${a}$`], "Le contraire de « strictement plus grand » est « plus petit **ou égal** »."],
      [`$x \\geqslant ${a}$`, `$x < ${a}$`, [`$x \\leqslant ${a}$`, `$x > ${a}$`], "Le contraire de « plus grand ou égal » est « **strictement** plus petit »."],
      ["Tous les élèves ont un cahier", "Au moins un élève n'a pas de cahier", ["Aucun élève n'a de cahier", "Tous les élèves ont deux cahiers"], "Pour contredire « tous », **un seul** contre-exemple suffit."],
      ["Il existe un triangle bleu", "Aucun triangle n'est bleu", ["Un triangle n'est pas bleu", "Tous les triangles sont bleus"], "Le contraire de « il en existe un » est « il n'y en a **aucun** »."],
      ["Il pleut et il fait froid", "Il ne pleut pas ou il ne fait pas froid", ["Il ne pleut pas et il ne fait pas froid", "Il pleut ou il fait froid"], "Le contraire de « A **et** B » est « non A **ou** non B »."],
      [`$n$ est pair ou $n > ${a}$`, `$n$ est impair et $n \\leqslant ${a}$`, [`$n$ est impair ou $n \\leqslant ${a}$`, `$n$ est impair et $n < ${a}$`], "Le contraire de « A **ou** B » est « non A **et** non B »."]]);
    return choix(`Quelle est la négation de : « ${q} » ?`, b, f, c);
  },
  "M-logique-2": (h) => {
    const [A, B, nA, nB, vraie, ex] = h.c([
      ["$n$ est un multiple de 6", "$n$ est un multiple de 3", "$n$ n'est pas un multiple de 6", "$n$ n'est pas un multiple de 3", false, "9 est un multiple de 3, mais pas de 6"],
      ["$x = 5$", "$x^2 = 25$", r`$x \neq 5$`, r`$x^2 \neq 25$`, false, "$(-5)^2 = 25$, et pourtant $-5 \\neq 5$"],
      ["ABCD est un carré", "ABCD a quatre angles droits", "ABCD n'est pas un carré", "ABCD n'a pas quatre angles droits", false, "un rectangle a quatre angles droits sans être forcément un carré"],
      ["$n$ est pair", "$n^2$ est pair", "$n$ est impair", "$n^2$ est impair", true, ""],
      ["$x > 3$", "$x > 1$", r`$x \leqslant 3$`, r`$x \leqslant 1$`, false, "2 est plus grand que 1, mais pas que 3"]]), t = h.e(0, 2), i = `« Si ${A}, alors ${B} »`;
    if (t === 2) return ouiNon(`La phrase ${i} est vraie.\n\nSa **réciproque** est-elle vraie ?`, vraie, `Réciproque : « si ${B}, alors ${A} ».\n\n${vraie ? "Elle est vraie aussi : si $n$ était impair, $n^2$ serait impair." : `Elle est fausse. Contre-exemple : ${ex}.`}`);
    return choix(`On donne la phrase ${i}.\n\nQuelle est sa **${t ? "contraposée" : "réciproque"}** ?`, t ? `Si ${nB}, alors ${nA}` : `Si ${B}, alors ${A}`, [`Si ${B}, alors ${A}`, `Si ${nB}, alors ${nA}`, `Si ${nA}, alors ${nB}`], t ? "Contraposée de « si A, alors B » : « si **non B**, alors **non A** ». Elle a toujours la même valeur que la phrase de départ." : "Réciproque de « si A, alors B » : « si **B**, alors **A** ». Elle peut être fausse même si la phrase de départ est vraie.");
  },
  "M-logique-3": (h) => {
    const N = h.c([20, 24, 30]), [a, b] = h.c([[2, 3], [2, 5], [3, 5], [3, 4], [4, 5]]), et = h.c([true, false]), L = Array.from({ length: N }, (_, i) => i + 1).filter((i) => (et ? i % a === 0 && i % b === 0 : i % a === 0 || i % b === 0));
    return nombre(`Parmi les entiers de 1 à ${N}, combien sont multiples de ${a} **${et ? "et" : "ou"}** multiples de ${b} ?`, L.length, `${et ? "Il faut les **deux** conditions à la fois." : "Il suffit d'**une** des deux conditions. Ceux qui vérifient les deux comptent une seule fois."}\n\n${L.join(", ")} : il y en a ${L.length}.`);
  },
  "M-logique-4": (h) => {
    const [q, b, f, c] = h.c([
      ["Pour tout réel $x$, $x^2 \\geqslant x$", "$x = 0,5$", ["$x = 2$", "$x = -3$", "$x = 0$"], "$0,5^2 = 0,25$, et $0,25 < 0,5$."],
      ["Tout nombre impair est premier", "9", ["7", "4", "11"], "9 est impair, et $9 = 3 \\times 3$ n'est pas premier. 4 n'est pas impair : il ne dit rien sur la phrase."],
      ["Tout nombre premier est impair", "2", ["9", "3", "4"], "2 est premier et pair."],
      ["Pour tous réels $a$ et $b$, $(a + b)^2 = a^2 + b^2$", "$a = 1$ et $b = 1$", ["$a = 0$ et $b = 3$", "$a = 5$ et $b = 0$"], "$(1 + 1)^2 = 4$, alors que $1^2 + 1^2 = 2$."],
      ["Si $x^2 > 4$, alors $x > 2$", "$x = -3$", ["$x = 3$", "$x = 1$", "$x = -1$"], "$(-3)^2 = 9 > 4$, mais $-3$ n'est pas plus grand que 2."],
      ["Un multiple de 2 et de 4 est toujours un multiple de 8", "12", ["16", "8", "10"], "12 est multiple de 2 et de 4, mais pas de 8. 10 n'est pas multiple de 4 : il ne compte pas."]]);
    return choix(`« ${q} » : cette phrase est fausse.\n\nQuel est un **contre-exemple** ?`, b, f, c);
  },
  "M-python_bases-1": (h) => {
    const a = h.e(2, 9), b = h.e(2, 9), c = h.e(2, 5), v = h.e(0, 1);
    return v ? nombre("Qu'affiche ce programme ?", (a + b) * c, `\`a\` vaut ${a}, puis ${a + b}. Enfin \`b\` reçoit $${a + b} \\times ${c} = ${(a + b) * c}$.`, { code: [`a = ${a}`, `a = a + ${b}`, `b = a * ${c}`, "print(b)"] })
      : nombre("Qu'affiche ce programme ?", a * c, `\`b\` est calculé avec l'**ancienne** valeur de \`a\` : $${a} \\times ${c} = ${a * c}$. Changer \`a\` ensuite ne change pas \`b\`.`, { code: [`a = ${a}`, `b = a * ${c}`, `a = ${b + 10}`, "print(b)"] });
  },
  "M-python_bases-2": (h) => {
    const s0 = h.e(5, 15), x = s0 + h.c([-3, -1, 0, 2, 4]), a = h.e(2, 5), b = h.e(2, 9), ok = x >= s0;
    return nombre("Qu'affiche ce programme ?", ok ? x * a : x + b, `La condition \`${x} >= ${s0}\` est **${ok ? "vraie" : "fausse"}**${x === s0 ? " (\`>=\` accepte l'égalité)" : ""}. On exécute ${ok ? "le bloc du \`if\`" : "le bloc du \`else\`"} : $${ok ? `${x} \\times ${a} = ${x * a}` : `${x} + ${b} = ${x + b}`}$.`, { code: [`x = ${x}`, `if x >= ${s0}:`, `    y = x * ${a}`, "else:", `    y = x + ${b}`, "print(y)"] });
  },
  "M-python_bases-3": (h) => {
    const d = h.e(0, 5), n = h.e(3, 6), k = h.e(2, 6);
    return h.c([
      () => nombre("Qu'affiche ce programme ?", d + n * k, `\`range(${n})\` fait ${n} tours. À chaque tour, on ajoute ${k} : $${d} + ${n} \\times ${k} = ${d + n * k}$.`, { code: [`s = ${d}`, `for i in range(${n}):`, `    s = s + ${k}`, "print(s)"] }),
      () => nombre("Qu'affiche ce programme ?", n * (n - 1) / 2, `\`i\` prend les valeurs ${[...Array(n).keys()].join(", ")}. Leur somme : ${n * (n - 1) / 2}. Attention, \`range(${n})\` s'arrête à ${n - 1}.`, { code: ["s = 0", `for i in range(${n}):`, "    s = s + i", "print(s)"] }),
    ])();
  },
  "M-python_bases-4": (h) => {
    const a = h.e(40, 90), k = h.e(7, 15), S = h.c([10, 20]); let v = a, n = 0; const t = [v]; while (v >= S) { v -= k; n++; t.push(v); }
    return nombre("Qu'affiche ce programme ?", n, `\`a\` prend les valeurs ${t.map((u) => fr(u)).join(", ")}. On s'arrête dès que \`a\` est plus petit que ${S}, après **${n}** tours.`, { code: [`a = ${a}`, "n = 0", `while a >= ${S}:`, `    a = a - ${k}`, "    n = n + 1", "print(n)"] });
  },
  "M-python_bases-5": (h) => {
    const a = h.e(2, 4), b = h.z(-9, 9), x = h.z(-4, 5), y = a * x * x + b;
    return nombre(`Que renvoie \`f(${x})\` ?`, y, `$f(x) = ${lin(a, 0, "x^2")} ${plus(b)}$. Donc $f(${x}) = ${a} \\times ${p(x)}^2 ${plus(b)} = ${a * x * x} ${plus(b)} = ${fr(y)}$.`, { code: ["def f(x):", `    y = ${a} * x ** 2`, `    return y ${b < 0 ? "-" : "+"} ${Math.abs(b)}`] });
  },
  "M-python_algos-1": (h) => {
    const b = h.e(3, 9), q = h.e(4, 12), z = h.e(0, b - 1), a = b * q + z;
    return h.c([
      () => nombre(`Que vaut \`${a} % ${b}\` ?`, z, `\`%\` donne le **reste** de la division : $${a} = ${b} \\times ${q} + ${z}$. Le reste est ${z}${z ? "" : `, donc ${b} divise ${a}`}.`),
      () => choix("Qu'affiche ce programme ?", z ? "False" : "True", ["True", "False"], `$${a} = ${b} \\times ${q}${z ? ` + ${z}` : ""}$ : le reste vaut ${z}. ${z ? "Il n'est pas nul, donc" : "Il est nul, donc"} la réponse est ${z ? "False" : "True"}.`, { code: ["def multiple(a, b):", "    return a % b == 0", "", `print(multiple(${a}, ${b}))`], fixe: ["True", "False"] }),
    ])();
  },
  "M-python_algos-2": (h) => {
    const k = h.c([2, 3, 4]), d = h.e(1, 5), S = h.c([50, 100, 200, 500]); let v = d, n = 0; const t = [v]; while (v <= S) { v *= k; n++; t.push(v); }
    return nombre("Qu'affiche ce programme ?", n, `\`p\` prend les valeurs ${t.map((u) => fr(u)).join(", ")}. Il dépasse ${S} après **${n}** multiplications.`, { code: [`p = ${d}`, "n = 0", `while p <= ${S}:`, `    p = p * ${k}`, "    n = n + 1", "print(n)"] });
  },
  "M-python_algos-3": (h) => {
    const n = h.c([15, 21, 25, 35, 49, 55, 77, 91, 13, 17, 19, 23, 29]); let d = 2; const t = [2]; while (d * d <= n && n % d !== 0) { d++; t.push(d); } const pr = d * d > n;
    return nombre("Ce programme cherche un diviseur de `n`. Qu'affiche-t-il ?", d, `\`d\` prend les valeurs ${t.join(", ")}. ${pr ? `Il s'arrête car $${d}^2 = ${d * d} > ${n}$ : aucun diviseur trouvé, donc ${n} est **premier**.` : `Il s'arrête car ${d} divise ${n} : ${n} n'est pas premier.`}`, { code: [`n = ${n}`, "d = 2", "while d * d <= n and n % d != 0:", "    d = d + 1", "print(d)"] });
  },
  "M-python_algos-4": (h) => {
    const N = h.c([2, 3, 5, 6, 7, 8, 10]); let x = 1; while ((x / 10 + .1) ** 2 <= N || x < 10) { x++; if (x > 60) break; } x = Math.floor(Math.sqrt(N) * 10);
    return choix(`Ce balayage avance de 0,1 tant que $x^2 \\leqslant ${N}$. Quel encadrement de $\\sqrt{${N}}$ donne-t-il ?`, `$${fr(x / 10, 1)} \\leqslant \\sqrt{${N}} < ${fr((x + 1) / 10, 1)}$`, [-1, 1, 2].map((e) => `$${fr((x + e) / 10, 1)} \\leqslant \\sqrt{${N}} < ${fr((x + 1 + e) / 10, 1)}$`), `$${fr(x / 10, 1)}^2 = ${fr(x * x / 100)} \\leqslant ${N}$ et $${fr((x + 1) / 10, 1)}^2 = ${fr((x + 1) ** 2 / 100)} > ${N}$. La boucle s'arrête à ${fr((x + 1) / 10, 1)}.`, { code: ["x = 1", `while x ** 2 <= ${N}:`, "    x = x + 0.1", "print(x - 0.1, x)"] });
  },
  "M-probleme-1": (h) => {
    const a = h.e(2, 9), b = h.e(20, 60), k = h.e(2, 4);
    return h.c([
      () => choix(`Léa a ${a} ans de plus que Tom. À eux deux, ils ont ${b} ans. On note $x$ l'âge de Tom.\n\nQuelle équation traduit la situation ?`, `$2x + ${a} = ${b}$`, [`$x + ${a} = ${b}$`, `$2x - ${a} = ${b}$`, `$${a}x + x = ${b}$`], `Tom a $x$ ans, Léa a $x + ${a}$ ans. La somme : $x + x + ${a} = ${b}$, soit $2x + ${a} = ${b}$.`),
      () => choix(`Un rectangle a une longueur égale à ${k} fois sa largeur. Son périmètre vaut ${b} cm. On note $x$ la largeur.\n\nQuelle équation traduit la situation ?`, `$${2 * k + 2}x = ${b}$`, [`$${k + 1}x = ${b}$`, `$${k}x^2 = ${b}$`, `$2x + ${k} = ${b}$`], `Largeur $x$, longueur $${k}x$. Périmètre : $2(x + ${k}x) = 2 \\times ${k + 1}x = ${2 * k + 2}x$.`),
      () => choix(`Un abonnement coûte ${b} €, puis ${a} € par séance. Sans abonnement, une séance coûte ${a + 3} €. On note $x$ le nombre de séances.\n\nQuelle équation dit que les deux prix sont égaux ?`, `$${b} + ${a}x = ${a + 3}x$`, [`$${b}x + ${a} = ${a + 3}x$`, `$${b} + ${a}x = ${a + 3}$`, `$${b} + ${a} = ${a + 3}x$`], `Avec abonnement : $${b} + ${a}x$. Sans : $${a + 3}x$. On écrit que les deux sont égaux.`),
    ])();
  },
  "M-probleme-2": (h) => {
    const x = h.e(6, 25), a = h.e(2, 9), k = h.e(2, 4);
    return h.c([
      () => nombre(`Léa a ${a} ans de plus que Tom. À eux deux, ils ont ${2 * x + a} ans.\n\nQuel âge a Tom ?`, x, `$x + (x + ${a}) = ${2 * x + a}$, donc $2x = ${2 * x}$ et $x = ${x}$.\n\nVérification : $${x} + ${x + a} = ${2 * x + a}$.`, { u: "ans" }),
      () => nombre(`Un rectangle est ${k} fois plus long que large. Son périmètre vaut ${(2 * k + 2) * x} cm.\n\nQuelle est sa largeur ?`, x, `Largeur $x$, longueur $${k}x$. $2(x + ${k}x) = ${(2 * k + 2) * x}$, donc $${2 * k + 2}x = ${(2 * k + 2) * x}$ et $x = ${x}$.`, { u: "cm" }),
      () => nombre(`La somme de trois entiers qui se suivent est ${3 * x + 3}.\n\nQuel est le plus petit ?`, x, `$x + (x + 1) + (x + 2) = ${3 * x + 3}$, donc $3x + 3 = ${3 * x + 3}$, puis $x = ${x}$.\n\nVérification : $${x} + ${x + 1} + ${x + 2} = ${3 * x + 3}$.`),
      () => nombre(`Au cinéma, une place adulte coûte ${a + 4} € et une place enfant ${a} €. Un groupe de ${x + k} personnes, dont ${k} adultes, paie au total combien ?`, k * (a + 4) + x * a, `${k} adultes : $${k} \\times ${a + 4} = ${k * (a + 4)}$ €. ${x} enfants : $${x} \\times ${a} = ${x * a}$ €. Total : ${k * (a + 4) + x * a} €.`, { u: "€" }),
    ])();
  },
  "M-probleme-3": (h) => {
    const x = h.e(4, 15), d = h.e(2, 5), a = h.e(3, 8), F = d * x;
    return h.c([
      () => nombre(`Formule A : ${F} € d'abonnement puis ${a} € la séance. Formule B : ${a + d} € la séance, sans abonnement.\n\nPour combien de séances paie-t-on le même prix ?`, x, `$${F} + ${a}x = ${a + d}x$. On enlève $${a}x$ : $${F} = ${d}x$, donc $x = ${x}$.\n\nVérification : ${F + a * x} € dans les deux cas.`),
      () => nombre(`Un père a ${3 * x + 2 * d} ans, son fils ${x} ans.\n\nDans combien d'années le père aura-t-il exactement le double de l'âge de son fils ?`, x + 2 * d, `Dans $n$ années : $${3 * x + 2 * d} + n = 2(${x} + n)$.\n\n$${3 * x + 2 * d} + n = ${2 * x} + 2n$, donc $n = ${3 * x + 2 * d} - ${2 * x} = ${x + 2 * d}$.\n\nVérification : ${4 * x + 4 * d} ans et ${2 * x + 2 * d} ans.`, { u: "ans" }),
    ])();
  },
  "M-reciproque-1": (h) => {
    const [t, i] = h.c([[25, -20], [-20, 25], [100, -50], [-50, 100], [60, -37.5], [-60, 150], [-75, 300], [300, -75], [-37.5, 60], [150, -60], [-90, 900]]);
    return nombre(`Un prix ${t > 0 ? "augmente" : "baisse"} de ${fr(Math.abs(t))} %.\n\nQuelle évolution, en %, le ramène à sa valeur de départ ? (Mets un signe moins pour une baisse.)`, i, `On a multiplié par $${fr(1 + t / 100, 3)}$. Pour revenir, on multiplie par $\\dfrac{1}{${fr(1 + t / 100, 3)}} = ${fr(1 + i / 100, 3)}$.\n\n$${fr(1 + i / 100, 3)} - 1 = ${fr(i / 100, 3)}$ : une ${i > 0 ? "hausse" : "baisse"} de ${fr(Math.abs(i))} %.`, { u: "%" });
  },
  "M-reciproque-2": (h) => {
    const t = h.c([20, 10, 5, 25, 30, -20, -10, -30, -40, -50]), D = 10 * h.e(3, 20), A = D * (100 + t) / 100;
    return nombre(`Après une ${t > 0 ? "hausse" : "baisse"} de ${Math.abs(t)} %, un article coûte ${fr(A)} €.\n\nQuel était son prix avant ?`, D, `Le prix de départ a été multiplié par $${fr(1 + t / 100)}$. On divise donc : $${fr(A)} \\div ${fr(1 + t / 100)} = ${D}$ €.\n\nOn ne peut pas ${t > 0 ? "enlever" : "ajouter"} ${Math.abs(t)} % au prix final : ce n'est pas ${Math.abs(t)} % du même nombre.`, { u: "€" });
  },

  // ---- Première
  "M-variations-1": (h) => {
    const a = h.z(-3, 3), m = h.z(-5, 5), c = h.e(-9, 9), b = -2 * a * m, v = a * m * m + b * m + c;
    return h.c([
      () => nombre(`$f(x) = ${lin(a, 0, "x^2")} ${b > 0 ? "+" : "-"} ${Math.abs(b)}x${c ? ` ${plus(c)}` : ""}$ sur $\\mathbb{R}$.\n\nEn quelle valeur de $x$ la dérivée s'annule-t-elle ?`, m, `$f'(x) = ${lin(2 * a, b)}$.\n\n$${lin(2 * a, b)} = 0$ donne $x = ${frac(-b, 2 * a)}$.\n\nComme $f'$ change de signe, c'est un ${a > 0 ? "minimum" : "maximum"} : $f(${fr(m)}) = ${fr(v)}$.`),
      () => choix(`$f(x) = ${lin(a, 0, "x^2")} ${b > 0 ? "+" : "-"} ${Math.abs(b)}x${c ? ` ${plus(c)}` : ""}$ sur $\\mathbb{R}$.\n\nQuelles sont ses variations ?`, a > 0 ? `Décroissante puis croissante, minimum en $x = ${fr(m)}$` : `Croissante puis décroissante, maximum en $x = ${fr(m)}$`, [a > 0 ? `Croissante puis décroissante, maximum en $x = ${fr(m)}$` : `Décroissante puis croissante, minimum en $x = ${fr(m)}$`, a > 0 ? `Décroissante puis croissante, minimum en $x = ${fr(-m)}$` : `Croissante puis décroissante, maximum en $x = ${fr(-m)}$`], `$f'(x) = ${lin(2 * a, b)}$ s'annule en $${fr(m)}$.\n\n$f'(x)$ est ${a > 0 ? "négative avant, positive après" : "positive avant, négative après"} : $f$ est ${a > 0 ? "décroissante puis croissante" : "croissante puis décroissante"}.`),
    ])();
  },
  "M-variations-2": (h) => {
    const k = h.e(1, 4), c = h.e(-5, 9), b = 3 * k * k;
    return choix(`$f(x) = x^3 - ${b}x${c ? ` ${plus(c)}` : ""}$ sur $\\mathbb{R}$.\n\nSur quel intervalle $f$ est-elle **décroissante** ?`, `$[-${k}\\ ;\\ ${k}]$`, [`$[${k}\\ ;\\ +\\infty[$`, `$]-\\infty\\ ;\\ -${k}]$`, `$[0\\ ;\\ ${b}]$`], `$f'(x) = 3x^2 - ${b} = 3(x^2 - ${k * k}) = 3(x - ${k})(x + ${k})$.\n\nCe trinôme est négatif **entre** ses racines $-${k}$ et $${k}$ : $f$ est décroissante sur $[-${k}\\ ;\\ ${k}]$.`);
  },
  "M-variations-3": (h) => {
    const c = h.e(3, 12);
    return h.c([
      () => nombre(`Avec ${4 * c} m de clôture, on entoure un champ rectangulaire de largeur $x$.\n\nPour quelle valeur de $x$ l'aire est-elle maximale ?`, c, `Longueur : $${2 * c} - x$. Aire : $A(x) = x(${2 * c} - x) = -x^2 + ${2 * c}x$.\n\n$A'(x) = -2x + ${2 * c}$ s'annule en $x = ${c}$, et passe du positif au négatif : c'est un maximum. Le champ est un carré.`, { u: "m" }),
      () => nombre(`On appuie un enclos rectangulaire contre un mur. Il faut ${4 * c} m de clôture pour les **trois** autres côtés. On note $x$ la longueur des deux côtés perpendiculaires au mur.\n\nPour quelle valeur de $x$ l'aire est-elle maximale ?`, c, `Le côté parallèle au mur mesure $${4 * c} - 2x$. Aire : $A(x) = x(${4 * c} - 2x) = -2x^2 + ${4 * c}x$.\n\n$A'(x) = -4x + ${4 * c}$ s'annule en $x = ${c}$ : maximum.`, { u: "m" }),
      () => nombre(`Le bénéfice d'un artisan qui vend $x$ objets est $B(x) = -x^2 + ${2 * c}x - ${c}$ euros.\n\nCombien d'objets doit-il vendre pour que le bénéfice soit maximal ?`, c, `$B'(x) = -2x + ${2 * c}$ s'annule en $x = ${c}$, positif avant, négatif après : maximum pour ${c} objets.`),
    ])();
  },
  "M-python_listes-1": (h) => {
    const a = h.e(2, 4), b = h.e(0, 5), n = h.e(3, 5), L = (f, l = n) => "`[" + Array.from({ length: l }, (_, i) => f(i)).join(", ") + "]`", e = `${a} * n${b ? ` + ${b}` : ""}`;
    return choix(`Que contient la liste \`[${e} for n in range(${n})]\` ?`, L((i) => a * i + b), [L((i) => a * (i + 1) + b), L((i) => a * i + b, n + 1), L((i) => a + i + b)], `\`range(${n})\` donne ${[...Array(n).keys()].join(", ")}. On calcule \`${e}\` pour chacun. Le premier vaut ${b}, et il y a ${n} nombres.`);
  },
  "M-python_listes-2": (h) => {
    const L = Array.from({ length: 5 }, () => h.e(1, 20)), i = h.e(0, 3), x = h.e(21, 30), code = [`L = [${L.join(", ")}]`];
    return h.c([
      () => nombre("Qu'affiche ce programme ?", L[i], `Les cases sont numérotées à partir de **0**. \`L[${i}]\` est la ${["1re", "2e", "3e", "4e"][i]} valeur : ${L[i]}.`, { code: [...code, `print(L[${i}])`] }),
      () => nombre("Qu'affiche ce programme ?", 6, `La liste a 5 valeurs. \`append\` en ajoute une à la fin : 6.`, { code: [...code, `L.append(${x})`, "print(len(L))"] }),
      () => nombre("Qu'affiche ce programme ?", L[i] + x, `\`L[-1]\` est la **dernière** valeur, celle qu'on vient d'ajouter : ${x}. Et \`L[${i}]\` vaut ${L[i]}. Somme : ${L[i] + x}.`, { code: [...code, `L.append(${x})`, `print(L[${i}] + L[-1])`] }),
    ])();
  },
  "M-python_listes-3": (h) => {
    const u = h.e(1, 5), a = h.c([2, 3]), b = h.e(1, 6), S = h.c([50, 100, 200]); let v = u, n = 0; const t = [v]; while (v < S) { v = a * v + b; n++; t.push(v); }
    return nombre(`La suite $(u_n)$ est définie par $u_0 = ${u}$ et $u_{n+1} = ${a}u_n + ${b}$. Qu'affiche ce programme ?`, n, `Les valeurs de \`u\` : ${t.map((x) => fr(x)).join(", ")}. La première qui atteint ${S} est $u_{${n}}$ : le programme affiche ${n}.`, { code: [`u = ${u}`, "n = 0", `while u < ${S}:`, `    u = ${a} * u + ${b}`, "    n = n + 1", "print(n)"] });
  },

  // ---- Terminale
  "M-recurrence-1": (h) => {
    const a = h.e(3, 6), [P, b, f] = h.c([
      [`${a}^n \\geqslant 1 + ${a - 1}n`, `${a}^{n+1} \\geqslant 1 + ${a - 1}(n + 1)`, [`${a}^{n+1} \\geqslant 1 + ${a - 1}n + 1`, `${a}^n + 1 \\geqslant 1 + ${a - 1}(n + 1)`]],
      [`u_n = ${a}n + 1`, `u_{n+1} = ${a}(n + 1) + 1`, [`u_{n+1} = ${a}n + 2`, `u_n + 1 = ${a}(n + 1) + 1`]],
      [`0 \\leqslant u_n \\leqslant ${a}`, `0 \\leqslant u_{n+1} \\leqslant ${a}`, [`0 \\leqslant u_{n+1} \\leqslant ${a + 1}`, `0 \\leqslant u_n + 1 \\leqslant ${a}`]],
      ["1 + 2 + \\dots + n = \\dfrac{n(n+1)}{2}", "1 + 2 + \\dots + (n + 1) = \\dfrac{(n+1)(n+2)}{2}", ["1 + 2 + \\dots + n = \\dfrac{(n+1)(n+2)}{2}", "1 + 2 + \\dots + (n + 1) = \\dfrac{n(n+1)}{2} + 1"]]]);
    return choix(`On note $P(n)$ la propriété : $${P}$.\n\nQuelle est la propriété $P(n + 1)$ ?`, `$${b}$`, f.map((x) => `$${x}$`), `On remplace **chaque** $n$ par $(n + 1)$, avec des parenthèses : $${b}$.`);
  },
  "M-recurrence-2": (h) => {
    const a = h.c([.5, .2, .25]), M = h.c([4, 8, 12, 20]), b = h.e(1, 6), v = a * M + b;
    return nombre(`Pour tout $n$, $u_{n+1} = ${fr(a)}u_n + ${b}$. On suppose que $u_n \\leqslant ${M}$ pour un certain entier $n$.\n\nPar combien ce calcul permet-il de majorer $u_{n+1}$ ?`, v, `On part de l'hypothèse $u_n \\leqslant ${M}$.\n\nOn multiplie par ${fr(a)}, positif : $${fr(a)}u_n \\leqslant ${fr(a * M)}$.\n\nOn ajoute ${b} : $u_{n+1} \\leqslant ${fr(v)}$.`);
  },
  "M-recurrence-3": (h) => {
    const a = h.c([2, 3]), c = h.e(1, 4), b = c * (a - 1), u = h.e(1, 5), n = h.e(2, 4), F = (k) => (u + c) * a ** k - c;
    return h.c([
      () => nombre(`$u_0 = ${u}$ et $u_{n+1} = ${a}u_n + ${b}$. On veut prouver que $u_n = ${u + c} \\times ${a}^n - ${c}$.\n\nPour l'initialisation, combien vaut $${u + c} \\times ${a}^0 - ${c}$ ?`, u, `$${a}^0 = 1$, donc $${u + c} \\times 1 - ${c} = ${u}$. C'est bien $u_0$ : la propriété est vraie au rang 0.`),
      () => nombre(`$u_0 = ${u}$ et $u_{n+1} = ${a}u_n + ${b}$. On admet que $u_n = ${u + c} \\times ${a}^n - ${c}$ pour tout $n$.\n\nCombien vaut $u_${n}$ ?`, F(n), `$u_${n} = ${u + c} \\times ${a}^${n} - ${c} = ${u + c} \\times ${a ** n} - ${c} = ${fr(F(n))}$.`),
    ])();
  },
  "M-recurrence-4": (h) => h.c([
    () => choix("Dans une récurrence, que suppose-t-on au début de l'hérédité ?", "$P(n)$ est vraie pour **un** certain entier $n$", ["$P(n)$ est vraie pour **tous** les entiers $n$", "$P(n + 1)$ est vraie", "$P(0)$ est fausse"], "On suppose $P(n)$ vraie pour un entier $n$ fixé, et on prouve $P(n + 1)$. Supposer pour tous les $n$, ce serait supposer ce qu'on veut prouver."),
    () => choix("On a prouvé l'hérédité, mais $P(0)$ est fausse. Que peut-on conclure ?", "Rien : il manque le départ", ["$P(n)$ est vraie pour tout $n$", "$P(n)$ est fausse pour tout $n$"], "Sans premier domino qui tombe, rien ne se déclenche. Par exemple « $n = n + 1$ » est héréditaire, et pourtant toujours fausse."),
    () => choix("$P(3)$ est vraie, et $P(n)$ entraîne $P(n + 1)$ pour tout $n \\geqslant 3$. Que peut-on conclure ?", "$P(n)$ est vraie pour tout $n \\geqslant 3$", ["$P(n)$ est vraie pour tout entier $n$", "$P(n)$ est vraie seulement pour $n = 3$"], "La chaîne démarre au rang 3. Avant, on ne sait rien."),
    () => choix("On veut prouver que $2^n > n$ pour tout entier naturel $n$. Que faut-il vérifier en premier ?", "$2^0 > 0$", ["$2^1 > 1$", "$2^{n+1} > n + 1$"], "L'initialisation se fait au premier rang, ici $n = 0$ : $2^0 = 1 > 0$."),
  ])(),
  "M-fonctions_trigo-1": (h) => {
    const a = h.e(2, 6), b = h.z(-5, 5);
    return h.c([
      () => choix(`Quelle est la dérivée de $f(x) = ${a}\\sin(x) ${plus(b)}x$ ?`, `$${a}\\cos(x) ${plus(b)}$`, [`$-${a}\\cos(x) ${plus(b)}$`, `$${a}\\cos(x)$`, `$-${a}\\sin(x) ${plus(b)}$`], `La dérivée de $\\sin$ est $\\cos$, celle de $${b}x$ est $${b}$.`.replace("$-1x$", "$-x$").replace("$1x$", "$x$")),
      () => choix(`Quelle est la dérivée de $f(x) = ${a}\\cos(x)$ ?`, `$-${a}\\sin(x)$`, [`$${a}\\sin(x)$`, `$-${a}\\cos(x)$`, `$${a}\\cos(x)$`], "La dérivée de $\\cos$ est $-\\sin$ : attention au signe."),
      () => choix(`Quelle est la dérivée de $f(x) = \\sin(${a}x ${plus(b)})$ ?`, `$${a}\\cos(${a}x ${plus(b)})$`, [`$\\cos(${a}x ${plus(b)})$`, `$-${a}\\cos(${a}x ${plus(b)})$`, `$${a}\\cos(x)$`], `C'est une fonction composée : on multiplie par la dérivée de l'intérieur, ${a}.`),
      () => choix(`Quelle est la dérivée de $f(x) = \\cos(${a}x)$ ?`, `$-${a}\\sin(${a}x)$`, [`$-\\sin(${a}x)$`, `$${a}\\sin(${a}x)$`, `$-${a}\\sin(x)$`], `$\\cos$ devient $-\\sin$, et on multiplie par la dérivée de l'intérieur, ${a}.`),
    ])();
  },
  "M-fonctions_trigo-2": (h) => {
    const [e, b, f, c] = h.c([
      ["\\cos(-x)", "$\\cos(x)$", ["$-\\cos(x)$", "$\\sin(x)$"], "Le cosinus est **pair**."],
      ["\\sin(-x)", "$-\\sin(x)$", ["$\\sin(x)$", "$\\cos(x)$"], "Le sinus est **impair**."],
      ["\\sin(x + 2\\pi)", "$\\sin(x)$", ["$-\\sin(x)$", "$\\sin(x) + 2\\pi$"], "Un tour complet de $2\\pi$ ramène au même point : le sinus est $2\\pi$-périodique."],
      ["\\cos(x + 2\\pi)", "$\\cos(x)$", ["$-\\cos(x)$", "$\\cos(x) + 1$"], "Un tour complet ramène au même point."],
      ["\\cos(x + \\pi)", "$-\\cos(x)$", ["$\\cos(x)$", "$\\sin(x)$"], "Un demi-tour donne le point opposé : les deux coordonnées changent de signe."],
      ["\\sin(x + \\pi)", "$-\\sin(x)$", ["$\\sin(x)$", "$\\cos(x)$"], "Un demi-tour donne le point opposé."],
      ["\\sin(\\pi - x)", "$\\sin(x)$", ["$-\\sin(x)$", "$\\cos(x)$"], "Les deux points sont symétriques par rapport à l'axe vertical : même hauteur, donc même sinus."]]);
    return choix(`À quoi est égal $${e}$ ?`, b, f, c);
  },
  "M-fonctions_trigo-3": (h) => {
    const [q, b, f, c] = h.c([
      ["\\cos(x) = \\dfrac{1}{2}", "\\dfrac{\\pi}{3} \\text{ et } \\dfrac{5\\pi}{3}", ["\\dfrac{\\pi}{3} \\text{ et } \\dfrac{2\\pi}{3}", "\\dfrac{\\pi}{6} \\text{ et } \\dfrac{11\\pi}{6}"], "Même cosinus : même abscisse, donc un point au-dessus et un en dessous. $\\dfrac{\\pi}{3}$ et $2\\pi - \\dfrac{\\pi}{3} = \\dfrac{5\\pi}{3}$."],
      ["\\sin(x) = \\dfrac{1}{2}", "\\dfrac{\\pi}{6} \\text{ et } \\dfrac{5\\pi}{6}", ["\\dfrac{\\pi}{6} \\text{ et } \\dfrac{11\\pi}{6}", "\\dfrac{\\pi}{3} \\text{ et } \\dfrac{2\\pi}{3}"], "Même sinus : même hauteur. $\\dfrac{\\pi}{6}$ et $\\pi - \\dfrac{\\pi}{6} = \\dfrac{5\\pi}{6}$."],
      ["\\sin(x) = \\dfrac{\\sqrt{2}}{2}", "\\dfrac{\\pi}{4} \\text{ et } \\dfrac{3\\pi}{4}", ["\\dfrac{\\pi}{4} \\text{ et } \\dfrac{7\\pi}{4}", "\\dfrac{\\pi}{4} \\text{ et } \\dfrac{5\\pi}{4}"], "$\\dfrac{\\pi}{4}$ et $\\pi - \\dfrac{\\pi}{4} = \\dfrac{3\\pi}{4}$."],
      ["\\cos(x) = -\\dfrac{1}{2}", "\\dfrac{2\\pi}{3} \\text{ et } \\dfrac{4\\pi}{3}", ["\\dfrac{\\pi}{3} \\text{ et } \\dfrac{5\\pi}{3}", "\\dfrac{5\\pi}{6} \\text{ et } \\dfrac{7\\pi}{6}"], "Le cosinus est négatif : les points sont à gauche. $\\dfrac{2\\pi}{3}$ et $2\\pi - \\dfrac{2\\pi}{3} = \\dfrac{4\\pi}{3}$."],
      ["\\cos(x) = 0", "\\dfrac{\\pi}{2} \\text{ et } \\dfrac{3\\pi}{2}", ["0 \\text{ et } \\pi", "\\dfrac{\\pi}{4} \\text{ et } \\dfrac{3\\pi}{4}"], "L'abscisse est nulle tout en haut et tout en bas du cercle."],
      ["\\sin(x) = -\\dfrac{\\sqrt{3}}{2}", "\\dfrac{4\\pi}{3} \\text{ et } \\dfrac{5\\pi}{3}", ["\\dfrac{\\pi}{3} \\text{ et } \\dfrac{2\\pi}{3}", "\\dfrac{7\\pi}{6} \\text{ et } \\dfrac{11\\pi}{6}"], "Le sinus est négatif : les points sont en bas. $\\pi + \\dfrac{\\pi}{3}$ et $2\\pi - \\dfrac{\\pi}{3}$."]]);
    return choix(`Résous dans $[0\\ ;\\ 2\\pi[$ : $${q}$.`, `$${b}$`, f.map((x) => `$${x}$`), c);
  },
  "M-fonctions_trigo-4": (h) => {
    const [q, b, f, c] = h.c([
      ["\\sin(x) \\geqslant \\dfrac{1}{2}", "\\left[\\dfrac{\\pi}{6}\\ ;\\ \\dfrac{5\\pi}{6}\\right]", ["\\left[0\\ ;\\ \\dfrac{\\pi}{6}\\right]", "\\left[\\dfrac{\\pi}{3}\\ ;\\ \\dfrac{2\\pi}{3}\\right]"], "On cherche les points **au-dessus** de la hauteur $\\dfrac{1}{2}$ : l'arc de $\\dfrac{\\pi}{6}$ à $\\dfrac{5\\pi}{6}$."],
      ["\\sin(x) \\leqslant 0", "\\left[\\pi\\ ;\\ 2\\pi\\right[ \\text{ et } x = 0", ["\\left[0\\ ;\\ \\pi\\right]", "\\left[\\dfrac{\\pi}{2}\\ ;\\ \\dfrac{3\\pi}{2}\\right]"], "Le sinus est la hauteur : il est négatif ou nul sur la moitié **basse** du cercle, et nul aussi en 0."],
      ["\\cos(x) \\leqslant 0", "\\left[\\dfrac{\\pi}{2}\\ ;\\ \\dfrac{3\\pi}{2}\\right]", ["\\left[\\pi\\ ;\\ 2\\pi\\right[", "\\left[0\\ ;\\ \\dfrac{\\pi}{2}\\right]"], "Le cosinus est l'abscisse : il est négatif sur la moitié **gauche** du cercle."],
      ["\\cos(x) \\leqslant -\\dfrac{1}{2}", "\\left[\\dfrac{2\\pi}{3}\\ ;\\ \\dfrac{4\\pi}{3}\\right]", ["\\left[\\dfrac{\\pi}{3}\\ ;\\ \\dfrac{5\\pi}{3}\\right]", "\\left[\\dfrac{5\\pi}{6}\\ ;\\ \\dfrac{7\\pi}{6}\\right]"], "Les points à **gauche** de l'abscisse $-\\dfrac{1}{2}$ : l'arc de $\\dfrac{2\\pi}{3}$ à $\\dfrac{4\\pi}{3}$."],
      ["\\sin(x) \\geqslant \\dfrac{\\sqrt{2}}{2}", "\\left[\\dfrac{\\pi}{4}\\ ;\\ \\dfrac{3\\pi}{4}\\right]", ["\\left[0\\ ;\\ \\dfrac{\\pi}{4}\\right]", "\\left[\\dfrac{\\pi}{4}\\ ;\\ \\dfrac{5\\pi}{4}\\right]"], "L'arc au-dessus de la hauteur $\\dfrac{\\sqrt{2}}{2}$, de $\\dfrac{\\pi}{4}$ à $\\dfrac{3\\pi}{4}$."]]);
    return choix(`Résous dans $[0\\ ;\\ 2\\pi[$ : $${q}$.`, `$${b}$`, f.map((x) => `$${x}$`), c);
  },
  "M-sommes_aleatoires-1": (h) => {
    const a = h.c([-4, -3, -2, 2, 3, 4, 5]), b = h.z(-9, 9), E = h.e(1, 9), V = h.e(1, 6), v = h.e(0, 1);
    return v ? nombre(`$E(X) = ${E}$. Combien vaut $E(${lin(a, b, "X")})$ ?`, a * E + b, `$E(aX + b) = aE(X) + b$ : $${fr(a)} \\times ${E} ${plus(b)} = ${fr(a * E + b)}$.`)
      : nombre(`$V(X) = ${V}$. Combien vaut $V(${lin(a, b, "X")})$ ?`, a * a * V, `$V(aX + b) = a^2V(X)$ : ajouter ${fr(b)} décale tout sans changer la dispersion. $${p(a)}^2 \\times ${V} = ${a * a * V}$.`);
  },
  "M-sommes_aleatoires-2": (h) => {
    const n = h.c([10, 20, 25, 50, 100]), E = h.e(2, 9), V = h.e(1, 9), t = h.e(0, 3), d = `$X_1, X_2, \\dots, X_{${n}}$ sont indépendantes, de même loi, d'espérance ${E} et de variance ${V}.`;
    return [() => nombre(`${d} On note $S$ leur **somme**.\n\nCombien vaut $E(S)$ ?`, n * E, `L'espérance d'une somme est la somme des espérances : $${n} \\times ${E} = ${fr(n * E)}$.`),
      () => nombre(`${d} On note $S$ leur **somme**.\n\nCombien vaut $V(S)$ ?`, n * V, `Les variables sont indépendantes : les variances s'ajoutent. $${n} \\times ${V} = ${fr(n * V)}$.`),
      () => nombre(`${d} On note $M$ leur **moyenne**.\n\nCombien vaut $E(M)$ ?`, E, `$M = \\dfrac{S}{${n}}$, donc $E(M) = \\dfrac{${n} \\times ${E}}{${n}} = ${E}$.`),
      () => nombre(`${d} On note $M$ leur **moyenne**.\n\nCombien vaut $V(M)$ ? (en écriture décimale)`, V / n, `$V(M) = \\dfrac{V(S)}{${n}^2} = \\dfrac{${n} \\times ${V}}{${n}^2} = \\dfrac{${V}}{${n}} = ${fr(V / n, 3)}$. Plus $n$ est grand, moins la moyenne bouge.`)][t]();
  },
  "M-algorithmes-1": (h) => {
    const u = h.e(1, 9), a = h.c([2, 3]), b = h.e(1, 5), S = h.c([100, 500, 1000]); let v = u, n = 0; const t = [v]; while (v < S) { v = a * v + b; n++; t.push(v); }
    return nombre("Que renvoie `seuil()` ?", n, `Valeurs de \`u\` : ${t.map((x) => fr(x)).join(", ")}. Il faut ${n} étapes pour atteindre ${fr(S)}.`, { code: ["def seuil():", `    u = ${u}`, "    n = 0", `    while u < ${S}:`, `        u = ${a} * u + ${b}`, "        n = n + 1", "    return n"] });
  },
  "M-algorithmes-2": (h) => {
    const k = h.e(3, 7), L = h.c([1, 2, 4, 8]), a = h.e(0, 3), E = L / 2 ** k; let w = L; const t = [w]; while (w > E) { w /= 2; t.push(w); }
    return nombre(`Une dichotomie part de $[${a}\\ ;\\ ${a + L}]$ et s'arrête dès que la largeur de l'intervalle est inférieure ou égale à ${fr(E, 7)}.\n\nCombien fait-elle de tours ?`, k, `La largeur est divisée par 2 à chaque tour : ${t.map((x) => fr(x, 7)).join(" ; ")}. Il y a ${k} divisions.`);
  },
  "M-algorithmes-3": (h) => {
    const n = h.e(3, 5), t = h.e(0, 2), K = Array.from({ length: n }, (_, i) => i + 1), [c, d, rep, tx] = [["    s = s + k ** 2", "    s = 0", K.reduce((a, k) => a + k * k, 0), K.map((k) => `${k}^2`).join(" + ")], ["    s = s * k", "    s = 1", K.reduce((a, k) => a * k, 1), K.join(" \\times ")], ["    s = s + 2 * k", "    s = 0", n * (n + 1), K.map((k) => 2 * k).join(" + ")]][t];
    return nombre(`Que renvoie \`f(${n})\` ?`, rep, `\`range(1, n + 1)\` donne ${K.join(", ")}.\n\n$${tx} = ${fr(rep)}$${t === 1 ? `, c'est $${n}!$` : ""}.`, { code: ["def f(n):", d, "    for k in range(1, n + 1):", "    " + c, "    return s"] });
  },
  "M-algorithmes-4": (h) => {
    const y = h.e(1, 4) * 10, k = h.c([.1, .5, .2, -.1, -.5]), a = y * (1 + k), b = Math.round(a * (1 + k) * 1000) / 1000;
    return nombre("Ce programme applique la méthode d'Euler. Quelle est la **dernière** valeur de la liste `L` ?", b, `À chaque tour, on ${k > 0 ? "ajoute" : "enlève"} ${fr(Math.abs(k))} fois la dernière valeur : on la multiplie par $${fr(1 + k)}$.\n\n$${y} \\to ${fr(a)} \\to ${fr(b, 3)}$`, { code: [`L = [${y}]`, "for i in range(2):", `    L.append(L[-1] ${k < 0 ? "-" : "+"} ${Math.abs(k)} * L[-1])`, "print(L)"] });
  },
};
