// Les deux autres pages d'un chapitre : la feuille de révision et les cartes prêtes à ajouter.
import { rendu } from "./base.js";
import { creer } from "./figures.js";
import { rendreCarte } from "../cartes/carte.js";
import { h } from "./lecteur.js";

const p = (t, classe) => t.split("\n\n").map((m) => h("p", { class: classe, html: rendu(m.trim()) }));

/** Feuille de révision : l'idée, le cours, les méthodes, les pièges, et des questions pour vérifier. */
export function fiche(racine, L, D) {
  const F = L.fiche, boite = h("div", { class: "l-figure" });
  const bloc = (titre, ...contenu) => h("section", { class: "f-bloc" }, h("h2", {}, titre), ...contenu);
  const montre = h("button", { type: "button", class: "l-lien", onclick: () => { for (const d of racine.querySelectorAll(".f-test details")) d.open = true; } }, "Montrer toutes les réponses");
  racine.replaceChildren(h("div", { class: "f-feuille" },
    h("section", { class: "f-idee" }, h("h2", {}, "L'idée en deux phrases"), ...p(F.idee)),
    bloc("À savoir", h("dl", { class: "f-cours" }, ...F.cours.flatMap(([t, c]) => [h("dt", { html: rendu(t) }), h("dd", {}, ...p(c))]))),
    boite,
    bloc("Les méthodes", ...F.methodes.map(([t, etapes, ex]) => h("article", { class: "f-methode" }, h("h3", { html: rendu(t) }),
      h("ol", {}, ...etapes.map((e) => h("li", { html: rendu(e) }))), ex ? h("div", { class: "f-exemple" }, h("strong", {}, "Exemple"), ...p(ex)) : null))),
    bloc("Les pièges", h("ul", { class: "f-pieges" }, ...F.pieges.map(([non, oui]) => h("li", {}, h("span", { class: "non", html: "✗ " + rendu(non) }), h("span", { class: "oui", html: "✓ " + rendu(oui) }))))),
    bloc("Es-tu prêt ?", h("p", { class: "l-consigne" }, "Réponds dans ta tête ou sur une feuille, puis touche la question pour vérifier."),
      h("div", { class: "f-test" }, ...F.test.map(([q, rep]) => h("details", {}, h("summary", { html: rendu(q) }), ...p(rep)))), montre)),
    h("div", { class: "l-suites sans-papier" },
      h("a", { class: "l-action", href: D.cartes }, `Choisir mes cartes (${L.cartes.length} prêtes)`),
      h("button", { type: "button", class: "l-lien", onclick: () => { for (const d of racine.querySelectorAll("details")) d.open = true; print(); } }, "Imprimer la feuille"),
      D.coopmaths ? h("a", { class: "l-lien", href: D.coopmaths }, "Voir aussi la fiche de Coopmaths") : null));
  creer(L.labo[0], boite, L.labo[1]);
}

/** Cartes prêtes : on coche, on ajoute. Côté professeur, on choisit aussi les élèves. */
export function cartes(racine, L, D) {
  const deja = new Set(D.deja), choix = new Map(), eleves = new Set(D.eleves?.length === 1 ? [D.eleves[0].id] : []);
  const bouton = h("button", { type: "button", class: "l-action" }), msg = h("div", { class: "l-retour", role: "status" });
  const maj = () => {
    const n = [...choix.values()].filter((c) => c.checked && !c.disabled).length;
    const manque = D.eleves && !eleves.size;
    bouton.textContent = manque ? "Choisis au moins un élève" : n ? `Ajouter ${n} carte${n > 1 ? "s" : ""}${D.eleves ? "" : " à mes cartes"}` : "Coche les cartes à ajouter"; bouton.disabled = !n || manque;
  };
  const lignes = L.cartes.map((c, i) => {
    const la = deja.has(c.q), coche = h("input", { type: "checkbox", checked: true, disabled: la, "aria-label": "Prendre cette carte", onchange: maj }); choix.set(i, coche);
    const rep = c.modele === "methode" ? h("ol", {}, ...c.r.split("\n").map((e) => h("li", { html: rendreCarte(e) }))) : h("div", { html: rendreCarte(c.r) });
    return h("li", { class: la ? "la" : null }, coche, h("details", {}, h("summary", { html: rendreCarte(c.q) + (la ? " <small>déjà dans tes cartes</small>" : "") }), rep));
  });
  const groupe = D.eleves ? h("fieldset", { class: "c-eleves" }, h("legend", {}, "Pour quels élèves ?"), ...D.eleves.map((e) => h("label", {}, h("input", { type: "checkbox", checked: eleves.has(e.id), onchange: (v) => { if (v.target.checked) eleves.add(e.id); else eleves.delete(e.id); maj(); } }), " " + e.nom))) : null;
  bouton.addEventListener("click", async () => {
    bouton.disabled = true;
    const prises = L.cartes.filter((_, i) => choix.get(i).checked && !choix.get(i).disabled);
    try {
      const r = await fetch(D.ajouter, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ cartes: prises, eleves: [...eleves] }) });
      if (!r.ok) throw new Error(r.status);
      const { ajoutees } = await r.json();
      msg.className = "l-retour juste"; msg.innerHTML = `<strong>${ajoutees} carte${ajoutees > 1 ? "s ajoutées" : " ajoutée"}.</strong> ` + (D.reviser ? `<a href="${D.reviser}">Les réviser maintenant</a>` : ajoutees < prises.length * eleves.size ? "Les autres y étaient déjà." : "");
      if (!D.eleves) for (const [i, c] of choix) if (c.checked) { c.disabled = true; lignes[i].classList.add("la"); }
    } catch { msg.className = "l-retour faux"; msg.innerHTML = "<strong>Rien n'a été ajouté.</strong> Vérifie ta connexion et réessaie."; }
    maj();
  });
  racine.replaceChildren(h("section", { class: "l-carte-etape" }, h("h2", {}, "Cartes prêtes"),
    h("p", { class: "l-consigne" }, "Touche une carte pour voir la réponse. Décoche celles que tu ne veux pas."), groupe, h("ul", { class: "c-pretes" }, ...lignes),
    h("a", { class: "l-lien", href: D.carte }, "+ Écrire ma propre carte")), h("div", { class: "l-pied" }, msg, bouton));
  maj();
}
