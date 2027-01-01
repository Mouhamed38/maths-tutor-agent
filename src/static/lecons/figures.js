// Les figures à manipuler. Chaque figure reçoit un contexte (état s, scène, curseurs) et définit
// ctx.dessine, rappelée à chaque geste de l'élève. L'état final sert à vérifier les défis.
import { C, Contexte, arrondi, borne, fr, pgcd, signe } from "./base.js";

const F = {};
const COULEURS = [C.violet, C.bleu, C.vert, C.orange, C.rouge, "#e884ff"];

/* ---------- Nombres et proportions ---------- */

/** Quadrillage à colorier : toucher une case remplit jusqu'à elle. s.n */
F.grille = (x, p) => {
  const cols = p.cols || 10, ligs = p.ligs || 10, N = cols * ligs;
  x.defaut({ n: 0 });
  const t = Math.min(32, 320 / cols, 220 / ligs), sc = x.scene(cols * t + 20, ligs * t + 20);
  x.curseur("n", { nom: p.nomN || "Cases colorées", max: N });
  x.dessine = () => {
    for (let i = 0; i < N; i++) {
      const col = p.colonnes ? Math.floor(i / ligs) : i % cols, lig = p.colonnes ? i % ligs : Math.floor(i / cols);
      const r = sc.rect(10 + col * t + 1, 10 + lig * t + 1, t - 2, t - 2, i < x.s.n ? C.violet : C.fond, { rx: 3, stroke: C.trait });
      r.classList.add("clic");
      r.addEventListener("click", () => { x.s.n = x.s.n === i + 1 ? i : i + 1; x.touche(); });
    }
    if (!p.lecture) x.lire(`$\\dfrac{${x.s.n}}{${N}} = ${fr(x.s.n / N, 4)} = ${fr(100 * x.s.n / N, 1)}\\,\\%$`);
  };
};

/** Deux droites graduées liées par un coefficient : y = k x. s.x, s.k
 * Le point ne s'arrête que sur les graduations (p.grad) : la réponse se lit toujours sur un trait. */
F.doubleDroite = (x, p) => {
  x.defaut({ x: p.min || 0, k: p.k || 1 });
  const sc = x.scene(360, 150), M = p.max, X = (v) => 30 + 300 * v / M;
  if (p.kCurseur) x.curseur("k", p.kCurseur);
  x.dessine = () => {
    const { x: v, k } = x.s;
    for (const [y, nom, f, c] of [[45, p.haut, 1, C.bleu], [110, p.bas, k, C.vert]]) {
      sc.seg(20, y, 345, y, c); sc.txt(20, y === 45 ? 16 : 144, nom, c, { "text-anchor": "start" });
      for (let g = 0; g <= M + 1e-9; g += p.grad || 1) {
        sc.seg(X(g), y - 5, X(g), y + 5, c);
        const ici = Math.abs(g - v) < 1e-9;
        if (!ici && M / (p.grad || 1) > 12 && Math.round(g / (p.grad || 1)) % 2) continue;
        sc.txt(X(g), y === 45 ? y - 13 : y + 21, fr(g * f), ici ? c : C.doux, { "font-size": ici ? 13 : 10, "font-weight": ici ? 700 : 400 });
      }
    }
    sc.seg(X(v), 45, X(v), 110, C.orange, { "stroke-dasharray": "4 4" });
    sc.rond(X(v), 110, 6, C.vert);
    sc.poignee("curseur", X(v), 45, (a) => { x.s.x = borne(arrondi((a - 30) / 300 * M, p.grad || 1), 0, M); x.touche(); }, { pas: 300 / M * (p.grad || 1) });
    if (!p.lecture) x.lire(`$${fr(v)}${p.u1 || ""} \\;\\xrightarrow{\\times ${fr(k)}}\\; \\mathbf{${fr(v * k)}}${p.u2 || ""}$`);
  };
};

/** Carré unité : une part de largeur a, puis une part de hauteur b. s.a, s.b (en parts), da, db */
F.carre = (x, p) => {
  x.defaut({ a: 1, b: 1, da: p.da || 10, db: p.db || 10 });
  const sc = x.scene(300, 250), L = 210, ox = 74, oy = 12;
  x.curseur("a", { nom: p.nomA || "Part en largeur", max: p.da || 10, fmt: p.fmtA || ((v) => `$\\frac{${v}}{${x.s.da}}$`) });
  x.curseur("b", { nom: p.nomB || "Part en hauteur", max: p.db || 10, fmt: p.fmtB || ((v) => `$\\frac{${v}}{${x.s.db}}$`) });
  x.dessine = () => {
    const { a, b, da, db } = x.s, w = L * a / da, h = L * b / db;
    sc.rect(ox, oy, L, L, C.fond, { stroke: C.trait });
    sc.rect(ox, oy, w, L, C.bleu, { opacity: .3 });
    sc.rect(ox, oy, w, h, C.violet, { opacity: .85 });
    for (let i = 1; i < da; i++) sc.seg(ox + L * i / da, oy, ox + L * i / da, oy + L, C.trait, { "stroke-width": 1 });
    for (let i = 1; i < db; i++) sc.seg(ox, oy + L * i / db, ox + L, oy + L * i / db, C.trait, { "stroke-width": 1 });
    sc.txt(ox + w / 2, oy + L + 18, p.courtA || "a", C.bleu); sc.txt(ox - 6, oy + h / 2 + 4, p.courtB || "b", C.violet, { "text-anchor": "end", "font-size": 13 });
    if (!p.lecture) x.lire(`$\\dfrac{${b}}{${db}} \\times \\dfrac{${a}}{${da}} = \\dfrac{${a * b}}{${da * db}} = ${fr(100 * a * b / da / db, 1)}\\,\\%$ du carré`);
  };
};

/** Valeur qui subit une ou deux évolutions. s.t1, s.t2 (en %), p.depart, p.deux, p.retour */
F.evolution = (x, p) => {
  x.defaut({ t1: 0, t2: 0 });
  const v0 = p.depart || 100, sc = x.scene(360, 190), max = p.max || v0 * 2, H = (v) => 140 * v / max;
  if (!p.t1Fixe) x.curseur("t1", { nom: p.nom1 || "Évolution", min: -90, max: p.tmax || 100, pas: p.pas || 5, fmt: (v) => `$${signe(v)}\\,\\%$` });
  if (p.deux) x.curseur("t2", { nom: p.nom2 || "2ᵉ évolution", min: -90, max: p.tmax || 100, pas: p.pas2 || p.pas || 5, fmt: (v) => `$${signe(v, 1)}\\,\\%$` });
  x.dessine = () => {
    const v = [v0, v0 * (1 + x.s.t1 / 100)]; if (p.deux) v.push(v[1] * (1 + x.s.t2 / 100));
    const pasX = 360 / v.length;
    sc.seg(15, 165, 345, 165); sc.seg(15, 165 - H(v0), 345, 165 - H(v0), C.doux, { "stroke-dasharray": "3 5", "stroke-width": 1 });
    v.forEach((q, i) => {
      const cx = pasX * (i + .5);
      sc.rect(cx - 28, 165 - H(q), 56, H(q), COULEURS[i], { rx: 5 });
      sc.txt(cx, 158 - H(q), fr(q) + " " + (p.u || "€"), C.encre, { "font-weight": 700 });
      sc.txt(cx, 183, ["départ", p.deux ? "étape 1" : "arrivée", "arrivée"][i], C.doux, { "font-size": 11 });
      if (i) sc.txt(cx - pasX / 2, 20, "× " + fr(v[i] / v[i - 1], 3), C.orange, { "font-weight": 700 });
    });
    const cm = v.at(-1) / v0;
    if (!p.lecture) x.lire(p.deux
      ? `$${fr(1 + x.s.t1 / 100, 3)} \\times ${fr(1 + x.s.t2 / 100, 3)} = ${fr(cm, 4)}$, soit $${signe(100 * cm - 100, 2)}\\,\\%$ au total`
      : `$CM = 1 ${x.s.t1 < 0 ? "-" : "+"} ${fr(Math.abs(x.s.t1) / 100)} = \\mathbf{${fr(cm)}}$`);
  };
};

/** Deux barres de fraction redécoupées en parts communes. s.n = nombre de parts */
F.barresFractions = (x, p) => {
  x.defaut({ n: 1 });
  const sc = x.scene(360, p.somme ? 205 : 140), L = 320;
  x.curseur("n", { nom: "Nombre de parts dans une unité", min: 1, max: p.nmax || 24 });
  x.dessine = () => {
    const n = x.s.n;
    p.fractions.forEach(([a, b], i) => {
      const y = 15 + 62 * i, k = a * n / b, juste = Number.isInteger(k);
      sc.rect(20, y, L, 34, C.fond, { stroke: C.trait, rx: 4 }); sc.rect(20, y, L * a / b, 34, COULEURS[i], { rx: 4, opacity: .85 });
      for (let j = 1; j < n; j++) sc.seg(20 + L * j / n, y, 20 + L * j / n, y + 34, juste ? "#0b0d17" : C.trait, { "stroke-width": 1.5 });
      sc.txt(180, y + 50, `${a}/${b}` + (juste ? ` = ${k}/${n}  ✓` : "  : le découpage ne tombe pas juste"), juste ? C.vert : C.doux);
    });
    if (p.somme) {
      const [[a, b], [c, d]] = p.fractions, tot = a / b + c / d, m = Math.max(1, tot);
      sc.txt(20, 152, "Bout à bout :", C.doux, { "text-anchor": "start" });
      sc.rect(20, 160, L * a / b / m, 26, COULEURS[0]); sc.rect(20 + L * a / b / m, 160, L * c / d / m, 26, COULEURS[1]);
      const ok = [a * n / b, c * n / d].every(Number.isInteger);
      for (let j = 1; j < n * m; j++) sc.seg(20 + L * j / n / m, 160, 20 + L * j / n / m, 186, "#0b0d17", { "stroke-width": 1.5 });
      if (ok) sc.txt(180, 201, `${a * n / b + c * n / d}/${n}`, C.vert, { "font-weight": 700 });
    }
  };
};

/** Combien de fois une part tient dans une longueur. s.k parts posées */
F.combienDedans = (x, p) => {
  x.defaut({ k: 0 });
  const [a, b] = p.tout, [c, d] = p.part, m = Math.max(1, a / b), u = 320 / m, sc = x.scene(360, 120);
  x.curseur("k", { nom: `Parts de $\\frac{${c}}{${d}}$ posées`, max: p.max || 6, pas: p.pas || 1, fmt: (v) => fr(v) });
  x.dessine = () => {
    sc.rect(20, 15, u * a / b, 34, C.bleu, { rx: 4 }); sc.txt(20 + u * a / b / 2, 37, `${a}/${b}`, "#0b0d17", { "font-weight": 700 });
    const w = u * c / d;
    for (let i = 0; i < x.s.k; i++) {
      const l = Math.min(1, x.s.k - i); sc.rect(20 + w * i + 1, 62, w * l - 2, 34, C.orange, { rx: 4, opacity: .9 });
    }
    sc.seg(20 + u * a / b, 8, 20 + u * a / b, 104, C.vert, { "stroke-dasharray": "4 4" });
    const r = x.s.k * c / d - a / b;
    if (!p.lecture) x.lire(Math.abs(r) < 1e-9 ? `Pile : $${fr(x.s.k)} \\times \\frac{${c}}{${d}} = \\frac{${a}}{${b}}$` : r < 0 ? "Il reste de la place." : "Ça dépasse.");
  };
};

/** Blocs de facteurs : n en haut, p en bas (ou à côté). On touche les paires pour simplifier. s.n s.p s.barres */
F.facteurs = (x, p) => {
  x.defaut({ n: 3, p: 2, barres: 0 });
  const sc = x.scene(360, p.quotient ? 130 : 70), a = p.base || "a";
  const change = () => { x.s.barres = Math.min(x.s.barres, x.s.n, x.s.p); };
  if (!p.fixe) { x.curseur("n", { nom: `Exposant ${p.quotient ? "en haut" : "à gauche"}`, max: 8 }); x.curseur("p", { nom: `Exposant ${p.quotient ? "en bas" : "à droite"}`, max: p.quotient ? 8 : 5 }); }
  const bloc = (cx, cy, c, barre) => {
    sc.rect(cx - 12, cy - 13, 24, 26, c, { rx: 5, opacity: barre ? .22 : 1 }); sc.txt(cx, cy + 5, a, "#0b0d17", { "font-weight": 700 });
    if (barre) sc.seg(cx - 11, cy + 11, cx + 11, cy - 11, C.rouge);
  };
  x.dessine = () => {
    change(); const { n, p: q, barres } = x.s;
    if (!p.quotient) {
      const t = n + q, pas = Math.min(28, 340 / Math.max(t, 1)), x0 = 180 - pas * (t - 1) / 2;
      for (let i = 0; i < t; i++) bloc(x0 + pas * i, 35, i < n ? C.violet : C.bleu);
      x.lire(`$${a}^{${n}} \\times ${a}^{${q}} = ${a}^{${t}}$ : on compte ${t} facteurs`); return;
    }
    const pas = 30;
    for (let i = 0; i < n; i++) bloc(60 + pas * i, 35, C.violet, i < barres);
    for (let i = 0; i < q; i++) bloc(60 + pas * i, 95, C.bleu, i < barres);
    sc.seg(35, 65, 325, 65, C.encre);
    const m = Math.min(n, q), z = sc.rect(30, 8, 310, 114, "transparent");
    sc.clic(z, "barrer", () => { x.s.barres = barres < m ? barres + 1 : 0; x.touche(); }, "Simplifier une paire de facteurs");
    x.lire(barres < m ? `Touche la fraction pour barrer une paire $\\frac{${a}}{${a}} = 1$ (${barres} sur ${m})`
      : `$\\dfrac{${a}^{${n}}}{${a}^{${q}}} = ${n >= q ? `${a}^{${n - q}}` : `\\dfrac{1}{${a}^{${q - n}}} = ${a}^{${n - q}}`}$`);
  };
};

/** Échelle des puissances : chaque marche multiplie ou divise par la base. s.n */
F.escalier = (x, p) => {
  x.defaut({ n: 3, base: 2 }); const sc = x.scene(400, 180);
  x.curseur("base", { nom: "Base", min: 2, max: 5 }); x.curseur("n", { nom: "Exposant", min: -4, max: 4 });
  x.dessine = () => {
    const { n, base: b } = x.s;
    for (let e = -4; e <= 4; e++) {
      const cx = 20 + 40 * (e + 4), y = 150 - (e + 4) * 14, val = e >= 0 ? `${b ** e}` : `1/${b ** -e}`;
      const r = sc.rect(cx, y, 38, 170 - y, e === n ? C.violet : C.fond, { stroke: C.trait, rx: 4 });
      sc.clic(r, "m" + e, () => { x.s.n = e; x.touche(); }, `Exposant ${e}`);
      sc.txt(cx + 19, y - 6, val, e === n ? C.orange : C.doux, { "font-size": 11, "font-weight": 700 });
      sc.txt(cx + 19, 164, fr(e), C.encre, { "font-size": 11 });
    }
    x.lire(`$${b}^{${n}} = ${n >= 0 ? b ** n : `\\dfrac{1}{${b}^{${-n}}} = \\dfrac{1}{${b ** -n}}`}$. Une marche à droite : $\\times ${b}$. Une marche à gauche : $\\div ${b}$.`);
  };
};

/** Virgule qui se déplace dans un nombre de valeur fixe : a × 10^n. s.pos = rang de la virgule */
F.virgule = (x, p) => {
  const ch = p.chiffres; x.defaut({ pos: p.pos });
  const sc = x.scene(360, 100), pas = Math.min(38, 330 / ch.length), x0 = 180 - pas * ch.length / 2;
  x.curseur("pos", { nom: "Place de la virgule", min: 1, max: ch.length, fmt: () => "" });
  x.dessine = () => {
    const q = x.s.pos, e = p.pos - q, a = +(ch.slice(0, q) + "." + (ch.slice(q) || "0"));
    [...ch].forEach((c, i) => {
      sc.rect(x0 + pas * i + 2, 22, pas - 4, 44, C.fond, { stroke: C.trait, rx: 6 });
      sc.txt(x0 + pas * (i + .5), 52, c, C.encre, { "font-size": 22, "font-weight": 700 });
    });
    const vx = x0 + pas * q;
    sc.txt(vx, 74, ",", C.orange, { "font-size": 40, "font-weight": 700 });
    sc.poignee("virgule", vx, 84, (u) => { x.s.pos = borne(Math.round((u - x0) / pas), 1, ch.length); x.touche(); }, { pas });
    x.lire(`$${fr(a, 9)} \\times 10^{${e}}$` + (a >= 1 && a < 10 ? "  ✓ un seul chiffre non nul avant la virgule" : ""));
  };
};

/** Tableau d'unités : les chiffres restent, on change d'unité de lecture. s.u */
F.unites = (x, p) => {
  const U = p.unites, k = p.dim || 1, sc = x.scene(360, 120);
  x.defaut({ u: p.depart }); const total = U.length * k, pas = 340 / total;
  // p.valeur est donnée dans l'unité p.depart
  const val = (u) => p.valeur * 10 ** (k * (u - p.depart));
  x.dessine = () => {
    const u = x.s.u, petit = Math.round(val(U.length - 1) * 1e6) / 1e6, s = String(Math.round(petit)).padStart(total, "0").slice(-total);
    U.forEach((nom, i) => {
      const r = sc.rect(10 + pas * k * i, 8, pas * k - 2, 30, i === u ? C.violet : C.fond, { stroke: C.trait, rx: 5 });
      const go = () => { x.s.u = i; x.touche(); };
      sc.clic(r, "u" + i, go, "Lire en " + nom);
      sc.txt(10 + pas * k * (i + .5), 28, nom, i === u ? "#0b0d17" : C.encre, { "font-size": Math.min(13, pas * k / 2.6 + 4), "font-weight": 700, "pointer-events": "none" });
    });
    const prem = s.search(/[1-9]/), fin = total - 1 - [...s].reverse().join("").search(/[1-9]/), un = (u + 1) * k - 1;
    [...s].forEach((c, i) => {
      const utile = (i >= prem && i <= fin) || (i >= Math.min(prem, un) && i <= Math.max(fin, un));
      sc.rect(10 + pas * i, 48, pas - 2, 38, i === un ? "#2a2550" : C.fond, { stroke: C.trait, rx: 4 });
      if (utile) sc.txt(10 + pas * (i + .5) - 1, 73, c, i >= prem && i <= fin ? C.encre : C.doux, { "font-size": Math.min(18, pas + 2), "font-weight": 700 });
    });
    if (un < fin) sc.txt(10 + pas * (un + 1) - 1, 84, ",", C.orange, { "font-size": 30, "font-weight": 700 });
    sc.txt(10 + pas * (un + .5), 106, "▲ unité", C.orange, { "font-size": 10, "text-anchor": un > total - 3 ? "end" : "middle" });
    x.lire(`$${fr(val(u), 9)}$ ${U[u]}`);
  };
};

/** Zoom entre deux nombres ronds pour choisir un ordre de grandeur. s.c = chiffres gardés */
F.arrondir = (x, p) => {
  x.defaut({ c: 3 }); const sc = x.scene(360, 95);
  x.curseur("c", { nom: "Chiffres gardés", min: 1, max: p.max || 4 });
  x.dessine = () => {
    const v = p.valeur, pas = 10 ** (Math.floor(Math.log10(v)) + 1 - x.s.c), a = Math.floor(v / pas + 1e-9) * pas, b = a + pas, r = Math.round(v / pas) * pas;
    const X = (q) => 50 + 260 * (q - a) / pas;
    sc.seg(30, 50, 330, 50);
    for (let i = 0; i <= 10; i++) sc.seg(50 + 26 * i, 46, 50 + 26 * i, 54, C.trait);
    for (const q of [a, b]) { sc.rond(X(q), 50, 7, q === r ? C.vert : C.trait); sc.txt(X(q), 78, fr(q, 6), q === r ? C.vert : C.doux, { "font-weight": 700 }); }
    sc.rond(X(v), 50, 6, C.orange); sc.txt(borne(X(v), 60, 300), 32, fr(v, 6), C.orange);
    x.lire(`$${fr(v, 6)} \\approx \\mathbf{${fr(r, 6)}}$ (écart : ${fr(100 * Math.abs(r - v) / v, 1)} %)`);
  };
};

/** Droite graduée avec points déplaçables ; p.op transforme chaque point sur une 2ᵉ droite. s.<nom> */
F.droite = (x, p) => {
  const pts = p.points; x.defaut(Object.fromEntries(pts.map((q) => [q.nom, q.x])));
  const sc = x.scene(360, p.op ? 170 : 85), { min, max } = p, X = (v) => 25 + 310 * (v - min) / (max - min);
  x.curseurs(p.curseurs);
  const axe = (y) => {
    sc.seg(12, y, 350, y); sc.chemin(`M344 ${y - 5}L351 ${y}L344 ${y + 5}`, C.trait);
    const g = p.grad || 1;
    for (let i = 0; i <= Math.round((max - min) / g); i++) {
      const v = min + i * g, gros = p.etiq ? p.etiq(v) : fr(v);
      sc.seg(X(v), y - 5, X(v), y + 5, C.trait); if (gros !== "") sc.txt(X(v), y + 20, gros, C.doux, { "font-size": 10 });
    }
  };
  x.dessine = () => {
    axe(45);
    if (p.op) axe(130);
    if (p.zone) for (const [a, b] of p.zone(x.s)) sc.rect(X(Math.max(min, a)), 41, X(Math.min(max, b)) - X(Math.max(min, a)), 8, C.vert, { opacity: .7 });
    pts.forEach((q, i) => {
      const v = x.s[q.nom], c = q.c || COULEURS[i + 1];
      if (p.op) {
        const w = p.op(v, x.s);
        if (w >= min && w <= max) { sc.seg(X(v), 45, X(w), 130, c, { opacity: .7 }); sc.rond(X(w), 130, 7, c); sc.txt(X(w), 164, p.nomOp ? p.nomOp(q.nom) : q.nom + "′", c, { "font-weight": 700 }); }
        else sc.txt(X(borne(w, min, max)), 118, w > max ? "→" : "←", c, { "font-size": 18 });
      }
      if (q.fixe) sc.rond(X(v), 45, 7, c);
      else sc.poignee(q.nom, X(v), 45, (u) => { x.s[q.nom] = borne(arrondi(min + (u - 25) / 310 * (max - min), p.pas || 1), min, max); x.touche(); }, { c, pas: 310 * (p.pas || 1) / (max - min) });
      sc.txt(X(v), 22, q.nom, c, { "font-weight": 700 });
    });
  };
};

/* ---------- Calcul littéral et équations ---------- */

/** Rectangle découpé : chaque case est un produit, à toucher pour le découvrir. s.vues = nombre de cases */
F.rectangle = (x, p) => {
  // p.haut / p.gauche : [[texte, taille, valeur?]...] ; p.cases[ligne][colonne] : LaTeX simple à afficher
  x.defaut({ vues: [] }); const L = p.haut.reduce((s, q) => s + q[1], 0), H = p.gauche.reduce((s, q) => s + q[1], 0);
  const e = Math.min(250 / L, 170 / H), sc = x.scene(L * e + 80, H * e + 40);
  x.dessine = () => {
    let y = 30, n = 0;
    p.gauche.forEach(([tg, hg], i) => {
      let u = 60; sc.txt(50, y + hg * e / 2 + 5, tg, C.bleu, { "text-anchor": "end", "font-weight": 700 });
      p.haut.forEach(([th, wh], j) => {
        const id = `${i}${j}`, vue = x.s.vues.includes(id), c = COULEURS[(i * 2 + j) % 4];
        if (!i) sc.txt(u + wh * e / 2, 20, th, C.violet, { "font-weight": 700 });
        const r = sc.rect(u + 1, y + 1, wh * e - 2, hg * e - 2, c, { rx: 5, opacity: vue ? .85 : .2 });
        sc.clic(r, id, () => { x.s.vues = vue ? x.s.vues.filter((q) => q !== id) : [...x.s.vues, id]; x.touche(); }, `Case ${tg} fois ${th}`);
        sc.txt(u + wh * e / 2, y + hg * e / 2 + 5, vue ? p.cases[i][j] : "?", vue ? "#0b0d17" : C.encre, { "font-weight": 700, "pointer-events": "none" });
        u += wh * e; n++;
      });
      y += hg * e;
    });
    const v = p.cases.flat().filter((_, k) => x.s.vues.includes(`${Math.floor(k / p.haut.length)}${k % p.haut.length}`));
    if (!p.lecture) x.lire(v.length < n ? `${v.length} case(s) sur ${n} découverte(s). Touche les cases.` : p.fin || "");
  };
};

/** Carré (a+b)² à découper : a et b réglables. s.a, s.b */
F.identite = (x, p) => {
  x.defaut({ a: 5, b: 2 }); const moins = p.type === "difference";
  x.curseur("a", { nom: "$a$", min: 3, max: 8 }); x.curseur("b", { nom: "$b$", min: 1, max: moins ? 2 : 4 });
  if (moins) { x.defaut({ g: 0 }); x.curseur("g", { nom: "Déplacer le morceau", max: 100, fmt: () => "" }); }
  const sc = x.scene(320, moins ? 230 : 240);
  x.dessine = () => {
    const { a, b } = x.s;
    if (moins) {
      const e = 200 / 10, A = a * e, B = b * e, g = x.s.g / 100;
      sc.rect(20, 15, A, A - B, C.violet, { opacity: .85 }); // bande a × (a−b)
      // la bande du bas (a−b) × b pivote et vient se coller à droite
      const px = 20 + g * A, py = 15 + (A - B) * (1 - g), w = g > .5 ? B : A - B, h = g > .5 ? A - B : B;
      sc.rect(px, g > .5 ? py * (1 - g) + 15 * g : py, w, h, C.bleu, { opacity: .85 });
      if (g < .5) sc.rect(20 + A - B, 15 + A - B, B, B, "none", { stroke: C.rouge, "stroke-dasharray": "4 4" });
      sc.txt(20, 220, g === 1 ? `largeur ${a + b}, hauteur ${a - b}` : `carré de côté ${a}, moins un carré de côté ${b}`, C.doux, { "font-size": 12, "text-anchor": "start" });
      x.lire(`$${a}^2 - ${b}^2 = ${a * a - b * b}$ et $(${a}+${b})(${a}-${b}) = ${a * a - b * b}$`); return;
    }
    const e = 200 / (a + b), A = a * e, B = b * e, ox = 60, oy = 20;
    for (const [u, v, w, h, c, t] of [[0, 0, A, A, C.violet, `a² = ${a * a}`], [A, 0, B, A, C.bleu, `ab = ${a * b}`], [0, A, A, B, C.bleu, `ab = ${a * b}`], [A, A, B, B, C.vert, `b² = ${b * b}`]]) {
      sc.rect(ox + u + 1, oy + v + 1, w - 2, h - 2, c, { rx: 4, opacity: .85 });
      if (w > 34 && h > 14) sc.txt(ox + u + w / 2, oy + v + h / 2 + 4, w > 60 ? t : t.split(" ")[0], "#0b0d17", { "font-size": 12, "font-weight": 700 });
    }
    sc.txt(ox + A / 2, 14, "a", C.encre); sc.txt(ox + A + B / 2, 14, "b", C.encre); sc.txt(48, oy + A / 2, "a", C.encre); sc.txt(48, oy + A + B / 2 + 4, "b", C.encre);
    x.lire(`$(${a}+${b})^2 = ${(a + b) ** 2}$ et $${a}^2 + ${b}^2 = ${a * a + b * b}$. Il manque $${2 * a * b}$ : les **deux** rectangles $ab$.`);
  };
};

/** Balance : a x + b = c x + d, avec des boîtes et des poids. s.{a,b,c,d}, p.x = poids caché */
F.balance = (x, p) => {
  const [a, b, c, d] = p.eq; x.defaut({ a, b, c, d, essai: "" }); const sc = x.scene(360, 165);
  const act = (fn, ok, msg) => (s) => { if (ok(s)) { fn(s); s.essai = ""; } else s.essai = msg; };
  x.boutons([
    ["Enlever 1 de chaque côté", act((s) => { s.b--; s.d--; }, (s) => s.b > 0 && s.d > 0, "Il faut un poids de 1 sur chaque plateau.")],
    [p.boite ? "Enlever une boîte de chaque côté" : "Enlever $x$ de chaque côté", act((s) => { s.a--; s.c--; }, (s) => s.a > 0 && s.c > 0, "Il faut une boîte x sur chaque plateau.")],
    ["Partager en parts égales", act((s) => { const g = s.a || s.c; s.a &&= 1; s.c &&= 1; s.b /= g; s.d /= g; },
      (s) => (s.a > 1 && !s.b && !s.c && s.d % s.a === 0) || (s.c > 1 && !s.d && !s.a && s.b % s.c === 0), "On partage quand il ne reste que des boîtes d'un côté et que des poids de l'autre.")],
    ["Recommencer", (s) => Object.assign(s, { a, b, c, d, essai: "" })]]);
  const plateau = (ox, nx, nu) => {
    sc.seg(ox - 75, 125, ox + 75, 125, C.doux, { "stroke-width": 5 });
    for (let i = 0; i < nx; i++) { const u = ox - 70 + 36 * (i % 4), v = 91 - 36 * Math.floor(i / 4); sc.rect(u, v, 32, 32, C.violet, { rx: 5 }); sc.txt(u + 16, v + 21, p.boite ? "?" : "x", "#0b0d17", { "font-weight": 700, "font-size": 16 }); }
    const base = nx ? 91 - 36 * Math.floor((nx - 1) / 4) - 10 : 113;
    for (let i = 0; i < nu; i++) { sc.rond(ox - 64 + 18 * (i % 8), base - 18 * Math.floor(i / 8), 8, C.orange); }
  };
  x.dessine = () => {
    const s = x.s; plateau(90, s.a, s.b); plateau(270, s.c, s.d);
    sc.seg(90, 128, 270, 128, C.doux, { "stroke-width": 4 }); sc.poly([[180, 128], [163, 158], [197, 158]], C.doux);
    const m = (k, n) => [k && (k === 1 ? "x" : k + "x"), (n || !k) && fr(n)].filter(Boolean).join(" + ");
    const n = (k, v) => [k && `${k} boîte${k > 1 ? "s" : ""}`, (v || !k) && `${fr(v)} ${p.boite}`].filter(Boolean).join(" et ");
    x.lire((p.boite ? `${n(s.a, s.b)} = ${n(s.c, s.d)}` : `$${m(s.a, s.b)} = ${m(s.c, s.d)}$`) + (s.essai ? `<br><em>${s.essai}</em>` : (s.a === 1 && !s.b && !s.c) || (s.c === 1 && !s.d && !s.a) ? "  ✓ la boîte est seule !" : ""));
  };
};

/** Barres d'un problème : longueurs qui dépendent de x, à égaler à un total. s.x */
F.barres = (x, p) => {
  x.defaut({ x: p.min || 0 }); const lignes = p.lignes, sc = x.scene(360, 42 * lignes.length + (p.grad ? 36 : 10));
  x.curseur("x", { nom: p.nomX || "$x$", min: p.min || 0, max: p.max, pas: p.pas || 1, fmt: (v) => fr(v) + (p.u ? " " + p.u : "") });
  x.dessine = () => {
    const tot = lignes.map((l) => l.morceaux.map((m) => ({ nom: m[0], v: typeof m[1] === "function" ? m[1](x.s.x) : m[1] })));
    const ech = 270 / p.echelle, bas = 42 * lignes.length + 14;
    if (p.grad) for (let v = 0; v <= p.echelle; v += p.grad) { sc.seg(75 + v * ech, 6, 75 + v * ech, bas, C.trait, { "stroke-width": 1 }); sc.txt(75 + v * ech, bas + 14, fr(v), C.doux, { "font-size": 9 }); }
    tot.forEach((l, i) => {
      let u = 75; sc.txt(68, 32 + 42 * i, lignes[i].nom, C.doux, { "text-anchor": "end", "font-size": 11 });
      l.forEach((m, j) => { const w = Math.max(0, m.v * ech); sc.rect(u, 12 + 42 * i, w, 30, COULEURS[(i + j) % 5], { rx: 4, opacity: .85 }); if (w > 26) sc.txt(u + w / 2, 32 + 42 * i, w > 64 && m.nom ? `${m.nom} = ${fr(m.v)}` : fr(m.v), "#0b0d17", { "font-size": 11, "font-weight": 700 }); u += w; });
    });
  };
};

/* ---------- Fonctions et repérage ---------- */

/** Repère général. p: x,y [min,max], courbes [{f(x,s),c,dom}], curseurs, points [{nom,c,sur,fixe,axe}], plus(d,s) */
F.repere = (x, p) => {
  const [x0, x1] = p.x, [y0, y1] = p.y, W = 340, H = p.h || Math.round(borne(W * (y1 - y0) / (x1 - x0), 200, 300));
  const sc = x.scene(W, H), X = (v) => W * (v - x0) / (x1 - x0), Y = (v) => H * (y1 - v) / (y1 - y0);
  for (const q of p.points || []) x.defaut({ [q.nom]: { x: q.x ?? 0, y: q.y ?? 0 } });
  x.curseurs(p.curseurs);
  const d = {
    seg: (a, b, c, e, col, plus) => sc.seg(X(a), Y(b), X(c), Y(e), col, plus),
    pt: (a, b, nom, col = C.orange, plein = true) => { sc.rond(X(a), Y(b), 5.5, plein ? col : C.fond, { stroke: col, "stroke-width": 2 }); if (nom) sc.txt(X(a) + 10, Y(b) - 9, nom, col, { "font-weight": 700 }); },
    txt: (a, b, t, col) => sc.txt(X(a), Y(b), t, col),
    courbe: (f, col = C.violet, dom = p.x, w = 2.5) => {
      let s = "", leve = true;
      for (let i = 0; i <= 200; i++) { const u = dom[0] + (dom[1] - dom[0]) * i / 200, v = f(u, x.s); if (!Number.isFinite(v) || v > y1 + 30 || v < y0 - 30) { leve = true; continue; } s += `${leve ? "M" : "L"}${X(u).toFixed(1)} ${Y(v).toFixed(1)}`; leve = false; }
      sc.chemin(s, col, { "stroke-width": w });
    },
    bande: (a, b, col = C.vert) => sc.rect(X(Math.max(a, x0)), Y(0) - 4, X(Math.min(b, x1)) - X(Math.max(a, x0)), 8, col, { opacity: .8, rx: 3 }),
    poly: (pts, col, plus) => sc.poly(pts.map(([a, b]) => [X(a), Y(b)]), col, plus), X, Y, sc,
  };
  // Un trait chiffré par unité dès qu'il y a la place : toute réponse entière se lit sur une graduation
  const serre = (e, long, etendue) => (e === 2 && long / etendue >= 13 ? 1 : e);
  const pas = p.pas || 1, g = serre(p.grad || 1, W / 1.3, x1 - x0), gy = serre(p.gradY || p.grad || 1, H, y1 - y0);
  x.grad = { x: g, y: gy };
  // Point plus fin que le quadrillage : petits traits intermédiaires, pour qu'il tombe toujours sur une graduation
  const mobiles = (p.points || []).filter((q) => !q.fixe), fin = (l, e) => Math.min(e, ...l);
  const px = fin(mobiles.filter((q) => q.axe !== "y").map((q) => q.pas || pas), g), py = fin(mobiles.filter((q) => q.axe !== "x" && !q.sur).map((q) => q.pasY || q.pas || pas), gy);
  x.dessine = () => {
    if (px < g) for (let v = Math.ceil(x0 / px) * px; v <= x1; v += px) sc.seg(X(v), Y(0) - 4, X(v), Y(0) + 4, C.trait, { "stroke-width": 1.2 });
    if (py < gy) for (let v = Math.ceil(y0 / py) * py; v <= y1; v += py) sc.seg(X(0) - 4, Y(v), X(0) + 4, Y(v), C.trait, { "stroke-width": 1.2 });
    for (let v = Math.ceil(x0 / g) * g; v <= x1; v += g) { sc.seg(X(v), 0, X(v), H, v ? "#1f2338" : C.doux, { "stroke-width": v ? 1 : 1.5 }); if (v && v > x0 && v < x1) sc.txt(X(v), borne(Y(0) + 13, 12, H - 3), fr(v), C.doux, { "font-size": 9 }); }
    for (let v = Math.ceil(y0 / gy) * gy; v <= y1; v += gy) { sc.seg(0, Y(v), W, Y(v), v ? "#1f2338" : C.doux, { "stroke-width": v ? 1 : 1.5 }); if (v && v > y0 && v < y1) sc.txt(borne(X(0) - 9, 9, W - 9), Y(v) + 3, fr(v), C.doux, { "font-size": 9 }); }
    p.avant?.(d, x.s);
    for (const q of p.courbes || []) d.courbe(q.f, q.c, q.dom);
    p.plus?.(d, x.s);
    for (const q of p.points || []) {
      const P = x.s[q.nom]; if (q.sur) P.y = q.sur(P.x, x.s);
      if (q.fixe) { d.pt(P.x, P.y, q.nom, q.c); continue; }
      sc.poignee(q.nom, X(P.x), Y(P.y), (u, v) => {
        const nx = arrondi(x0 + u / W * (x1 - x0), q.pas || pas), ny = arrondi(y1 - v / H * (y1 - y0), q.pasY || q.pas || pas), dom = q.dom || p.x;
        x.s[q.nom] = { x: q.axe === "y" ? P.x : borne(nx, dom[0], dom[1]), y: q.axe === "x" ? P.y : borne(ny, y0, y1) }; x.touche();
      }, { c: q.c || C.orange, nom: q.nom, pas: W / (x1 - x0) * (q.pas || pas) });
      sc.txt(borne(X(P.x) + 13, 10, W - 12), borne(Y(P.y) - 12, 12, H), q.etiq ?? q.nom, q.c || C.orange, { "font-weight": 700 });
    }
  };
};

/* ---------- Statistiques et probabilités ---------- */

/** Valeurs à déplacer sur un axe ; affiche les indicateurs demandés. s.v = [..] */
F.points = (x, p) => {
  x.defaut({ v: p.valeurs }); const sc = x.scene(360, 150), { min, max } = p, X = (v) => 20 + 320 * (v - min) / (max - min);
  const montre = p.montre || ["moyenne"];
  x.dessine = () => {
    const v = x.s.v, tri = [...v].sort((a, b) => a - b), I = indicateurs(tri);
    sc.seg(12, 95, 350, 95, C.doux);
    for (let i = min; i <= max; i += p.grad || p.pas || 1) { sc.seg(X(i), 92, X(i), 98, C.doux); sc.txt(X(i), 146, fr(i), C.doux, { "font-size": 9 }); }
    if (montre.includes("ecart")) sc.rect(X(I.moyenne - I.sigma), 20, X(I.moyenne + I.sigma) - X(I.moyenne - I.sigma), 75, C.bleu, { opacity: .15 });
    if (montre.includes("boite")) {
      const y = 12; sc.seg(X(I.min), y, X(I.max), y, C.bleu); sc.rect(X(I.q1), y - 9, X(I.q3) - X(I.q1), 18, C.fond, { stroke: C.bleu, "stroke-width": 2 }); sc.seg(X(I.mediane), y - 9, X(I.mediane), y + 9, C.vert, { "stroke-width": 3 });
    }
    if (montre.includes("mediane")) sc.seg(X(I.mediane), 22, X(I.mediane), 95, C.vert, { "stroke-dasharray": "5 4" });
    if (montre.includes("moyenne")) sc.poly([[X(I.moyenne), 97], [X(I.moyenne) - 11, 118], [X(I.moyenne) + 11, 118]], C.orange);
    const pile = {};
    v.forEach((q, i) => {
      const k = pile[q] = (pile[q] || 0) + 1;
      sc.poignee("v" + i, X(q), 84 - 17 * (k - 1), (u) => { x.s.v = v.map((w, j) => j === i ? borne(arrondi(min + (u - 20) / 320 * (max - min), p.pas || 1), min, max) : w); x.touche(); }, { c: C.violet, pas: 320 * (p.pas || 1) / (max - min), nom: `Valeur ${fr(q)}` });
    });
    const T = { moyenne: `moyenne **${fr(I.moyenne)}**`, mediane: `médiane **${fr(I.mediane)}**`, etendue: `étendue **${fr(I.max - I.min)}**`, ecart: `écart-type **${fr(I.sigma)}**`, boite: `$Q_1$ = **${fr(I.q1)}**, médiane **${fr(I.mediane)}**, $Q_3$ = **${fr(I.q3)}**` };
    if (!p.lecture) x.lire(montre.map((m) => T[m]).join(" · "));
  };
};
export function indicateurs(tri) {
  const n = tri.length, moyenne = tri.reduce((a, b) => a + b, 0) / n;
  return { moyenne, mediane: n % 2 ? tri[(n - 1) / 2] : (tri[n / 2 - 1] + tri[n / 2]) / 2, q1: tri[Math.ceil(n / 4) - 1], q3: tri[Math.ceil(3 * n / 4) - 1],
    min: tri[0], max: tri[n - 1], sigma: Math.sqrt(tri.reduce((a, b) => a + (b - moyenne) ** 2, 0) / n) };
}

/** Diagramme en barres à étirer, relié à un diagramme circulaire. s.e = effectifs */
F.diagrammes = (x, p) => {
  x.defaut({ e: p.effectifs }); const sc = x.scene(360, 190), M = p.max || 12, H = 140, l = 170 / p.noms.length;
  x.dessine = () => {
    const e = x.s.e, tot = e.reduce((a, b) => a + b, 0); let ang = -Math.PI / 2;
    sc.seg(10, 160, 185, 160, C.doux);
    e.forEach((q, i) => {
      const cx = 15 + l * (i + .5), h = H * q / M, c = COULEURS[i];
      sc.rect(cx - l * .35, 160 - h, l * .7, h, c, { rx: 3 }); sc.txt(cx, 178, p.noms[i], C.doux, { "font-size": 10 });
      sc.txt(cx, 155 - h - 12, fr(q), c, { "font-weight": 700, "font-size": 12 });
      sc.poignee("e" + i, cx, 160 - h, (_, v) => { x.s.e = e.map((w, j) => j === i ? borne(Math.round((160 - v) / H * M), 0, M) : w); x.touche(); }, { c, pas: H / M, nom: p.noms[i] });
      if (!tot || !q) return;
      const a2 = ang + 2 * Math.PI * q / tot, R = 72, ox = 275, oy = 88;
      if (q === tot) sc.rond(ox, oy, R, c); else sc.add("path", { d: `M${ox} ${oy}L${ox + R * Math.cos(ang)} ${oy + R * Math.sin(ang)}A${R} ${R} 0 ${a2 - ang > Math.PI ? 1 : 0} 1 ${ox + R * Math.cos(a2)} ${oy + R * Math.sin(a2)}Z`, fill: c, stroke: "#12141f", "stroke-width": 2 });
      const m = (ang + a2) / 2; if (q / tot > .07) sc.txt(ox + R * .62 * Math.cos(m), oy + R * .62 * Math.sin(m) + 4, fr(360 * q / tot, 0) + "°", "#0b0d17", { "font-size": 11, "font-weight": 700 });
      ang = a2;
    });
    if (!p.lecture) x.lire(`Total : **${tot}** ${p.u || "élèves"}`);
  };
};

/** Deux diagrammes en boîte réglables. s.A, s.B = [min,q1,me,q3,max] */
F.boites = (x, p) => {
  x.defaut(p.boites); const noms = Object.keys(p.boites), { min, max } = p, sc = x.scene(360, 60 * noms.length + 35), X = (v) => 35 + 305 * (v - min) / (max - min);
  x.dessine = () => {
    const bas = 60 * noms.length + 10; sc.seg(30, bas, 345, bas, C.doux);
    for (let i = min; i <= max; i += p.grad || 1) { sc.seg(X(i), bas - 3, X(i), bas + 3, C.doux); sc.txt(X(i), bas + 16, fr(i), C.doux, { "font-size": 9 }); }
    noms.forEach((n, i) => {
      const b = x.s[n], y = 35 + 60 * i, c = COULEURS[i];
      sc.txt(14, y + 5, n, c, { "font-weight": 700 }); sc.seg(X(b[0]), y, X(b[1]), y, c); sc.seg(X(b[3]), y, X(b[4]), y, c);
      sc.rect(X(b[1]), y - 14, X(b[3]) - X(b[1]), 28, c, { opacity: .3, stroke: c }); sc.seg(X(b[2]), y - 14, X(b[2]), y + 14, C.encre, { "stroke-width": 3 });
      b.forEach((v, j) => {
        if (p.fixe) { const r = sc.rond(X(v), y, 11, c, { opacity: .5 }); sc.clic(r, n + j, () => { x.s.vu = n + j; x.touche(); }, `${n} : ${["minimum", "Q1", "médiane", "Q3", "maximum"][j]}`); return; }
        sc.poignee(n + j, X(v), y, (u) => { const w = [...b]; w[j] = borne(arrondi(min + (u - 35) / 305 * (max - min), p.pas || 1), j ? b[j - 1] : min, j < 4 ? b[j + 1] : max); x.s[n] = w; x.touche(); }, { c: C.orange, pas: 305 * (p.pas || 1) / (max - min), nom: `${n} ${["minimum", "Q1", "médiane", "Q3", "maximum"][j]}` });
      });
    });
    if (p.lecture) return;
    if (p.fixe) { const q = x.s.vu; x.lire(q ? `Classe ${q[0]} : ${["minimum", "premier quartile $Q_1$", "médiane", "troisième quartile $Q_3$", "maximum"][q[1]]} = **${x.s[q[0]][q[1]]}**` : "Touche les points des boîtes."); }
    else x.lire(noms.map((n) => `${n} : médiane **${fr(x.s[n][2])}**, largeur de la boîte **${fr(x.s[n][3] - x.s[n][1])}**`).join("<br>"));
  };
};

/** Issues à toucher pour construire un événement. s.sel = indices */
F.issues = (x, p) => {
  x.defaut({ sel: [] }); const n = p.issues.length, cols = p.cols || Math.min(n, 6), t = Math.min(52, 340 / cols), ligs = Math.ceil(n / cols), sc = x.scene(cols * t + 20, ligs * t + 12);
  x.dessine = () => {
    p.issues.forEach((q, i) => {
      const [nom, c] = Array.isArray(q) ? q : [q, C.violet], pris = x.s.sel.includes(i), u = 10 + t * (i % cols), v = 6 + t * Math.floor(i / cols);
      const r = sc.rect(u + 2, v + 2, t - 4, t - 4, c, { rx: Array.isArray(q) ? t : 8, opacity: pris ? 1 : .25, stroke: pris ? C.encre : c, "stroke-width": 2 });
      sc.clic(r, "i" + i, () => { x.s.sel = pris ? x.s.sel.filter((j) => j !== i) : [...x.s.sel, i]; x.touche(); }, String(nom) || `issue ${i + 1}`);
      sc.txt(u + t / 2, v + t / 2 + 5, nom, pris ? "#0b0d17" : C.encre, { "font-weight": 700, "pointer-events": "none", "font-size": Math.min(15, t / 3) });
    });
    const k = x.s.sel.length, g = pgcd(k, n) || 1;
    if (!p.lecture) x.lire(`$P(A) = \\dfrac{${k}}{${n}}${g > 1 && k ? ` = \\dfrac{${k / g}}{${n / g}}` : ""}$<br>Contraire : $P(\\bar{A}) = \\dfrac{${n - k}}{${n}}$`);
  };
};

/** Tirages répétés : la fréquence se rapproche de la probabilité. s.n, s.succes */
F.tirages = (x, p) => {
  x.defaut({ n: 0, succes: 0, hist: [] }); const sc = x.scene(360, 160);
  const tire = (k) => (s) => { for (let i = 0; i < k; i++) { s.n++; if (Math.random() < p.p) s.succes++; if (s.n < 50 || s.n % 10 === 0) s.hist.push([s.n, s.succes / s.n]); } };
  x.boutons([["1 tirage", tire(1)], ["10 tirages", tire(10)], ["200 tirages", tire(200)], ["Effacer", (s) => Object.assign(s, { n: 0, succes: 0, hist: [] })]]);
  x.dessine = () => {
    const Y = (v) => 145 - 130 * v, N = Math.max(20, x.s.n);
    sc.seg(30, 145, 350, 145, C.doux); sc.seg(30, 10, 30, 145, C.doux); sc.txt(18, 18, "1", C.doux); sc.txt(18, 148, "0", C.doux);
    sc.seg(30, Y(p.p), 350, Y(p.p), C.vert, { "stroke-dasharray": "5 5" }); sc.txt(330, Y(p.p) - 6, fr(p.p, 2), C.vert, { "font-size": 11 });
    if (x.s.hist.length) sc.chemin(x.s.hist.map(([n, f], i) => `${i ? "L" : "M"}${(30 + 320 * n / N).toFixed(1)} ${Y(f).toFixed(1)}`).join(""), C.orange, { "stroke-width": 2 });
    x.lire(x.s.n ? `${p.nom || "Succès"} : **${x.s.succes}** sur **${x.s.n}** tirages, fréquence **${fr(x.s.succes / x.s.n, 3)}**` : "Lance quelques tirages.");
  };
};

/** Loi de probabilité : des parts qui doivent remplir exactement 1. s.p = [en centièmes] */
F.loi = (x, p) => {
  x.defaut({ q: p.depart }); const sc = x.scene(360, 75);
  p.issues.forEach((nom, i) => { if (p.fixes?.includes(i)) return; x.s["q" + i] = x.s.q[i]; x.curseur("q" + i, { nom: `$P(${nom})$`, max: 100, pas: 5, fmt: (v) => fr(v / 100) }); });
  x.dessine = () => {
    const q = x.s.q.map((v, i) => x.s["q" + i] ?? v); x.s.q = q; let u = 20; const tot = q.reduce((a, b) => a + b, 0), e = 300 / Math.max(100, tot);
    q.forEach((v, i) => { sc.rect(u, 15, v * e, 36, COULEURS[i], { opacity: .85 }); if (v * e > 22) sc.txt(u + v * e / 2, 38, fr(v / 100), "#0b0d17", { "font-size": 11, "font-weight": 700 }); u += v * e; });
    sc.seg(20 + 100 * e, 6, 20 + 100 * e, 60, C.vert, { "stroke-width": 3 }); sc.txt(20 + 100 * e, 72, "1", C.vert);
    x.lire(`Somme : **${fr(tot / 100)}** ${tot === 100 ? "✓ c'est une loi de probabilité" : tot < 100 ? ": il manque " + fr(1 - tot / 100) : ": c'est trop"}`);
  };
};

/** Population de points : on restreint l'univers à A ou à B. s.filtre: tous|A|B */
F.population = (x, p) => {
  x.defaut({ filtre: "tous" }); const { ab, a, b, r, A = "A", B = "B" } = p, sc = x.scene(360, 210), tot = ab + a + b + r;
  x.boutons([["Tout le monde", "tous"], [`Seulement ${p.nomA}`, "A"], [`Seulement ${p.nomB}`, "B"]], "filtre");
  x.dessine = () => {
    const f = x.s.filtre, zones = [[ab, 1, 1, 15, 28], [a, 1, 0, 190, 28], [b, 0, 1, 15, 122], [r, 0, 0, 190, 122]];
    sc.txt(92, 18, p.nomB, C.orange, { "font-weight": 700 }); sc.txt(267, 18, "les autres", C.doux);
    for (const [n, dA, dB, u, v] of zones) {
      const vu = f === "tous" || (f === "A" ? dA : dB);
      sc.rect(u - 5, v - 5, 168, 88, vu ? "#1d2036" : "transparent", { rx: 8, stroke: C.trait });
      const l = n > 50 ? 15 : 10, e = n > 50 ? 10.3 : 15.5;
      for (let i = 0; i < n; i++) sc.rond(u + 6 + e * (i % l), v + 5 + (n > 50 ? 13 : 15) * Math.floor(i / l), n > 50 ? 4 : 5.5, dA ? C.bleu : C.doux, { opacity: vu ? 1 : .1, stroke: dB ? C.orange : "none", "stroke-width": 2.5 });
    }
    const base = f === "A" ? ab + a : f === "B" ? ab + b : tot;
    x.lire((f === "tous" ? `$P(${A} \\cap ${B})$` : f === "A" ? `$P_${A}(${B})$` : `$P_${B}(${A})$`) + ` $= \\dfrac{${ab}}{${base}} = ${fr(ab / base, 3)}$ &nbsp; (points bleus cerclés d'orange, parmi les ${base} points éclairés)<br>${A} : ${p.nomA} (bleu). ${B} : ${p.nomB} (cerclé d'orange).`);
  };
};

/** Arbre pondéré : probabilités réglables, chemins à toucher. s.a s.b s.c (en %), s.ch */
F.arbre = (x, p) => {
  x.defaut({ a: 40, b: 80, c: 30, ch: "" }); const sc = x.scene(360, 220);
  if (!p.fixe) { x.curseur("a", { nom: "$P(A)$", max: 100, pas: 10, fmt: (v) => fr(v / 100) }); x.curseur("b", { nom: "$P_A(B)$", max: 100, pas: 10, fmt: (v) => fr(v / 100) }); x.curseur("c", { nom: "$P_{\\bar A}(B)$", max: 100, pas: 10, fmt: (v) => fr(v / 100) }); }
  x.dessine = () => {
    const { a, b, c, ch } = x.s, N = { A: [130, 60], Ā: [130, 160], AB: [270, 30], "AB̄": [270, 85], "ĀB": [270, 140], "ĀB̄": [270, 195] };
    const br = (de, vers, v, on) => { sc.seg(de[0] + 14, de[1], vers[0] - 16, vers[1], on ? C.orange : C.trait, { "stroke-width": on ? 4 : 2 }); sc.txt((de[0] + vers[0]) / 2, (de[1] + vers[1]) / 2 - 7, fr(v / 100), on ? C.orange : C.doux, { "font-weight": 700, "font-size": 12 }); };
    const O = [20, 110], A = ch.startsWith("A") && ch, nA = ch && !ch.startsWith("A");
    br(O, N.A, a, A); br(O, N["Ā"], 100 - a, nA);
    br(N.A, N.AB, b, ch === "AB"); br(N.A, N["AB̄"], 100 - b, ch === "AB̄"); br(N["Ā"], N["ĀB"], c, ch === "ĀB"); br(N["Ā"], N["ĀB̄"], 100 - c, ch === "ĀB̄");
    sc.txt(130, 65, "A", C.bleu, { "font-weight": 700, "font-size": 16 }); sc.txt(130, 165, "Ā", C.bleu, { "font-weight": 700, "font-size": 16 });
    for (const [id, u] of [["AB", "B"], ["AB̄", "B̄"], ["ĀB", "B"], ["ĀB̄", "B̄"]]) {
      const r = sc.rond(270, N[id][1], 15, ch === id ? C.orange : C.fond, { stroke: C.violet, "stroke-width": 2 });
      sc.clic(r, id, () => { x.s.ch = ch === id ? "" : id; x.touche(); }, "Chemin " + id); sc.txt(270, N[id][1] + 5, u, ch === id ? "#0b0d17" : C.encre, { "font-weight": 700, "pointer-events": "none" });
    }
    const v = { AB: [a, b], "AB̄": [a, 100 - b], "ĀB": [100 - a, c], "ĀB̄": [100 - a, 100 - c] }[ch];
    const l = { AB: "A \\cap B", "AB̄": "A \\cap \\bar B", "ĀB": "\\bar A \\cap B", "ĀB̄": "\\bar A \\cap \\bar B" }[ch];
    x.lire(v ? `$P(${l}) = ${fr(v[0] / 100)} \\times ${fr(v[1] / 100)} = \\mathbf{${fr(v[0] * v[1] / 1e4, 4)}}$` : "Touche le bout d'un chemin.");
  };
};

/* ---------- Géométrie ---------- */

/** Cercle déroulé. s.R, s.d (déroulement en %) */
F.cercle = (x, p) => {
  x.defaut({ R: 3, d: 0 }); const sc = x.scene(360, 175);
  x.curseur("R", { nom: "Rayon $R$", min: 1, max: 5 }); x.curseur("d", { nom: "Dérouler", max: 100, fmt: (v) => v + " %" });
  x.dessine = () => {
    const e = 9.8, r = x.s.R * e, t = x.s.d / 100, cx = 20 + r + t * 2 * Math.PI * r * .0 + t * Math.min(2 * Math.PI * r, 330 - 2 * r), base = 125;
    sc.seg(10, base, 350, base, C.trait, { "stroke-width": 1 });
    const L = 2 * Math.PI * r, k = Math.min(1, 320 / L);
    sc.rond(cx, base - r, r, "rgba(124,111,255,.15)", { stroke: C.violet, "stroke-width": 3 }); sc.seg(cx, base - r, cx + r * Math.sin(-t * 2 * Math.PI), base - r + r * Math.cos(t * 2 * Math.PI), C.orange);
    sc.seg(20, base + 14, 20 + L * k * t, base + 14, C.vert, { "stroke-width": 5 });
    for (let i = 1; i <= 3; i++) sc.seg(20 + 2 * r * k * i, base + 8, 20 + 2 * r * k * i, base + 20, C.doux);
    sc.txt(20, base + 40, "repères : 1, 2 et 3 diamètres", C.doux, { "text-anchor": "start", "font-size": 11 });
    x.lire(`Contour déroulé en entier : $2 \\times \\pi \\times ${x.s.R} = ${2 * x.s.R}\\pi \\approx ${fr(2 * Math.PI * x.s.R)}$`);
  };
};

/** Disque découpé en secteurs, recollés presque en rectangle. s.n secteurs, s.g recollage */
F.disque = (x) => {
  x.defaut({ n: 8, g: 0 }); const sc = x.scene(360, 180), R = 62;
  x.curseur("n", { nom: "Nombre de parts", min: 4, max: 40, pas: 2 }); x.curseur("g", { nom: "Recoller les parts", max: 100, fmt: () => "" });
  x.dessine = () => {
    const { n, g } = x.s, t = g / 100, al = 2 * Math.PI / n, l = 2 * R * Math.sin(al / 2), dl = Math.PI * R / n;
    for (let i = 0; i < n; i++) {
      const haut = i % 2, a0 = i * al, cible = haut ? Math.PI / 2 : -Math.PI / 2; let da = cible - a0; da = Math.atan2(Math.sin(da), Math.cos(da));
      const a = a0 + da * t, bx = 180 - Math.PI * R / 2 + dl * (i + .5), by = haut ? 55 : 55 + R * Math.cos(al / 2);
      const cx = 180 * (1 - t) + bx * t, cy = 88 * (1 - t) + by * t;
      const P = [-al / 2, al / 2].map((u) => [cx + R * Math.cos(a + u), cy + R * Math.sin(a + u)]);
      sc.add("path", { d: `M${cx} ${cy}L${P[0]}A${R} ${R} 0 0 1 ${P[1]}Z`, fill: haut ? C.violet : C.bleu, opacity: .85, stroke: "#12141f", "stroke-width": .7 });
    }
    sc.txt(180, 168, g > 90 ? "longueur ≈ π × R, hauteur ≈ R" : `${n} parts`, C.doux);
    x.lire(g > 90 ? "Presque un rectangle : $\\mathcal{A} = \\pi R \\times R = \\pi R^2$" : "Recolle les parts tête-bêche, puis augmente leur nombre.");
  };
};

/** Triangle dans son rectangle : on glisse le sommet. s.S, s.b, s.h */
F.triangle = (x) => {
  x.defaut({ b: 8, h: 5, px: 3 }); const e = 30, sc = x.scene(340, 230), ox = 40, oy = 200;
  x.curseur("b", { nom: "Base", min: 3, max: 8 });
  x.dessine = () => {
    const { b, h, px } = x.s, S = [ox + px * e, oy - h * e];
    sc.rect(ox, oy - h * e, b * e, h * e, "rgba(78,161,255,.12)", { stroke: C.bleu, "stroke-dasharray": "5 4" });
    sc.poly([[ox, oy], [ox + b * e, oy], S], C.violet, { opacity: .8 }); sc.seg(S[0], S[1], S[0], oy, C.orange, { "stroke-dasharray": "4 4" });
    sc.txt(S[0] + 12, oy - h * e / 2, `h = ${h}`, C.orange, { "text-anchor": "start" }); sc.txt(ox + b * e / 2, oy + 18, `b = ${b}`, C.bleu);
    sc.poignee("sommet", S[0], S[1], (u, v) => { x.s.px = borne(Math.round((u - ox) / e), 0, 9); x.s.h = borne(Math.round((oy - v) / e), 1, 6); x.touche(); }, { pas: e, nom: "Sommet" });
    x.lire(`Rectangle : $${b} \\times ${h} = ${b * h}$. Triangle : $\\dfrac{${b} \\times ${h}}{2} = \\mathbf{${fr(b * h / 2)}}$`);
  };
};

/** Solides : base, hauteur, tranche par tranche. s.t type, s.R s.h (et L,l pour le pavé) */
F.solide = (x, p) => {
  const types = p.types; x.defaut({ t: types[0], R: 2, h: 4, L: 4, l: 3 }); const sc = x.scene(340, 220);
  const noms = { pave: "Pavé", cylindre: "Cylindre", cone: "Cône", boule: "Boule" };
  if (types.length > 1) x.boutons(types.map((t) => [noms[t], t]), "t");
  if (types.includes("pave")) { x.curseur("L", { nom: "Longueur", min: 1, max: 6 }); x.curseur("l", { nom: "Largeur", min: 1, max: 5 }); }
  if (types.some((t) => t !== "pave")) x.curseur("R", { nom: "Rayon $R$", min: 1, max: 4 });
  if (types.some((t) => t !== "boule")) x.curseur("h", { nom: "Hauteur $h$", min: 1, max: 6 });
  const ell = (cx, cy, r, fill, plus) => sc.add("ellipse", { cx, cy, rx: r, ry: r * .28, fill, ...plus });
  x.dessine = () => {
    const { t, R, h, L, l } = x.s, e = 24, cx = 170, bas = 185;
    if (t === "pave") {
      const f = 22, dx = 10, dy = 7, ox = 170 - (L * f + l * dx) / 2;
      for (let k = 0; k < h; k++) for (let j = l - 1; j >= 0; j--) for (let i = 0; i < L; i++) {
        const u = ox + i * f + j * dx, v = bas - (k + 1) * f - j * dy, c = k % 2 ? C.violet : C.bleu;
        if (j === 0) sc.rect(u, v, f, f, c, { stroke: "#12141f" });
        if (k === h - 1) sc.poly([[u, v], [u + f, v], [u + f + dx, v - dy], [u + dx, v - dy]], c, { opacity: .7, stroke: "#12141f" });
        if (i === L - 1) sc.poly([[u + f, v], [u + f + dx, v - dy], [u + f + dx, v - dy + f], [u + f, v + f]], c, { opacity: .5, stroke: "#12141f" });
      }
      x.lire(`Une couche : $${L} \\times ${l} = ${L * l}$ cubes. Avec ${h} couche(s) : $\\mathcal{V} = \\mathbf{${L * l * h}}$`); return;
    }
    const r = R * e;
    if (t === "boule") {
      const q = R * 22; sc.rond(cx, 105, q, C.violet, { opacity: .55 }); ell(cx, 105, q, "none", { stroke: C.encre, "stroke-dasharray": "4 4" }); sc.seg(cx, 105, cx + q, 105, C.orange); sc.txt(cx + q / 2, 100, `R = ${R}`, C.orange);
      x.lire(`$\\mathcal{V} = \\dfrac{4 \\times \\pi \\times ${R}^3}{3} \\approx \\mathbf{${fr(4 * Math.PI * R ** 3 / 3, 1)}}$`); return;
    }
    const H = h * e;
    if (t === "cylindre") {
      ell(cx, bas, r, C.violet, { opacity: .8 }); sc.rect(cx - r, bas - H, 2 * r, H, C.violet, { opacity: .55 });
      for (let k = 1; k < h; k++) ell(cx, bas - k * e, r, "none", { stroke: C.encre, opacity: .4 }); ell(cx, bas - H, r, C.bleu);
      x.lire(`Base $\\pi \\times ${R}^2$, empilée sur ${h} : $\\mathcal{V} = ${R * R * h}\\pi \\approx \\mathbf{${fr(Math.PI * R * R * h, 1)}}$`); return;
    }
    sc.rect(cx - r, bas - H, 2 * r, H, "none", { stroke: C.trait, "stroke-dasharray": "4 4" }); ell(cx, bas, r, C.violet, { opacity: .8 }); sc.poly([[cx - r, bas], [cx + r, bas], [cx, bas - H]], C.violet, { opacity: .55 });
    x.lire(`Trois cônes remplissent le cylindre : $\\mathcal{V} = \\dfrac{\\pi \\times ${R}^2 \\times ${h}}{3} \\approx \\mathbf{${fr(Math.PI * R * R * h / 3, 1)}}$`);
  };
};

/** Thalès : M glisse sur (AB), l'autre point suit en parallèle. s.k = AM/AB (en dixièmes, <0 : papillon) */
F.thales = (x, p) => {
  x.defaut({ k: 5 }); const sc = x.scene(340, p.papillon ? 260 : 210), [AB, AC, BC] = p.cotes || [5, 6, 7];
  x.curseur("k", { nom: "Position de $M$", min: p.papillon ? -8 : 1, max: 10, fmt: (v) => `$\\frac{AM}{AB} = ${fr(Math.abs(v) / 10)}$` });
  const A = p.papillon ? [170, 105] : [170, 18], B = p.papillon ? [70, 235] : [50, 185], D = p.papillon ? [280, 235] : [300, 185];
  x.dessine = () => {
    const k = x.s.k / 10, M = A.map((v, i) => v + k * (B[i] - v)), N = A.map((v, i) => v + k * (D[i] - v));
    sc.poly([A, B, D], "rgba(78,161,255,.14)", { stroke: C.bleu, "stroke-width": 2 }); if (k) sc.poly([A, M, N], C.violet, { opacity: .55 });
    sc.seg(...M, ...N, C.orange, { "stroke-width": 3 });
    for (const [t, P, dx, dy] of [["A", A, 12, -4], ["B", B, -10, 12], ["C", D, 10, 12], ["N", N, 14, 0]]) sc.txt(P[0] + dx, P[1] + dy, t, C.encre, { "font-weight": 700 });
    sc.poignee("M", M[0], M[1], (_, v) => { const q = Math.round(10 * (v - A[1]) / (B[1] - A[1])); x.s.k = borne(q, p.papillon ? -8 : 1, 10) || 1; x.touche(); }, { pas: (B[1] - A[1]) / 10 }); sc.txt(M[0] - 16, M[1], "M", C.orange, { "font-weight": 700 });
    const q = Math.abs(k), r = (n, d, L) => `\\dfrac{${n}}{${d}} = \\dfrac{${fr(q * L)}}{${fr(L)}}`;
    x.lire(`$${r("AM", "AB", AB)}$, $${r("AN", "AC", AC)}$, $${r("MN", "BC", BC)}$ : toujours $\\mathbf{${fr(q)}}$`);
  };
};

/** Pythagore : carrés construits sur les côtés d'un triangle dont on règle les côtés et l'angle. s.b s.c s.an */
F.pythagore = (x, p) => {
  x.defaut({ b: 4, c: 3, an: 90 }); const sc = x.scene(340, 270), e = 17;
  x.curseur("b", { nom: "$AB$", min: 1, max: p.max || 6 }); x.curseur("c", { nom: "$AC$", min: 1, max: p.max || 6 });
  if (p.angle) x.curseur("an", { nom: "Angle en $A$", min: 60, max: 120, pas: 5, fmt: (v) => v + "°" });
  x.dessine = () => {
    const { b, c, an } = x.s, t = an * Math.PI / 180, A = [115, 165], B = [A[0] + b * e, A[1]], D = [A[0] + c * e * Math.cos(t), A[1] - c * e * Math.sin(t)];
    const car = (P, Q, col, nom) => { const d = [Q[0] - P[0], Q[1] - P[1]], n = [d[1], -d[0]]; const pts = [P, Q, [Q[0] + n[0], Q[1] + n[1]], [P[0] + n[0], P[1] + n[1]]]; sc.poly(pts, col, { opacity: .6 }); sc.txt((pts[0][0] + pts[2][0]) / 2, (pts[0][1] + pts[2][1]) / 2 + 5, nom, C.encre, { "font-weight": 700 }); };
    const a2 = b * b + c * c - 2 * b * c * Math.cos(t);
    car(B, A, C.bleu, b * b); car(A, D, C.vert, c * c); car(D, B, C.orange, fr(a2, 1));
    sc.poly([A, B, D], C.encre, { opacity: .9 }); for (const [n, P, u, v] of [["A", A, -8, 14], ["B", B, 10, 14], ["C", D, -6, -6]]) sc.txt(P[0] + u, P[1] + v, n, C.doux, { "font-weight": 700 });
    const s = b * b + c * c;
    x.lire(`$AB^2 + AC^2 = ${b * b} + ${c * c} = ${s}$ et $BC^2 = ${fr(a2, 1)}$ ${Math.abs(s - a2) < 1e-6 ? `✓ égaux : $BC = \\sqrt{${s}} ${Number.isInteger(Math.sqrt(s)) ? "=" : "\\approx"} ${fr(Math.sqrt(s))}$` : "✗ différents : l'angle n'est pas droit"}`);
  };
};

/** Trigonométrie : angle et taille du triangle réglables, les rapports ne dépendent que de l'angle. s.a s.r */
F.trigo = (x) => {
  x.defaut({ a: 30, r: 8 }); const sc = x.scene(340, 225);
  x.curseur("a", { nom: "Angle $\\alpha$", min: 10, max: 80, pas: 5, fmt: (v) => v + "°" }); x.curseur("r", { nom: "Hypoténuse", min: 4, max: 10 });
  x.dessine = () => {
    const { a, r } = x.s, t = a * Math.PI / 180, e = 19, B = [40, 205], A = [40 + r * e * Math.cos(t), 205], D = [A[0], 205 - r * e * Math.sin(t)];
    sc.poly([B, A, D], "rgba(124,111,255,.2)"); sc.seg(...B, ...A, C.vert, { "stroke-width": 4 }); sc.seg(...A, ...D, C.bleu, { "stroke-width": 4 }); sc.seg(...B, ...D, C.orange, { "stroke-width": 4 });
    sc.chemin(`M${A[0] - 11} 205V194H${A[0]}`, C.doux); sc.chemin(`M${B[0] + 32} 205A32 32 0 0 0 ${B[0] + 32 * Math.cos(t)} ${205 - 32 * Math.sin(t)}`, C.encre);
    sc.txt((B[0] + A[0]) / 2, 221, `adjacent ${fr(r * Math.cos(t))}`, C.vert); sc.txt(A[0] + 6, (A[1] + D[1]) / 2, `opposé ${fr(r * Math.sin(t))}`, C.bleu, { "text-anchor": "start", "font-size": 12 }); sc.txt((B[0] + D[0]) / 2 - 8, (B[1] + D[1]) / 2 - 10, fr(r), C.orange, { "text-anchor": "end" });
    x.lire(`$\\sin ${a}° = ${fr(Math.sin(t), 3)}$ · $\\cos ${a}° = ${fr(Math.cos(t), 3)}$ · $\\tan ${a}° = ${fr(Math.tan(t), 3)}$`.replace(/°/g, "^\\circ"));
  };
};

/** Figure écrite dans la leçon elle-même : p.dessine(scene, s, contexte), avec p.w, p.h, p.curseurs, p.boutons */
F.libre = (x, p) => {
  if (p.w) x.scene(p.w, p.h);
  x.curseurs(p.curseurs);
  if (p.boutons) x.boutons(p.boutons, p.choix);
  x.dessine = () => p.dessine(x.sc, x.s, x);
};

/** Programme Python exécuté ligne par ligne. p.code = [lignes], p.trace = [[numéro de ligne, {variables}, affichage]]. s.i */
F.boucle = (x, p) => {
  x.defaut({ i: 0 });
  const code = x.boite("fig-code"), etat = x.boite("fig-etat");
  x.boutons([["▶ Ligne suivante", (s) => { s.i = Math.min(s.i + 1, p.trace.length - 1); }], ["⏭ Jusqu'au bout", (s) => { s.i = p.trace.length - 1; }], ["↺ Recommencer", (s) => { s.i = 0; }]]);
  x.dessine = () => {
    const [ligne, vars, sortie] = p.trace[x.s.i];
    code.replaceChildren(...p.code.map((t, k) => { const d = document.createElement("div"); d.textContent = t; if (k === ligne) d.className = "ici"; return d; }));
    etat.replaceChildren(...Object.entries(vars).map(([n, v]) => { const d = document.createElement("span"); d.textContent = `${n} = ${v}`; return d; }));
    if (sortie) { const d = document.createElement("span"); d.className = "sortie"; d.textContent = `>>> ${sortie}`; etat.append(d); }
  };
};

/** Crée une figure dans `hote`. Renvoie {s, set} ; `change(s, parEleve)` est appelé à chaque geste. */
export function creer(type, hote, params = {}, change) {
  const x = new Contexte(hote, params, change);
  F[type](x, params);
  x.maj(false);
  return { get s() { return x.s; }, get grad() { return x.grad; }, set(o) { Object.assign(x.s, structuredClone(o)); x.maj(false); } };
}
export const TYPES = Object.keys(F);
