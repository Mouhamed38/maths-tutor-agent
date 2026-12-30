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
