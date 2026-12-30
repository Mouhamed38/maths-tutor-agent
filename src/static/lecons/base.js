// Outils communs : écriture des formules, scène SVG manipulable au doigt, à la souris et au clavier.
import katex from "./katex/katex.min.mjs";

export const C = { violet: "#9a8fff", bleu: "#4ea1ff", vert: "#35d399", orange: "#ffb648", rouge: "#ff6b70",
                   encre: "#eef0fa", doux: "#9195b0", trait: "#3a3f5c", fond: "#171a2a" };

/** Nombre écrit à la française : virgule, espaces entre les milliers, vrai signe moins. */
export function fr(x, d = 2) {
  if (!Number.isFinite(x)) return "?";
  const r = Math.round(x * 10 ** d) / 10 ** d;
  const [e, f] = Math.abs(r).toFixed(d).split(".");
  const dec = (f || "").replace(/0+$/, "");
  return (r < 0 ? "−" : "") + e.replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") + (dec ? "," + dec : "");
}
export const signe = (x, d) => (x > 0 ? "+" : "") + fr(x, d);
export const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
export const arrondi = (x, pas) => Math.round(Math.round(x / pas) * pas * 1e9) / 1e9;
export const borne = (x, a, b) => Math.min(b, Math.max(a, x));

export function latex(code, bloc = false) {
  const propre = code.replace(/(\d),(\d)/g, "$1{,}$2").replace(/\\?%/g, "\\,\\%").replace(/−/g, "-").replace(/([\[\]])-/g, "$1{-}")
    .replace(/\u202f/g, "\\,").replace(/(\\text\{[^}]*\})|€/g, (m, t) => t || "\\text{€}");
  return katex.renderToString(propre, { throwOnError: false, strict: false, displayMode: bloc });
}
/** Texte des leçons -> HTML : $formule$, $$formule$$, **gras**, `code`, [[mot à toucher|explication]]. */
const insecables = (t) => t.replace(/ ([?!:;%»€])/g, "\u00a0$1").replace(/« /g, "«\u00a0").replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u202f")
  .replace(/(\d) (?=(km|m|cm|dm|mm|g|kg|mg|L|cL|h|min|cases|élèves|parts)(?![\p{L}]))/gu, "$1\u00a0");
export function rendu(texte) {
  return String(texte).split(/(\$\$[^$]+\$\$|\$[^$]+\$|`[^`]+`)/).map((m, i) => (m[0] === "`" ? `<code>${m.slice(1, -1).replace(/</g, "&lt;")}</code>` : i % 2 ? m : insecables(m))).join("")
    .replace(/\$\$([^$]+)\$\$/g, (_, f) => latex(f, true))
    // La ponctuation reste collée à la formule qui la précède
    .replace(/\$([^$]+)\$([.,](?!\d)|\u00a0[?!:;»][.,]?)?/g, (_, f, p) => (!p ? latex(f) : f.length < 30 ? `<span class="colle">${latex(f)}${p}</span>` : latex(f) + p))
    .replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '<button type="button" class="mot" aria-expanded="false">$1</button><span class="mot-info" hidden>$2</span>')
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

const NS = "http://www.w3.org/2000/svg";

export class Scene {
  constructor(hote, w, h, nom) {
    this.w = w; this.h = h; this.poignees = new Map(); this.prise = null;
    const svg = this.svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    svg.setAttribute("aria-label", nom || "Figure à manipuler");
    svg.classList.add("scene");
    hote.append(svg);
    const pres = (e) => {
      const p = this.position(e); let mieux = null, dist = 30;
      for (const [id, q] of this.poignees) {
        const d = Math.hypot(q.x - p.x, q.y - p.y);
        if (d < dist) { dist = d; mieux = id; }
      }
      return mieux;
    };
    // Sur téléphone, on bloque le défilement seulement quand le doigt attrape une poignée
    svg.addEventListener("touchstart", (e) => { if (pres(e.touches[0])) e.preventDefault(); }, { passive: false });
    svg.addEventListener("pointerdown", (e) => {
      const id = pres(e); if (!id) return;
      this.prise = id; svg.setPointerCapture(e.pointerId); svg.classList.add("prise"); e.preventDefault();
    });
    svg.addEventListener("pointermove", (e) => {
      if (!this.prise) return;
      const p = this.position(e); this.poignees.get(this.prise)?.bouge(p.x, p.y);
    });
    const lache = () => { this.prise = null; svg.classList.remove("prise"); };
    svg.addEventListener("pointerup", lache); svg.addEventListener("pointercancel", lache);
    svg.addEventListener("keydown", (e) => {
      const id = e.target.dataset?.poignee, q = this.poignees.get(id);
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (q && d) { e.preventDefault(); q.bouge(q.x + d[0] * q.pas, q.y + d[1] * q.pas); }
      if ((e.key === "Enter" || e.key === " ") && e.target.dataset?.clic) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent("click", { bubbles: true })); }
    });
  }
  position(e) {
    const r = this.svg.getBoundingClientRect();
    return { x: (e.clientX - r.left) * this.w / r.width, y: (e.clientY - r.top) * this.h / r.height };
  }
  /** Efface tout avant un nouveau dessin, en gardant le focus clavier. */
  vide() {
    const a = document.activeElement;
    this.focus = this.svg.contains(a) ? a.dataset.poignee || a.dataset.clic : null;
    this.svg.replaceChildren(); this.poignees.clear();
  }
  add(type, attrs, texte) {
    const n = document.createElementNS(NS, type);
    for (const [k, v] of Object.entries(attrs)) if (v != null) n.setAttribute(k, v);
    if (texte != null) n.textContent = texte;
    this.svg.append(n); return n;
  }
  rect(x, y, w, h, fill, plus = {}) { return this.add("rect", { x, y, width: Math.max(0, w), height: Math.max(0, h), fill, ...plus }); }
  seg(x1, y1, x2, y2, stroke = C.trait, plus = {}) { return this.add("line", { x1, y1, x2, y2, stroke, "stroke-width": 2, "stroke-linecap": "round", ...plus }); }
  rond(cx, cy, r, fill, plus = {}) { return this.add("circle", { cx, cy, r, fill, ...plus }); }
  chemin(d, stroke, plus = {}) { return this.add("path", { d, stroke, fill: "none", "stroke-width": 2.5, "stroke-linejoin": "round", ...plus }); }
  poly(pts, fill, plus = {}) { return this.add("polygon", { points: pts.map((p) => p.join(",")).join(" "), fill, ...plus }); }
  txt(x, y, t, fill = C.encre, plus = {}) { return this.add("text", { x, y, fill, "text-anchor": "middle", "font-size": 13, ...plus }, t); }
  poignee(id, x, y, bouge, { c = C.orange, pas = 6, nom = id } = {}) {
    this.poignees.set(id, { x, y, bouge, pas });
    const g = this.add("g", { tabindex: 0, role: "button", "aria-label": `${nom} : déplacer avec les flèches`, "data-poignee": id, class: "poignee" });
    for (const [r, o] of [[15, .22], [8, 1]]) {
      const n = document.createElementNS(NS, "circle");
      n.setAttribute("cx", x); n.setAttribute("cy", y); n.setAttribute("r", r); n.setAttribute("fill", c); n.setAttribute("opacity", o);
      g.append(n);
    }
    if (this.focus === id) g.focus({ preventScroll: true });
    return g;
  }
  clic(n, id, fn, nom) {
    n.setAttribute("tabindex", 0); n.setAttribute("role", "button"); n.setAttribute("aria-label", nom || id);
    n.dataset.clic = id; n.classList.add("clic"); n.addEventListener("click", fn);
    if (this.focus === id) n.focus({ preventScroll: true });
    return n;
  }
}

/** Contexte donné à chaque figure : son état `s`, et de quoi ajouter curseurs, boutons et lecture. */
export class Contexte {
  constructor(hote, p, change) {
    this.hote = hote; this.p = p; this.s = structuredClone(p.init || {}); this.change = change; this.synchros = [];
    this.lect = null;
  }
  defaut(o) { for (const k in o) if (!(k in this.s)) this.s[k] = structuredClone(o[k]); }
  scene(w, h) { return (this.sc = new Scene(this.hote, w, h, this.p.nom)); }
  boite(classe) { const d = document.createElement("div"); d.className = classe; this.hote.append(d); return d; }
  curseur(cle, { nom = cle, min = 0, max = 10, pas = 1, fmt = (v) => fr(v) } = {}) {
    const l = document.createElement("label"); l.className = "curseur";
    l.innerHTML = `<span>${rendu(nom)}</span><input type="range" min="${min}" max="${max}" step="${pas}"><output></output>`;
    const [, i, o] = l.children;
    i.addEventListener("input", () => { this.s[cle] = +i.value; this.touche(); });
    this.synchros.push(() => { i.value = this.s[cle]; o.innerHTML = rendu(fmt(this.s[cle])); });
    this.hote.append(l);
  }
  curseurs(liste) { for (const [cle, o] of Object.entries(liste || {})) this.curseur(cle, o); }
  /** Boutons d'action, ou choix exclusif si `cle` est donnée. */
  boutons(liste, cle) {
    const d = this.boite("fig-boutons");
    for (const [nom, valeur] of liste) {
      const b = document.createElement("button"); b.type = "button"; b.innerHTML = rendu(nom);
      b.addEventListener("click", () => { if (cle) this.s[cle] = valeur; else valeur(this.s); this.touche(); });
      if (cle) this.synchros.push(() => b.setAttribute("aria-pressed", this.s[cle] === valeur));
      d.append(b);
    }
  }
  lire(html) { this.lect ||= this.boite("fig-lecture"); this.lect.innerHTML = rendu(html); }
  touche() { this.maj(true); }
  maj(parEleve = false) {
    for (const f of this.synchros) f();
    this.sc?.vide();
    this.dessine();
    if (this.p.lecture) this.lire(this.p.lecture(this.s));
    this.change?.(this.s, parEleve);
  }
}
