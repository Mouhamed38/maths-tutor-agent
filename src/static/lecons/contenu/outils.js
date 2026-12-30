// Figures partagées par les leçons du programme de Première.
import { fr } from "../base.js";
export const V = "#9a8fff", B = "#4ea1ff", G = "#35d399", O = "#ffb648", R = "#ff6b70", DOUX = "#9195b0", TRAIT = "#3a3f5c", ENCRE = "#eef0fa", FOND = "#171a2a", NOIR = "#0b0d17";
export const r = String.raw;
/** a x + b écrit proprement en LaTeX */
export const lin = (a, b, x = "x") => a === 0 ? fr(b) : `${a === 1 ? "" : a === -1 ? "-" : fr(a)}${x}${b ? (b > 0 ? "+" : "-") + fr(Math.abs(b)) : ""}`;
/** Terme signé, pour enchaîner : « + 3 », « - 2 » */
export const plus = (v, suite = "") => v === 0 ? "" : `${v > 0 ? "+" : "-"} ${Math.abs(v) === 1 && suite ? "" : fr(Math.abs(v))}${suite}`;
/** Nuage des termes u(n, s) pour n de n0 à N, avec les curseurs donnés */
export const nuage = (u, { x = [-0.5, 8.5], y, N = 8, n0 = 0, relie = false, ...p }) => ["repere", { x, y, h: 270, ...p, plus: (d, s) => {
  for (let n = n0; n <= N; n++) { const v = u(n, s); if (v < y[0] || v > y[1]) continue; d.seg(n, 0, n, v, TRAIT, { "stroke-dasharray": "3 4" }); if (relie && n > n0) d.seg(n - 1, u(n - 1, s), n, v, V, { opacity: .4 }); d.pt(n, v, "", V); }
  p.plus?.(d, s);
} }];
/** Droite passant par (a, fa) de pente m */
export const tangente = (d, a, fa, m, c = O) => d.courbe((x) => fa + m * (x - a), c, undefined, 2);
/** Flèche de (a, b) à (c, e) dans un repère */
export const fleche = (d, a, b, c, e, col, nom) => {
  d.seg(a, b, c, e, col, { "stroke-width": 3 });
  const x1 = d.X(a), y1 = d.Y(b), x2 = d.X(c), y2 = d.Y(e), t = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1);
  if (L > 8) d.sc.poly([[x2, y2], [x2 - 12 * Math.cos(t - .4), y2 - 12 * Math.sin(t - .4)], [x2 - 12 * Math.cos(t + .4), y2 - 12 * Math.sin(t + .4)]], col);
  if (nom) d.sc.txt((x1 + x2) / 2 + 12 * Math.sin(t), (y1 + y2) / 2 - 12 * Math.cos(t), nom, col, { "font-weight": 700 });
};
/** Les 16 angles remarquables de [0 ; 2π[, puis 2π */
const ANG = [["0", 0], ["π/6", 30], ["π/4", 45], ["π/3", 60], ["π/2", 90], ["2π/3", 120], ["3π/4", 135], ["5π/6", 150], ["π", 180], ["7π/6", 210], ["5π/4", 225], ["4π/3", 240], ["3π/2", 270], ["5π/3", 300], ["7π/4", 315], ["11π/6", 330], ["2π", 360]];
export const angleTex = (k) => ANG[k][0].replace(/π/g, "\\pi").replace(/^(.*)\/(.*)$/, "\\dfrac{$1}{$2}");
const val = (v) => { const a = Math.round(Math.abs(v) * 1000), s = v < 0 ? "-" : ""; return a === 0 ? "0" : a === 1000 ? s + "1" : a === 500 ? s + "\\dfrac{1}{2}" : a === 707 ? s + "\\dfrac{\\sqrt{2}}{2}" : s + "\\dfrac{\\sqrt{3}}{2}"; };
export const rad = (k) => ANG[k][1] * Math.PI / 180;
/** Cercle trigonométrique : le point s'accroche aux angles remarquables. s.k = indice de l'angle. p.montre : "cos", "sin", "deg", "sym" */
export const cercleTrigo = ({ montre = "cos sin", k = 1, muet = false, lecture } = {}) => ["libre", { w: 340, h: 300, init: { k }, curseurs: { k: { nom: "Tourner", max: 16, fmt: () => "" } }, dessine: (sc, s, x) => {
  const R = 108, cx = 170, cy = 150, P = (j, l = R) => [cx + l * Math.cos(rad(j)), cy - l * Math.sin(rad(j))], [px, py] = P(s.k);
  sc.seg(18, cy, 322, cy, DOUX, { "stroke-width": 1.5 }); sc.seg(cx, 10, cx, 290, DOUX, { "stroke-width": 1.5 }); sc.rond(cx, cy, R, "none", { stroke: V, "stroke-width": 2 });
  for (let j = 0; j < 16; j++) { const [u, v] = P(j), [a, b] = P(j, R + 21); sc.rond(u, v, 2.5, DOUX); if (!muet || j % 4 === 0) sc.txt(a, b + 4, ANG[j][0], j === s.k % 16 ? O : DOUX, { "font-size": 11 }); }
  if (s.k) sc.chemin(`M${cx + R} ${cy}A${R} ${R} 0 ${s.k > 8 ? 1 : 0} 0 ${s.k === 16 ? cx + R - .01 : px} ${s.k === 16 ? cy + .5 : py}`, O, { "stroke-width": 4 });
  sc.seg(cx, cy, px, py, TRAIT);
  if (/cos/.test(montre)) { sc.seg(px, py, px, cy, B, { "stroke-dasharray": "3 4" }); sc.seg(cx, cy, px, cy, B, { "stroke-width": 5 }); }
  if (/sin/.test(montre)) { sc.seg(px, py, cx, py, G, { "stroke-dasharray": "3 4" }); sc.seg(cx, cy, cx, py, G, { "stroke-width": 5 }); }
  sc.poignee("M", px, py, (u, v) => {
    let t = Math.atan2(cy - v, u - cx) * 180 / Math.PI; if (t < 0) t += 360;
    x.s.k = ANG.reduce((m, a, j) => { const e = Math.abs(a[1] - t); return e < m[1] ? [j, e] : m; }, [0, 999])[0]; x.touche();
  }, { pas: 34, nom: "Point du cercle" });
  const t = `$x = ${angleTex(s.k)}$`, l = [/deg/.test(montre) ? `soit $${ANG[s.k][1]}°$` : "", /cos/.test(montre) ? `$\\cos x = ${val(Math.cos(rad(s.k)))}$` : "", /sin/.test(montre) ? `$\\sin x = ${val(Math.sin(rad(s.k)))}$` : ""].filter(Boolean).join(", ");
  x.lire(lecture ? lecture(s) : `${t}, ${l}`);
} }];
const IND = "₀₁₂₃₄₅₆₇₈₉";
/** Liste de termes rangés dans des cases numérotées ; on touche une case pour la lire. s.k = rang touché (-1 : aucun), s.vus = nombre de termes visibles */
export const cases = (valeurs, { n0 = 0, u = "u", haut = "numéro", avance, lecture, init = {}, fleche: fl } = {}) => ["libre", { w: 360, h: fl ? 128 : 100, init: { k: -1, vus: avance ? 1 : valeurs.length, ...init },
  boutons: avance && [[avance, (s) => { s.vus = Math.min(valeurs.length, s.vus + 1); s.k = s.vus - 1; }], ["Recommencer", (s) => { s.vus = 1; s.k = 0; }]],
  dessine: (sc, s, x) => {
    const N = valeurs.length, l = Math.min(62, 344 / N), x0 = 180 - l * N / 2, y = fl ? 60 : 32;
    sc.txt(x0, y - (fl ? 46 : 20), haut, DOUX, { "text-anchor": "start", "font-size": 10 });
    for (let i = 0; i < N; i++) {
      const cx = x0 + l * (i + .5), vu = i < s.vus, ici = i === s.k;
      sc.txt(cx, y - 6, fr(i + n0), ici ? O : DOUX, { "font-size": 12, "font-weight": 700 });
      const c = sc.rect(cx - l / 2 + 3, y, l - 6, 40, ici ? V : FOND, { rx: 8, stroke: ici ? V : TRAIT, "stroke-dasharray": vu ? null : "4 4" });
      if (vu) { sc.clic(c, "c" + i, () => { x.s.k = i; x.touche(); }, `Case ${i + n0}`); sc.txt(cx, y + 26, fr(valeurs[i], 3), ici ? NOIR : ENCRE, { "font-weight": 700, "font-size": l < 48 ? 12 : 15, "pointer-events": "none" }); }
      sc.txt(cx, y + 57, u + String(i + n0).split("").map((d) => IND[d]).join(""), ici ? O : DOUX, { "font-size": 13 });
      if (fl && i && vu) { sc.chemin(`M${cx - l + 6} ${y - 20}Q${cx - l / 2} ${y - 36} ${cx - 6} ${y - 20}`, G, { "stroke-width": 1.8 }); sc.txt(cx - l / 2, y - 33, fl, G, { "font-size": 11, "font-weight": 700 }); }
    }
    x.lire(s.k < 0 ? "Touche une case." : lecture ? lecture(s.k + n0, valeurs[s.k], s) : `$${u}_{${s.k + n0}} = ${fr(valeurs[s.k], 3)}$ : le nombre de la case numéro ${s.k + n0}`);
  } }];
/** Axe gradué dans une figure « libre » ; renvoie la fonction qui place un nombre. */
export const axe = (sc, min, max, y, grad = 1, etiq = (v) => fr(v)) => {
  const X = (v) => 25 + 310 * (v - min) / (max - min); sc.seg(10, y, 350, y); sc.chemin(`M344 ${y - 5}L351 ${y}L344 ${y + 5}`, TRAIT);
  for (let i = 0; i <= Math.round((max - min) / grad); i++) { const v = min + i * grad; sc.seg(X(v), y - 5, X(v), y + 5, TRAIT); sc.txt(X(v), y + 20, etiq(v), DOUX, { "font-size": 10 }); }
  return X;
};
/** Crochet dessiné en x ; sens 1 : [ , sens -1 : ] */
export const crochet = (sc, x, y, sens, c) => sc.chemin(`M${x + 6 * sens} ${y - 13}L${x} ${y - 13}L${x} ${y + 13}L${x + 6 * sens} ${y + 13}`, c, { "stroke-width": 3 });
/** Position du doigt -> nombre de l'axe, accroché aux graduations */
export const surAxe = (u, min, max, pas = 1) => Math.min(max, Math.max(min, Math.round((min + (u - 25) / 310 * (max - min)) / pas) * pas));
/** Écriture d'un intervalle : g et d disent si la borne est comprise ; ±Infinity acceptés */
export const intTex = (a, b, g, d) => `${g ? "[" : "]"}${a === -Infinity ? "-\\infty" : fr(a)}\\,;${b === Infinity ? "+\\infty" : fr(b)}${d ? "]" : "["}`;
/** Tableau de signes à remplir : on touche une case pour changer son signe. xs = nombres de la première ligne (sans les infinis) ;
    lignes = [{nom, s: signes donnés ou absents, z: indices où ça vaut 0, i: indices interdits}] ; s.c = signes de chaque ligne (0 : à remplir) */
export const tabSignes = (xs, lignes, { lecture, bords = ["−∞", "+∞"] } = {}) => ["libre", { w: 360, h: 34 + 36 * lignes.length, init: { c: lignes.map((l) => l.s || Array(xs.length + 1).fill(0)) }, dessine: (sc, s, x) => {
  const g = 92, l = (356 - g) / (xs.length + 1), X = (i) => g + l * (i + 1);
  sc.rect(2, 2, 356, 30 + 36 * lignes.length, "none", { stroke: TRAIT, rx: 8, "stroke-width": 1.5 }); sc.seg(g, 2, g, 32 + 36 * lignes.length, TRAIT, { "stroke-width": 1.5 });
  sc.txt(g / 2, 22, "x", DOUX, { "font-style": "italic" }); sc.txt(g + 15, 22, bords[0], DOUX, { "font-size": 11 }); sc.txt(343, 22, bords[1], DOUX, { "font-size": 11 }); xs.forEach((v, i) => sc.txt(X(i), 22, typeof v === "number" ? fr(v) : v, O, { "font-weight": 700 }));
  lignes.forEach((li, j) => {
    const y = 32 + 36 * j; sc.seg(2, y, 358, y, TRAIT, { "stroke-width": 1.5 }); sc.txt(g / 2, y + 23, li.nom, ENCRE, { "font-size": li.nom.length > 11 ? 10 : 12, "font-weight": 700 });
    for (let k = 0; k <= xs.length; k++) {
      const v = s.c[j][k];
      if (!li.s) sc.clic(sc.rect(g + l * k + 12, y + 5, l - 24, 26, v ? (v > 0 ? "#173a31" : "#3a1f27") : FOND, { rx: 7, stroke: TRAIT, "stroke-dasharray": v ? null : "4 4" }), `c${j}_${k}`, () => { x.s.c = s.c.map((r0, a) => a === j ? r0.map((w, b) => b === k ? (w > 0 ? -1 : 1) : w) : r0); x.touche(); }, `${li.nom}, case ${k + 1}`);
      sc.txt(g + l * (k + .5), y + 25, v ? (v > 0 ? "+" : "−") : "?", v ? (v > 0 ? G : R) : DOUX, { "font-size": 20, "font-weight": 700, "pointer-events": "none" });
    }
    xs.forEach((_, i) => { if (li.i?.includes(i)) for (const e of [-2, 2]) sc.seg(X(i) + e, y, X(i) + e, y + 36, R, { "stroke-width": 1.5 }); else { sc.seg(X(i), y, X(i), y + 36, TRAIT, { "stroke-width": 1, "stroke-dasharray": "2 4" }); if (li.z?.includes(i)) sc.txt(X(i), y + 24, "0", ENCRE, { "font-weight": 700 }); } });
  });
  x.lire(lecture ? lecture(s) : lignes.some((l) => !l.s) ? "Touche une case pour mettre + ou −." : "");
} }];
/** Tableau de variations. xs, ys = textes (ys[i] = null : valeur interdite) ; fl = sens des flèches ; si fl est absent, l'élève touche les flèches : s.f */
export const tabVar = (xs, ys, fl, { nom = "f", lecture } = {}) => ["libre", { w: 360, h: 122, init: { f: fl || Array(xs.length - 1).fill(0) }, dessine: (sc, s, x) => {
  const X = (i) => 72 + 264 * i / (xs.length - 1), l = 264 / (xs.length - 1);
  sc.rect(2, 2, 356, 118, "none", { stroke: TRAIT, rx: 8, "stroke-width": 1.5 }); sc.seg(48, 2, 48, 120, TRAIT, { "stroke-width": 1.5 }); sc.seg(2, 32, 358, 32, TRAIT, { "stroke-width": 1.5 }); sc.txt(25, 22, "x", DOUX, { "font-style": "italic" }); sc.txt(25, 81, nom, DOUX, { "font-style": "italic" });
  const haut = xs.map((_, i) => { const a = s.f[i - 1], b = s.f[i]; return a ? (a > 0 ? 1 : 0) : b ? (b < 0 ? 1 : 0) : .5; });
  xs.forEach((v, i) => { sc.txt(X(i), 22, typeof v === "number" ? fr(v) : v, O, { "font-weight": 700 }); if (ys[i] === null) for (const e of [-2, 2]) sc.seg(X(i) + e, 32, X(i) + e, 120, R, { "stroke-width": 1.5 }); else sc.txt(X(i), 107 - 56 * haut[i], typeof ys[i] === "number" ? fr(ys[i]) : ys[i], ENCRE, { "font-weight": 700 }); });
  s.f.forEach((f, i) => {
    const a = X(i) + 22, b = X(i + 1) - 22, y1 = f > 0 ? 98 : 54, y2 = f > 0 ? 54 : 98;
    if (f) { sc.seg(a, y1, b, y2, f > 0 ? G : R, { "stroke-width": 3 }); const t = Math.atan2(y2 - y1, b - a); sc.poly([[b, y2], [b - 11 * Math.cos(t - .45), y2 - 11 * Math.sin(t - .45)], [b - 11 * Math.cos(t + .45), y2 - 11 * Math.sin(t + .45)]], f > 0 ? G : R); } else sc.txt((a + b) / 2, 84, "?", DOUX, { "font-size": 20 });
    if (!fl) sc.clic(sc.rect(X(i) + 16, 40, l - 32, 72, "transparent", { rx: 8, stroke: TRAIT, "stroke-dasharray": "4 4" }), "f" + i, () => { x.s.f = s.f.map((v, k) => k === i ? (v > 0 ? -1 : 1) : v); x.touche(); }, `Flèche ${i + 1}`);
  });
  x.lire(lecture ? lecture(s) : fl ? "" : "Touche une case pour mettre ou retourner une flèche.");
} }];
/** Plan quadrillé sans axes. pts = {A: [x, y, couleur]} points à déplacer ; s.A = {x, y} ; dessine(d, s) : d.fl (flèche), d.pt, d.seg, d.poly, d.txt */
export const plan = ({ pts = {}, w = 15, h = 9, avant, apres, lecture, init = {}, ...p }) => ["libre", { w: 360, h: 24 * h, init: { ...Object.fromEntries(Object.entries(pts).map(([n, [x, y]]) => [n, { x, y }])), ...init }, dessine: (sc, s, x) => {
  const X = (v) => 24 * v, Y = (v) => 24 * (h - v);
  for (let i = 0; i <= w; i++) sc.seg(X(i), 0, X(i), 24 * h, "#1f2338", { "stroke-width": 1 }); for (let j = 0; j <= h; j++) sc.seg(0, Y(j), 360, Y(j), "#1f2338", { "stroke-width": 1 });
  const d = { sc, X, Y, seg: (a, b, c = TRAIT, plus = {}) => sc.seg(X(a.x), Y(a.y), X(b.x), Y(b.y), c, plus), poly: (l, c, plus = {}) => sc.poly(l.map((q) => [X(q.x), Y(q.y)]), c, plus),
    pt: (a, nom, c = ENCRE, dx = 0, dy = -11) => { sc.rond(X(a.x), Y(a.y), 4.5, c); if (nom) sc.txt(X(a.x) + dx, Y(a.y) + dy, nom, c, { "font-weight": 700 }); }, txt: (a, t, c = DOUX, plus = {}) => sc.txt(X(a.x), Y(a.y), t, c, plus),
    fl: (a, b, c = V, nom = "", plus = {}) => {
      const x1 = X(a.x), y1 = Y(a.y), x2 = X(b.x), y2 = Y(b.y), L = Math.hypot(x2 - x1, y2 - y1), t = Math.atan2(y2 - y1, x2 - x1); if (L < 2) return;
      sc.seg(x1, y1, x2 - 8 * Math.cos(t), y2 - 8 * Math.sin(t), c, { "stroke-width": 3, ...plus }); sc.poly([[x2, y2], [x2 - 12 * Math.cos(t - .42), y2 - 12 * Math.sin(t - .42)], [x2 - 12 * Math.cos(t + .42), y2 - 12 * Math.sin(t + .42)]], c);
      if (nom) sc.txt((x1 + x2) / 2 + 13 * Math.sin(t), (y1 + y2) / 2 - 13 * Math.cos(t) + 4, nom, c, { "font-weight": 700, "font-size": 15 });
    } };
  avant?.(d, s);
  for (const [n, [, , c = O, nom = n]] of Object.entries(pts)) { sc.poignee(n, X(s[n].x), Y(s[n].y), (u, v) => { x.s[n] = { x: Math.min(w - 1, Math.max(1, Math.round(u / 24))), y: Math.min(h - 1, Math.max(1, Math.round(h - v / 24))) }; x.touche(); }, { c, pas: 24, nom: n }); if (nom) sc.txt(X(s[n].x) + 14, Y(s[n].y) - 13, nom, c, { "font-weight": 700 }); }
  apres?.(d, s); if (lecture) x.lire(lecture(s));
}, ...p }];
/** « 3 vers la droite et 2 vers le haut » */
export const trajet = (x, y) => { const h = x ? `${Math.abs(x)} vers la ${x > 0 ? "droite" : "gauche"}` : "", v = y ? `${Math.abs(y)} vers le ${y > 0 ? "haut" : "bas"}` : ""; return h && v ? `${h} et ${v}` : h || v || "on ne bouge pas"; };
/** Deux ensembles qui se croisent, zones à toucher. s.z = zones allumées parmi "A", "AB", "B", "0" ; el = {zone: texte ou liste de textes} */
export const venn = ({ nA = "A", nB = "B", el = {}, z = [], lecture } = {}) => ["libre", { w: 360, h: 205, init: { z }, dessine: (sc, s, x) => {
  const F = [["0", "M8 8H352V197H8Z"], ["A", "M180 45A75 75 0 1 0 180 165A75 75 0 0 1 180 45Z"], ["AB", "M180 45A75 75 0 0 1 180 165A75 75 0 0 1 180 45Z"], ["B", "M180 45A75 75 0 1 1 180 165A75 75 0 0 0 180 45Z"]], ou = { 0: [[28, 178], [330, 178], [330, 34], [180, 186]], A: [[92, 78], [92, 134], [122, 106], [74, 106]], AB: [[180, 84], [180, 128], [180, 106]], B: [[268, 78], [268, 134], [238, 106], [286, 106]] };
  for (const [k, p] of F) { const on = s.z.includes(k), n = sc.chemin(p, on ? O : TRAIT, { fill: on ? "rgba(255,181,71,.38)" : k === "0" ? "#12152a" : "#1a1e38", "stroke-width": 2 }); sc.clic(n, k, () => { x.s.z = on ? s.z.filter((q) => q !== k) : [...s.z, k]; x.touche(); }, { A: `${nA} seulement`, B: `${nB} seulement`, AB: `${nA} et ${nB}`, 0: "ni l'un ni l'autre" }[k]); }
  sc.txt(86, 28, nA, V, { "font-weight": 700, "font-size": 15 }); sc.txt(274, 28, nB, B, { "font-weight": 700, "font-size": 15 });
  for (const k in el) { const l = [].concat(el[k]); l.forEach((t, i) => { const [u, v] = l.length === 1 && k !== "0" ? [k === "A" ? 92 : k === "B" ? 268 : 180, 106] : ou[k][i]; sc.txt(u, v + 5, String(t), ENCRE, { "font-weight": 700, "font-size": String(t).length > 4 ? 11.5 : 15, "pointer-events": "none" }); }); }
  x.lire(lecture ? lecture(s) : "Touche les zones pour les allumer.");
} }];
/** Suit un petit programme : ligne(numéro, variables, affichage) garde une copie de chaque étape. */
export const suivi = (f) => { const t = []; f((l, v, s) => t.push(s === undefined ? [l, { ...v }] : [l, { ...v }, String(s)])); return t; };
/** Hasard reproductible : même graine, mêmes tirages */
export const hasard = (g) => { let a = (g * 7919 + 12345) % 2147483647; for (let i = 0; i < 5; i++) a = (a * 48271) % 2147483647; return () => (a = (a * 48271) % 2147483647) / 2147483647; };
