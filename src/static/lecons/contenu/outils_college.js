// Figures partagées par les leçons du collège.
import { fr, borne } from "../base.js";
import { V, B, G, O, R, DOUX, TRAIT, ENCRE, NOIR } from "./outils.js";

/** Bandes (ou disques) découpés en parts à colorier. s.n = parts coloriées, s.d = parts par unité (réglable si dmax) */
export const parts = ({ d = 4, n = 0, u = 1, forme = "bande", dmax, dmin = 2, c = V, lecture } = {}) => ["libre", { w: 360, h: forme === "disque" ? 150 : 14 + 52 * u, init: { n, d }, curseurs: dmax ? { d: { nom: "Nombre de parts", min: dmin, max: dmax } } : undefined, dessine: (sc, s, x) => {
  const tot = s.d * u, n = Math.min(s.n, tot), pose = (el, i) => sc.clic(el, `p${i}`, () => { x.s.n = n === i + 1 ? i : i + 1; x.touche(); }, `part ${i + 1}`);
  for (let i = 0; i < tot; i++) {
    const k = Math.floor(i / s.d), j = i % s.d, on = i < n;
    if (forme === "disque") {
      const cx = 180 + (k - (u - 1) / 2) * 116, a = -Math.PI / 2 + 2 * Math.PI * j / s.d, b = a + 2 * Math.PI / s.d, q = (t) => `${(cx + 54 * Math.cos(t)).toFixed(2)} ${(75 + 54 * Math.sin(t)).toFixed(2)}`;
      pose(s.d === 1 ? sc.rond(cx, 75, 54, on ? c : "#1a1e38", { stroke: ENCRE, "stroke-width": 1.5 }) : sc.chemin(`M${cx} 75L${q(a)}A54 54 0 ${s.d === 1 ? 1 : 0} 1 ${q(b)}Z`, ENCRE, { fill: on ? c : "#1a1e38", "stroke-width": 1.5 }), i);
    } else pose(sc.rect(20 + 320 * j / s.d, 10 + 52 * k, 320 / s.d, 42, on ? c : "#1a1e38", { stroke: ENCRE, "stroke-width": 1.5 }), i);
  }
  x.lire(lecture ? lecture({ ...s, n }) : `$\\dfrac{${n}}{${s.d}}$ : ${n} part${n > 1 ? "s" : ""}, chaque unité est coupée en ${s.d}`);
} }];

/** Schéma en barres fixe : lignes = [[[texte, taille, couleur]...], nom à gauche] ; total = texte au-dessus de la première ligne */
export const schema = (lignes, { total, lecture } = {}) => ["libre", { w: 360, h: 46 * lignes.length + (total ? 34 : 8), dessine: (sc, s, x) => {
  const nom = lignes.some((l) => l[1]), g = nom ? 84 : 14, M = Math.max(...lignes.map((l) => l[0].reduce((a, m) => a + m[1], 0))), e = (350 - g) / M; let y = total ? 30 : 4;
  if (total) { const L = lignes[0][0].reduce((a, m) => a + m[1], 0) * e; sc.chemin(`M${g} 26L${g} 20L${g + L} 20L${g + L} 26`, O); sc.txt(g + L / 2, 14, total, O, { "font-weight": 700 }); }
  for (const [m, n] of lignes) { let u = g; if (n) sc.txt(g - 8, y + 25, n, DOUX, { "text-anchor": "end", "font-size": 13 }); for (const [t, k, c = V] of m) { sc.rect(u, y, k * e - 2, 38, c, { rx: 5, opacity: .9 }); sc.txt(u + k * e / 2, y + 24, t, NOIR, { "font-weight": 700, "font-size": 14 }); u += k * e; } y += 46; }
  if (lecture) x.lire(lecture);
} }];

const RANGS = { "-3": "millièmes", "-2": "centièmes", "-1": "dixièmes", 0: "unités", 1: "dizaines", 2: "centaines", 3: "milliers" };
/** Tableau de numération : les chiffres glissent quand on multiplie ou divise par 10. s.d = décalage ; entier = chiffres sans virgule, rang = rang du dernier chiffre */
export const numeration = (chiffres, rang = 0, { max = 3, min = -3, init = 0, lecture } = {}) => ["libre", { w: 360, h: 118, init: { d: init }, boutons: [["÷ 10", (s) => { s.d = Math.max(s.d - 1, min - rang); }], ["× 10", (s) => { s.d = Math.min(s.d + 1, max - rang - chiffres.length + 1); }]], dessine: (sc, s, x) => {
  const N = max - min + 1, l = 348 / N, X = (r) => 6 + l * (max - r), der = rang + s.d, v = +chiffres * 10 ** der, haut = Math.max(0, der + chiffres.length - 1), bas = Math.min(0, der);
  for (let r = max; r >= min; r--) { const i = chiffres.length - 1 - (r - der), c = chiffres[i], zero = c === undefined && r <= haut && r >= bas; sc.rect(X(r), 24, l - 3, 60, r < 0 ? "#15243a" : "#1d1b3a", { rx: 6, stroke: TRAIT }); sc.txt(X(r) + l / 2 - 1, 16, { 3: "milliers", 2: "cent.", 1: "diz.", 0: "unités", "-1": "1/10", "-2": "1/100", "-3": "1/1000" }[r], DOUX, { "font-size": 11 }); if (c !== undefined || zero) sc.txt(X(r) + l / 2 - 1, 64, c ?? "0", zero ? DOUX : ENCRE, { "font-weight": 700, "font-size": 24 }); }
  sc.txt(X(-1) - 2, 74, ",", O, { "font-weight": 700, "font-size": 32, opacity: bas < 0 ? 1 : .25 });
  const t = fr(Math.round(v * 1e6) / 1e6, 6); x.lire(lecture ? lecture(s, t) : `Le nombre est **${t}**`);
} }];
export const nomRang = (r) => RANGS[r];

/** Horloge : s.h et s.m */
export const horloge = ({ h = 8, m = 0, pas = 5, lecture } = {}) => ["libre", { w: 360, h: 190, init: { h, m }, curseurs: { h: { nom: "Heures", min: 0, max: 23 }, m: { nom: "Minutes", min: 0, max: 60 - pas, pas } }, dessine: (sc, s, x) => {
  const at = (r, k) => [180 + r * Math.sin(k * 2 * Math.PI), 95 - r * Math.cos(k * 2 * Math.PI)]; sc.rond(180, 95, 88, "#171a2e", { stroke: V, "stroke-width": 3 });
  for (let i = 0; i < 60; i++) { const a = at(84, i / 60), b = at(i % 5 ? 79 : 74, i / 60); sc.seg(...a, ...b, i % 5 ? TRAIT : ENCRE); } for (let i = 1; i <= 12; i++) { const [u, v] = at(62, i / 12); sc.txt(u, v + 5, i, ENCRE, { "font-size": 14 }); }
  sc.seg(180, 95, ...at(38, (s.h % 12 + s.m / 60) / 12), O, { "stroke-width": 6, "stroke-linecap": "round" }); sc.seg(180, 95, ...at(56, s.m / 60), B, { "stroke-width": 4, "stroke-linecap": "round" }); sc.rond(180, 95, 5, ENCRE);
  x.lire(lecture ? lecture(s) : `**${s.h} h ${String(s.m).padStart(2, "0")}**`);
} }];

/** Un angle à ouvrir, avec son rapporteur. s.a en degrés */
export const angle = ({ a = 40, pas = 5, max = 180, muet = false, bis = false, lecture } = {}) => ["libre", { w: 360, h: 190, init: { a }, dessine: (sc, s, x) => {
  const ox = 180, oy = 165, L = 140, t = s.a * Math.PI / 180, p = (r, k) => [ox + r * Math.cos(k), oy - r * Math.sin(k)];
  if (!muet) { sc.chemin(`M${ox - 118} ${oy}A118 118 0 0 1 ${ox + 118} ${oy}`, TRAIT); for (let i = 0; i <= 180; i += 5) { const k = i * Math.PI / 180; sc.seg(...p(118, k), ...p(i % 10 ? 113 : 108, k), TRAIT); if (i % 30 === 0) { const [u, v] = p(95, k); sc.txt(u, v + 4, i, DOUX, { "font-size": 11 }); } } }
  sc.chemin(`M${ox} ${oy}L${ox + 46} ${oy}A46 46 0 0 0 ${p(46, t).map((q) => q.toFixed(1)).join(" ")}Z`, O, { fill: "rgba(255,181,71,.3)" }); sc.seg(ox, oy, ox + L, oy, V, { "stroke-width": 3 }); sc.seg(ox, oy, ...p(L, t), V, { "stroke-width": 3 }); if (bis) sc.seg(ox, oy, ...p(L - 10, t / 2), G, { "stroke-width": 2.5, "stroke-dasharray": "6 5" });
  sc.rond(ox, oy, 4, ENCRE); sc.poignee("a", ...p(L, t), (u, v) => { let k = Math.atan2(oy - v, u - ox) * 180 / Math.PI; if (k < -90) k = 180; x.s.a = borne(Math.round(k / pas) * pas, 0, max); x.touche(); }, { c: O, pas: 8, nom: "Ouvrir l'angle" });
  const n = s.a === 0 ? "nul" : s.a < 90 ? "aigu" : s.a === 90 ? "droit" : s.a < 180 ? "obtus" : "plat"; x.lire(lecture ? lecture(s, n) : `**${s.a}°** : angle **${n}**`);
} }];

const TEINTE = { avancer: "#4c97ff", tourner: "#4c97ff", gauche: "#4c97ff", repeter: "#ffab19", si: "#ffab19", jusqua: "#ffab19", dire: "#9966ff", mettre: "#ff8c1a", ajouter: "#ff8c1a", demander: "#5cb1d6", stylo: "#0fbd8c" };
const val = (q, v) => (typeof q === "function" ? q(v) : q);
/** Programme par blocs, joué pas à pas. prog(s) = [["avancer", n], ["tourner", degrés], ["repeter", n, [...]], ["si", texte, v => booléen, [...], [...sinon]], ["jusqua", texte, test, [...]], ["mettre", nom, valeur|v=>, texte], ["ajouter", nom, n, texte], ["dire", v=>texte, texte]].
 *  s.i = pas joués. options : curseurs, init, dessin (montre la trace du lutin), ech (pixels par pas), depart [x, y], but [[x, y]...] à atteindre */
export const lutin = (prog, { curseurs, init = {}, dessin = true, ech = 1, depart = [60, 150], cap = 0, cible, lecture, h } = {}) => {
  const lignes = (l, niv = 0, out = []) => { for (const i of l) { const k = i[0]; i.rang = out.length; out.push([k, niv, k === "avancer" ? `avancer de ${i[1]}` : k === "tourner" ? `tourner à droite de ${i[1]}°` : k === "gauche" ? `tourner à gauche de ${i[1]}°` : k === "repeter" ? `répéter ${i[1]} fois` : k === "si" ? `si ${i[1]} alors` : k === "jusqua" ? `répéter jusqu'à ${i[1]}` : k === "mettre" ? `mettre ${i[1]} à ${i[3] ?? i[2]}` : k === "ajouter" ? `ajouter ${i[3] ?? i[2]} à ${i[1]}` : `dire ${i[2] ?? i[1]}`]); if (k === "repeter") lignes(i[2], niv + 1, out); if (k === "jusqua") lignes(i[3], niv + 1, out); if (k === "si") { lignes(i[3], niv + 1, out); if (i[4]) { out.push(["si", niv, "sinon"]); lignes(i[4], niv + 1, out); } } } return out; };
  const joue = (l, e, t, v) => { for (const i of l) { if (t.length > 400) return; const k = i[0], note = (o) => t.push({ rang: i.rang, x: e.x, y: e.y, a: e.a, v: { ...v }, ...o });
    if (k === "avancer") { e.x += ech * i[1] * Math.cos(e.a * Math.PI / 180); e.y -= ech * i[1] * Math.sin(e.a * Math.PI / 180); note(); } else if (k === "tourner" || k === "gauche") { e.a += k === "gauche" ? i[1] : -i[1]; note(); } else if (k === "repeter") for (let n = 0; n < i[1]; n++) joue(i[2], e, t, v); else if (k === "jusqua") { for (let g = 0; g < 60 && !i[2](v); g++) joue(i[3], e, t, v); note(); } else if (k === "si") { note(); joue(i[2](v) ? i[3] : i[4] || [], e, t, v); } else if (k === "mettre") { v[i[1]] = val(i[2], v); note(); } else if (k === "ajouter") { v[i[1]] += val(i[2], v); note(); } else note({ dit: String(val(i[1], v)) }); } };
  const calcule = (s) => { const p = prog(s), L = lignes(p), t = [{ rang: -1, x: depart[0], y: depart[1], a: cap, v: {} }]; joue(p, { x: depart[0], y: depart[1], a: cap }, t, {}); return [L, t]; };
  const N = lignes(prog(Object.fromEntries(Object.entries(curseurs || {}).map(([k, c]) => [k, init[k] ?? c.min])))).length, hb = 27 * N + 34;
  return ["libre", { w: 360, h: h || hb + (dessin ? 180 : 30), init: { i: 0, ...init }, curseurs, boutons: [["▶ Bloc suivant", (s) => { s.i = Math.min(s.i + 1, calcule(s)[1].length - 1); }], ["⏭ Tout jouer", (s) => { s.i = calcule(s)[1].length - 1; }], ["↺ Recommencer", (s) => { s.i = 0; }]], dessine: (sc, s, x) => {
    const [L, t] = calcule(s), i = Math.min(s.i, t.length - 1), q = t[i]; sc.rect(8, 4, 190, 24, "#ffbf00", { rx: 9 }); sc.txt(20, 21, "quand on clique sur ▶", NOIR, { "text-anchor": "start", "font-size": 13, "font-weight": 700 });
    L.forEach(([k, niv, txt], j) => { const y = 31 + 27 * j, on = j === q.rang; sc.rect(8 + 18 * niv, y, Math.min(338 - 18 * niv, 26 + 7.6 * txt.length), 24, TEINTE[k], { rx: 5, opacity: on ? 1 : .55, stroke: on ? ENCRE : "none", "stroke-width": 2.5 }); sc.txt(18 + 18 * niv, y + 17, txt, "#fff", { "text-anchor": "start", "font-size": 13, "font-weight": 600 }); });
    if (dessin) { const o = hb; sc.rect(8, o, 344, 172, "#12152a", { rx: 8, stroke: TRAIT }); if (cible) for (const [u, v] of cible) sc.txt(u, o + v + 7, "★", O, { "font-size": 22 });
      for (let j = 1; j <= i; j++) sc.seg(t[j - 1].x, o + t[j - 1].y, t[j].x, o + t[j].y, G, { "stroke-width": 3, "stroke-linecap": "round" });
      const a = q.a * Math.PI / 180, p = (r, k) => [q.x + r * Math.cos(a + k), o + q.y - r * Math.sin(a + k)]; sc.poly([p(12, 0), p(9, 2.5), p(9, -2.5)], O); }
    const vars = Object.entries(q.v).map(([n, v]) => `${n} = **${fr(v)}**`).join(" · "); x.fin = q; x.lire(lecture ? lecture(s, q, i === t.length - 1) : [vars, q.dit !== undefined ? `Le lutin dit : « **${q.dit}** »` : ""].filter(Boolean).join("<br>") || (i ? `Bloc joué : ${i} sur ${t.length - 1}` : "Appuie sur « Bloc suivant »."));
  } }];
};

/** Tableau de proportionnalité : colonnes [haut, bas] ; les cases à trouver sont des « ? » ; s.k = coefficient proposé */
export const tableau = (noms, cols, { lecture, lien = "" } = {}) => ["libre", { w: 360, h: 104, dessine: (sc, s, x) => {
  const l = 250 / cols.length; noms.forEach((n, i) => { sc.rect(4, 6 + 46 * i, 98, 42, "#1d2036", { rx: 6 }); sc.txt(53, 31 + 46 * i, n, i ? G : B, { "font-size": 13, "font-weight": 700 }); cols.forEach((c, j) => { sc.rect(106 + l * j, 6 + 46 * i, l - 4, 42, "#171a2e", { rx: 6, stroke: c[i] === "?" ? O : TRAIT, "stroke-width": c[i] === "?" ? 2.5 : 1 }); sc.txt(104 + l * (j + .5), 32 + 46 * i, typeof c[i] === "number" ? fr(c[i]) : c[i], c[i] === "?" ? O : ENCRE, { "font-size": 16, "font-weight": 700 }); }); }); if (lien) x.lire(lien);
} }];
