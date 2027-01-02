// Affiche le texte des cartes : texte simple et formules entre $…$. Le texte vient des élèves, il est donc échappé.
import { latex } from "../lecons/base.js";

const echappe = (t) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const espaces = (t) => t.replace(/ ([?!:;%»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");

/** Commandes propres à MathLive, que KaTeX ne connaît pas. */
export const nettoie = (tex) => tex.replace(/\\placeholder(\[[^\]]*\])?\{[^}]*\}/g, "").replace(/\\mleft/g, "\\left").replace(/\\mright/g, "\\right")
  .replace(/\\(differentialD|exponentialE|imaginaryI)(?![a-zA-Z])/g, (_, n) => `\\mathrm{${{ differentialD: "d", exponentialE: "e", imaginaryI: "i" }[n]}}`)
  .replace(/\$/g, "").trim();

export function rendreCarte(texte) {
  return texte.split(/(\$[^$]+\$)/).map((m, i, tous) => {
    if (i % 2 === 0) return espaces(echappe(m.replace(/^[.,;:!?)]+/, i ? "" : "$&"))).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    const suite = /^[.,;:!?)]+/.exec(tous[i + 1] || ""), f = latex(nettoie(m.slice(1, -1))); // la ponctuation reste collée à la formule
    return suite ? `<span class="colle">${f}${suite[0]}</span>` : f;
  }).join("");
}

export function afficherCartes(racine = document) {
  for (const e of racine.querySelectorAll("[data-carte]:not(.pret)")) {
    e.dataset.carte = e.textContent; e.innerHTML = rendreCarte(e.textContent); e.classList.add("pret");
  }
}
afficherCartes();
