// Scène en trois dimensions partagée par les leçons de géométrie dans l'espace (Terminale).
import { fr } from "../base.js";
import { DOUX, TRAIT, B, G, O } from "./outils.js";
export const co = (p) => `(${p.map((v) => fr(v)).join("\\,;")})`;
/** Repère de l'espace que l'on fait tourner. p.dessine(e, s, x), avec e.seg, e.pt, e.vec, e.poly, e.txt en coordonnées [x, y, z] */
export const espace = ({ taille = 5, axes = true, h = 290, centre = [2, 2, 1.8], ech = 34, init = {}, curseurs = {}, dessine, ...p }) => ["libre", {
  w: 350, h, init: { rot: 25, ...init }, curseurs: { ...curseurs, rot: { nom: "Tourner la figure", min: -60, max: 120, pas: 5, fmt: () => "" } }, ...p,
  dessine: (sc, s, x) => {
    const a = s.rot * Math.PI / 180, c = Math.cos(a), d = Math.sin(a), inc = .42;
    const P = ([u, v, w]) => { const [X, Y, Z] = [u - centre[0], v - centre[1], w - centre[2]], g = X * -d + Y * c, f = X * c + Y * d; return [175 + ech * g, h / 2 + ech * (f * Math.sin(inc) - Z * Math.cos(inc))]; };
    const e = { P, sc,
      seg: (A, C, col = DOUX, plus) => sc.seg(...P(A), ...P(C), col, plus),
      poly: (l, col, plus) => sc.poly(l.map(P), col, plus),
      txt: (A, t, col, [dx, dy] = [9, -8]) => { const [u, v] = P(A); sc.txt(u + dx, v + dy, t, col, { "font-weight": 700 }); },
      pt: (A, nom, col = O) => { sc.rond(...P(A), 5, col); if (nom) e.txt(A, nom, col); },
      vec: (A, u, col = O, nom) => {
        const F = A.map((v, i) => v + u[i]), [x1, y1] = P(A), [x2, y2] = P(F), t = Math.atan2(y2 - y1, x2 - x1); sc.seg(x1, y1, x2, y2, col, { "stroke-width": 3 });
        if (Math.hypot(x2 - x1, y2 - y1) > 8) sc.poly([[x2, y2], [x2 - 11 * Math.cos(t - .4), y2 - 11 * Math.sin(t - .4)], [x2 - 11 * Math.cos(t + .4), y2 - 11 * Math.sin(t + .4)]], col);
        if (nom) sc.txt((x1 + x2) / 2 + 11, (y1 + y2) / 2 - 8, nom, col, { "font-weight": 700 });
      } };
    if (axes) [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((u, i) => {
      e.seg([0, 0, 0], u.map((v) => v * (taille + .4)), TRAIT, { "stroke-width": 1.5 }); e.txt(u.map((v) => v * (taille + .7)), "xyz"[i], DOUX, [0, 4]);
      for (let k = 1; k <= taille; k++) { const [q, z] = P(u.map((v) => v * k)); sc.rond(q, z, 2, DOUX); sc.txt(q + (i === 2 ? -10 : 0), z + (i === 2 ? 4 : 13), k, DOUX, { "font-size": 9 }); }
    });
    dessine(e, s, x);
  },
}];
const S = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1] };
/** Cube ABCDEFGH ; droites = [["AB", couleur], …] en surbrillance (choisies par s.k si p.choix est donné) */
export const cube = (droites, p = {}) => espace({ axes: false, centre: [.5, .5, .5], ech: 135, h: 285, ...p, dessine: (e, s, x) => {
  for (const a of ["AB", "BC", "CD", "DA", "EF", "FG", "GH", "HE", "AE", "BF", "CG", "DH"]) e.seg(S[a[0]], S[a[1]], TRAIT);
  for (const [d, col] of typeof droites === "function" ? droites(s) : droites) e.seg(S[d[0]], S[d[1]], col, { "stroke-width": 4 });
  for (const n in S) { e.sc.rond(...e.P(S[n]), 3, DOUX); e.txt(S[n], n, DOUX, [S[n][2] ? 0 : 6, S[n][2] ? -8 : 17]); }
  p.plus?.(e, s, x);
} });
export const BLEU = B, VERT = G, ORANGE = O;
