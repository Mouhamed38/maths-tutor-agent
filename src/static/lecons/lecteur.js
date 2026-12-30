// Lecteur de leçons : un écran à la fois, on manipule, on répond, on comprend tout de suite pourquoi.
import { rendu, fr, pgcd } from "./base.js";
import { creer } from "./figures.js";

export const h = (type, attrs = {}, ...enfants) => {
  const n = document.createElement(type);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "html") n.innerHTML = v; else if (k.startsWith("on")) n.addEventListener(k.slice(2), v); else if (v != null && v !== false) n.setAttribute(k, v === true ? "" : v);
  }
  n.append(...enfants.filter((e) => e != null)); return n;
};

/** « 3/4 », « −1,5 », « 1 200 » -> nombre (NaN si illisible) */
export function lireNombre(t) {
  t = t.trim().replace(/[\s\u202f\u00a0]/g, "").replace(/[−–]/g, "-").replace(/,/g, ".").replace(/[€%]$/, "");
  const m = t.match(/^([+-]?\d*\.?\d+)(?:\/([+-]?\d*\.?\d+))?$/);
  return m ? +m[1] / (m[2] === undefined ? 1 : +m[2]) : NaN;
}
/** PGCD du haut et du bas d'une fraction écrite a/b (0 si ce n'est pas une fraction d'entiers) */
const lireFraction = (t) => { const m = t.replace(/\s/g, "").match(/^[+-]?(\d+)\/(\d+)$/); return m ? pgcd(+m[1], +m[2]) : 0; };
const melange = (n, graine) => { // mélange stable : le même écran garde le même ordre
  const a = [...Array(n).keys()]; let s = graine * 7919 + 17;
  for (let i = n - 1; i > 0; i--) { s = (s * 1103515245 + 12345) % 2147483648; const j = Math.floor(s / 65536) % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

/* Chaque type de question renvoie {pret(), verifier() -> {juste, retour}, montrer()} */
const QUESTIONS = {
  choix(zone, q, ctx) {
    let sel = null;
    const ordre = q.fixe ? q.o.map((_, i) => i) : melange(q.o.length, ctx.graine);
    const bts = new Map();
    const liste = h("div", { class: "l-choix", role: "group" });
    for (const i of ordre) {
      const b = h("button", { type: "button", "aria-pressed": "false", html: rendu(q.o[i]), onclick: () => { sel = i; for (const [j, c] of bts) { c.setAttribute("aria-pressed", j === i); c.classList.remove("faux"); } ctx.change(); } });
      bts.set(i, b); liste.append(b);
    }
    zone.append(liste);
    return {
      pret: () => sel !== null,
      verifier() { const juste = sel === q.r; bts.get(sel).classList.add(juste ? "juste" : "faux"); return { juste, retour: q.n?.[sel] }; },
      montrer() { for (const c of bts.values()) c.setAttribute("aria-pressed", "false"); bts.get(q.r).classList.add("juste"); },
    };
  },
  nombre(zone, q, ctx) {
    const champ = h("input", { type: "text", inputmode: "text", autocomplete: "off", "aria-label": "Ta réponse", placeholder: "Ta réponse", oninput: () => { champ.className = ""; ctx.change(); }, onkeydown: (e) => { if (e.key === "Enter") ctx.valider(); } });
    zone.append(h("div", { class: "l-nombre" }, champ, q.u ? h("span", { html: rendu(q.u) }) : null));
    return {
      pret: () => champ.value.trim() !== "",
      verifier() {
        const v = lireNombre(champ.value);
        if (Number.isNaN(v)) return { illisible: true, retour: "Écris un nombre, par exemple 12, 3,5 ou 3/4." };
        const juste = Math.abs(v - q.r) <= (q.tol ?? 1e-6);
        if (juste && q.irr && lireFraction(champ.value) !== 1) return { illisible: true, presque: true, retour: "C'est bien ce nombre, mais on le veut sous la forme d'une fraction **irréductible**, comme 3/4." };
        champ.className = juste ? "juste" : "faux";
        return { juste, retour: q.i };
      },
      montrer() { champ.value = q.affiche ?? fr(q.r, 4); champ.className = "juste"; },
    };
  },
  but(zone, q, ctx) {
    zone.append(h("p", { class: "l-consigne" }, "Réponds en manipulant la figure."));
    return {
      pret: () => ctx.gestes() > 0 || q.ok(ctx.figure.s),
      verifier: () => ({ juste: !!q.ok(ctx.figure.s), retour: typeof q.i === "function" ? q.i(ctx.figure.s) : q.i }),
      montrer: () => ctx.figure.set(q.sol),
    };
  },
  tri(zone, q, ctx) {
    const place = {}, cartes = new Map(); let main = null;
    const reserve = h("div", { class: "l-reserve" });
    const prend = (i) => { main = main === i ? null : i; for (const [j, c] of cartes) c.setAttribute("aria-pressed", j === main); };
    const bacs = q.bacs.map((nom, b) => h("div", { class: "l-bac", role: "button", tabindex: "0", "aria-label": `Ranger ici`, onclick: () => pose(b), onkeydown: (e) => { if (e.target === bacs[b] && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); pose(b); } } }, h("strong", { html: rendu(nom) })));
    const pose = (b) => { if (main === null) return; place[main] = b; cartes.get(main).classList.remove("faux"); bacs[b].append(cartes.get(main)); prend(main); ctx.change(); };
    for (const i of melange(q.c.length, ctx.graine)) {
      const c = h("button", { type: "button", class: "l-carte", "aria-pressed": "false", html: rendu(q.c[i][0]), onclick: (e) => { e.stopPropagation(); prend(i); } });
      cartes.set(i, c); reserve.append(c);
    }
    zone.append(h("p", { class: "l-consigne" }, "Touche une étiquette, puis la boîte où la ranger."), reserve, h("div", { class: "l-bacs" }, ...bacs));
    return {
      pret: () => Object.keys(place).length === q.c.length,
      verifier() { let f = 0; q.c.forEach(([, b], i) => { const ko = place[i] !== b; f += ko; cartes.get(i).classList.toggle("faux", ko); cartes.get(i).classList.toggle("juste", !ko); }); return { juste: !f, retour: `${f} étiquette${f > 1 ? "s" : ""} mal rangée${f > 1 ? "s" : ""}, en rouge.` }; },
      montrer() { q.c.forEach(([, b], i) => { place[i] = b; bacs[b].append(cartes.get(i)); cartes.get(i).className = "l-carte juste"; }); },
    };
  },
  paires(zone, q, ctx) {
    const n = q.p.length, fait = new Set(); let g = null, erreurs = 0;
    const cols = [0, 1].map((c) => { const m = new Map(), d = h("div", { class: "l-colonne" }); for (const i of melange(n, ctx.graine + c * 5 + 1)) { const b = h("button", { type: "button", "aria-pressed": "false", html: rendu(q.p[i][c]), onclick: () => touche(c, i) }); m.set(i, b); d.append(b); } return { m, d }; });
    const touche = (c, i) => {
      if (fait.has(i) && g === null) return;
      for (const k of cols) for (const b of k.m.values()) b.classList.remove("faux");
      if (!g || g[0] === c) { if (g) cols[c].m.get(g[1]).setAttribute("aria-pressed", "false"); g = [c, i]; cols[c].m.get(i).setAttribute("aria-pressed", "true"); return; }
      const a = cols[g[0]].m.get(g[1]), b = cols[c].m.get(i); a.setAttribute("aria-pressed", "false");
      if (g[1] === i) { for (const z of [a, b]) { z.classList.add("juste"); z.disabled = true; } fait.add(i); } else { a.classList.add("faux"); b.classList.add("faux"); erreurs++; ctx.erreur(); }
      g = null; ctx.change(); if (fait.size === n) ctx.valider();
    };
    zone.append(h("p", { class: "l-consigne" }, "Touche deux cartes qui vont ensemble."), h("div", { class: "l-paires" }, cols[0].d, cols[1].d));
    return { pret: () => fait.size === n, verifier: () => ({ juste: true }), montrer() { for (const k of cols) for (const [i, b] of k.m) { b.innerHTML = rendu(`**${i + 1}.** ` + q.p[i][cols.indexOf(k)]); b.classList.add("juste"); b.disabled = true; } } };
  },
  ordre(zone, q, ctx) {
    let pris = []; const jetons = q.j.map((t, i) => h("button", { type: "button", class: "l-carte", html: rendu(t), onclick: () => { pris = pris.includes(i) ? pris.filter((k) => k !== i) : [...pris, i]; range(); ctx.change(); } }));
    const ligne = h("div", { class: "l-ligne", "aria-label": "Ta réponse" }), reserve = h("div", { class: "l-reserve" }), ordre = melange(q.j.length, ctx.graine);
    const range = () => { ligne.className = "l-ligne"; ligne.replaceChildren(...pris.map((i) => jetons[i])); reserve.replaceChildren(...ordre.filter((i) => !pris.includes(i)).map((i) => jetons[i])); };
    range(); zone.append(h("p", { class: "l-consigne" }, "Touche les morceaux dans l'ordre. Touche-les encore pour les retirer."), ligne, reserve);
    const texte = () => pris.map((i) => q.j[i]).join(" ");
    return {
      pret: () => pris.length > 0,
      verifier() { const juste = q.r.includes(texte()); ligne.classList.add(juste ? "juste" : "faux"); return { juste, retour: q.i }; },
      montrer() { const libres = q.j.map((_, i) => i); pris = q.r0.map((t) => libres.splice(libres.findIndex((i) => q.j[i] === t), 1)[0]); range(); ligne.classList.add("juste"); },
    };
  },
  pas(zone, q, ctx) {
    let k = 0; const fil = h("div", { class: "l-fil" }), choix = h("div", { class: "l-choix" }), msg = h("p", { class: "l-consigne", "aria-live": "polite" });
    const affiche = () => {
      const p = q.pas[k]; fil.append(h("div", { class: "l-eq", html: rendu(p.eq) })); msg.innerHTML = rendu(p.t || "Quelle opération fais-tu maintenant ?");
      choix.replaceChildren(...melange(p.o.length, ctx.graine + k).map((i) => { const [nom, ok, m] = p.o[i]; return h("button", { type: "button", html: rendu(nom), onclick: (e) => { if (ok) { fil.append(h("div", { class: "l-op", html: "↓ " + rendu(nom) })); avance(); } else { e.currentTarget.classList.add("faux"); e.currentTarget.disabled = true; msg.innerHTML = rendu(m || "Essaie autre chose."); ctx.erreur(); } } }); }));
    };
    const avance = () => { k++; if (k < q.pas.length) affiche(); else { fil.append(h("div", { class: "l-eq fin", html: rendu(q.fin) })); choix.remove(); msg.remove(); ctx.change(); ctx.valider(); } };
    affiche(); zone.append(fil, msg, choix);
    return { pret: () => k >= q.pas.length, verifier: () => ({ juste: true }), montrer() { while (k < q.pas.length) { const bon = q.pas[k].o.find((o) => o[1]); fil.append(h("div", { class: "l-op", html: "↓ " + rendu(bon[0]) })); avance(); } } };
  },
};

/** Pluie de confettis, sauf si l'appareil demande moins d'animations. */
export function confettis() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const d = h("div", { class: "confettis", "aria-hidden": "true" });
  for (let i = 0; i < 60; i++) d.append(h("i", { style: `left:${Math.random() * 100}%;background:${["#7c6fff", "#35d399", "#ffb648", "#4ea1ff", "#ff6b70"][i % 5]};animation-delay:${Math.random() * .6}s;animation-duration:${1.8 + Math.random() * 1.4}s` }));
  document.body.append(d); setTimeout(() => d.remove(), 4000);
}

/** Affiche une leçon. o = {racine, lecon, depart, enregistre(donnees), fin(bilan) -> Node} */
export function jouer({ racine, etapes, depart = 0, acquis = [], enregistre = () => {}, fin }) {
  let i = Math.min(depart, etapes.length - 1), points = 0;
  const faits = new Map(acquis.map((a) => [a.etape, a.premier])); // étape -> réussie du premier coup ; revenir en arrière ne recompte rien
  for (const a of acquis) points += a.points;
  const jauge = h("div", { class: "l-jauge", role: "progressbar", "aria-valuemin": 0, "aria-valuemax": etapes.length }), score = h("span", { class: "l-points" });
  const ecran = h("div", { class: "l-ecran" }), pied = h("div", { class: "l-pied", "aria-live": "polite" });
  racine.replaceChildren(h("div", { class: "l-tete" }, jauge, score), ecran, pied);
  let atteint = i;

  const entete = () => {
    jauge.setAttribute("aria-valuenow", i); score.textContent = `${points} pts`;
    jauge.replaceChildren(...etapes.map((_, k) => h("button", { type: "button", class: k === i ? "ici" : k <= atteint ? "fait" : "", disabled: k > atteint, "aria-label": `Étape ${k + 1}`, onclick: () => { i = k; affiche(); } })));
  };
  function affiche() {
    atteint = Math.max(atteint, i); entete();
    const e = etapes[i], q = e.q; let figure = null, gestes = 0, essais = 0, clos = false, vue = null;
    const carte = h("section", { class: "l-carte-etape" });
    if (e.partie) carte.append(h("p", { class: "l-partie" }, e.partie));
    if (e.titre) carte.append(h("h2", { html: rendu(e.titre) }));
    if (e.t) carte.append(h("div", { class: "l-texte", html: e.t.split("\n\n").map((p) => `<p>${rendu(p.trim())}</p>`).join("") }));
    const boite = h("div", { class: "l-figure" }); if (e.fig) carte.append(boite);
    const action = h("button", { type: "button", class: "l-action" }), retour = h("div", { class: "l-retour" }), aide = h("button", { type: "button", class: "l-aide" }, "Voir la solution");
    const suite = () => { i++; if (i >= etapes.length) termine(); else { affiche(); scrollTo({ top: 0 }); } };
    // Exemple rédigé : l'élève fait apparaître les lignes une par une, à son rythme
    let vues = 0; const fil = e.ex ? h("ol", { class: "l-exemple", "aria-live": "polite" }) : null; if (fil) carte.append(fil);
    const ligne = () => {
      const [calcul, pourquoi] = e.ex[vues++], li = h("li", {}, h("div", { class: "l-calcul", html: rendu(calcul) }), pourquoi ? h("p", { html: rendu(pourquoi) }) : null);
      fil.append(li); maj(); li.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    };
    const maj = () => { if (clos) return; if (e.ex && vues < e.ex.length) { action.textContent = vues ? "Étape suivante" : "Voir la première étape"; action.disabled = false; return; } if (q) { action.textContent = "Vérifier"; action.disabled = !vue.pret(); } else { const attend = !gestes && !e.ex && boite.querySelector("input, button, .poignee, [data-clic]"); action.textContent = attend ? "Manipule la figure" : "Continuer"; action.disabled = !!attend; } };
    const clore = (juste, vu) => {
      clos = true; const gain = vu ? 0 : essais ? 5 : 10; const nouveau = !faits.has(i); if (nouveau) { faits.set(i, juste && !essais); points += gain; }
      score.textContent = `${points} pts`; if (gain && nouveau) { score.classList.remove("saute"); void score.offsetWidth; score.classList.add("saute"); }
      retour.className = "l-retour " + (vu ? "vu" : "juste");
      retour.innerHTML = `<strong>${vu ? "Voici la solution" : essais ? "Oui, c'est ça !" : ["Exact !", "Bien vu !", "Parfait !", "Bravo !"][i % 4]}</strong> ${rendu(q.e || "")}`;
      aide.remove(); action.textContent = "Continuer"; action.disabled = false; action.focus({ preventScroll: true });
      enregistre({ etape: i, question: true, premier: juste && !essais, points: gain, suivante: i + 1 });
    };
    const erreur = () => { essais++; if (essais >= 2 && !aide.isConnected) pied.insertBefore(aide, action); };
    const valider = () => {
      if (clos || !vue.pret()) return;
      const r = vue.verifier();
      if (r.juste) return clore(true, false);
      if (!r.illisible) erreur();
      retour.className = "l-retour faux"; retour.innerHTML = `<strong>${r.presque ? "Presque !" : r.illisible ? "Je n'ai pas compris." : "Pas encore."}</strong> ${rendu(r.retour || q.i || "Regarde bien la figure et réessaie.")}`;
    };
    action.addEventListener("click", () => { if (e.ex && vues < e.ex.length) ligne(); else if (clos) suite(); else if (q) valider(); else { enregistre({ etape: i, suivante: i + 1 }); suite(); } });
    aide.addEventListener("click", () => { vue.montrer(); clore(false, true); });
    ecran.replaceChildren(carte); pied.replaceChildren(retour, action);
    if (e.fig) figure = creer(e.fig[0], boite, e.fig[1], (_, parEleve) => { if (parEleve) { gestes++; if (!clos) { retour.className = "l-retour"; retour.textContent = ""; } if (vue || !q) maj(); } });
    if (q) {
      const zone = h("div", { class: "l-question" }); if (q.q) zone.append(h("div", { class: "l-enonce", html: rendu(q.q) })); carte.append(zone);
      vue = QUESTIONS[q.k](zone, q, { graine: i + 3, get figure() { return figure; }, gestes: () => gestes, change: () => { if (!clos) { retour.className = "l-retour"; retour.textContent = ""; } maj(); }, valider, erreur });
    }
    maj();
  }
  function termine() {
    const questions = faits.size, premiers = [...faits.values()].filter(Boolean).length, taux = questions ? premiers / questions : 1, etoiles = taux >= .85 ? 3 : taux >= .55 ? 2 : 1;
    jauge.replaceChildren(...etapes.map(() => h("button", { class: "fait", disabled: true })));
    enregistre({ fin: true, etoiles, suivante: 0 }); confettis(); pied.replaceChildren();
    ecran.replaceChildren(fin({ etoiles, premiers, questions, points })); scrollTo({ top: 0 });
  }
  ecran.addEventListener("click", (e) => { const m = e.target.closest(".mot"); if (!m) return; const s = m.nextElementSibling; s.hidden = !s.hidden; m.setAttribute("aria-expanded", !s.hidden); });
  affiche();
}
