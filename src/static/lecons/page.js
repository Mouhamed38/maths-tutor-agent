// Démarre la leçon demandée et enregistre la progression au fil des étapes.
import { rendu } from "./base.js";
import { creer } from "./figures.js";
import { h, jouer } from "./lecteur.js";

const D = JSON.parse(document.getElementById("donnees").textContent);
const racine = document.getElementById("lecon");

let file = Promise.resolve(); // les envois partent l'un après l'autre, dans l'ordre
// Le professeur n'a pas de compte élève : sa position reste dans son navigateur
const cle = `essai-prof-2:${D.slug}`; // 2 : leçons réécrites le 30/12/2026, les anciennes positions ne valent plus rien
const local = () => { try { return JSON.parse(localStorage.getItem(cle)) || { depart: 0, acquis: [] }; } catch { return { depart: 0, acquis: [] }; } };
const noterIci = (d) => {
  const l = local(); l.depart = d.fin ? 0 : d.suivante;
  if (d.fin) l.acquis = []; else if (d.question) l.acquis = [...l.acquis.filter((a) => a.etape !== d.etape), { etape: d.etape, premier: d.premier, points: d.points }];
  try { localStorage.setItem(cle, JSON.stringify(l)); } catch { /* stockage refusé : tant pis pour la reprise */ }
};
const enregistre = (d) => {
  if (!D.enregistrer) { if (D.vue !== "figure") noterIci(d); return; }
  file = file.then(() => fetch(D.enregistrer, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d), keepalive: true }))
    .then((r) => { if (!r.ok) throw new Error(r.status); document.getElementById("hors-ligne")?.remove(); })
    .catch(() => { if (!document.getElementById("hors-ligne")) document.body.prepend(h("p", { id: "hors-ligne", class: "alert-banner", role: "status" }, "Ta progression n'est pas enregistrée : vérifie ta connexion.")); });
};

const aRetenir = (liste) => h("ul", { class: "l-retenir" }, ...liste.map((t) => h("li", { html: rendu(t) })));
const texte = (t) => h("div", { class: "l-texte", html: t.split("\n\n").map((p) => `<p>${rendu(p.trim())}</p>`).join("") });
const lien = (texte, url, classe) => h("a", { class: classe, href: url }, texte);

try {
  const L = await import(`./contenu/${D.module}.js`);
  if (D.vue === "figure") {
    document.body.classList.add("figure-seule");
    const boite = h("div", { class: "l-figure" });
    racine.replaceChildren(h("section", { class: "l-carte-etape" }, boite, aRetenir(L.retenir)));
    creer(L.labo[0], boite, L.labo[1]);
  } else if (D.vue === "fiche") {
    const { fiche } = await import("./chapitre.js"); fiche(racine, L, D);
  } else if (D.vue === "cartes") {
    const { cartes } = await import("./chapitre.js"); cartes(racine, L, D);
  } else {
    const etapes = [...L.etapes, ...(D.slug.startsWith("2e-") ? [] : L.defi)];
    const lancer = (depart, acquis = []) => jouer({
      racine, etapes, depart, acquis, enregistre,
      fin: ({ etoiles, premiers, questions }) => h("section", { class: "l-carte-etape l-fin" },
        h("div", { class: "etoiles", "aria-label": `${etoiles} étoile(s) sur 3`, html: "★".repeat(etoiles) + `<i>${"★".repeat(3 - etoiles)}</i>` }),
        h("h2", {}, "Leçon terminée !"),
        questions ? h("p", {}, `${premiers} question${premiers > 1 ? "s" : ""} sur ${questions} réussie${premiers > 1 ? "s" : ""} du premier coup.`) : null,
        h("div", { class: "l-bilan" }, h("strong", {}, "À retenir"), aRetenir(L.retenir)),
        h("div", { class: "l-suites" },
          lien(`Choisir mes cartes (${L.cartes.length} prêtes)`, D.cartes, "l-action"),
          lien("Lire la feuille de révision", D.fiche, "l-lien"),
          D.exercices ? lien("S'entraîner sur les exercices", D.exercices, "l-lien") : null,
          D.suivante ? lien(`Leçon suivante : ${D.suivante.titre}`, D.suivante.url, "l-lien") : null,
          h("button", { type: "button", class: "l-lien", onclick: () => lancer(0) }, "Refaire la leçon"),
          lien("Retour aux leçons", D.parcours, "l-lien"))),
    });
    const { depart, acquis } = D.enregistrer ? D : local();
    if (depart > 0 && depart < etapes.length) {
      lancer(depart, acquis.filter((a) => a.etape < depart));
      const mot = h("p", { class: "l-reprise" }, h("span", {}, "Tu reprends là où tu t'étais arrêté."), h("button", { type: "button", onclick: () => { mot.remove(); lancer(0); } }, "Recommencer"));
      racine.before(mot); racine.addEventListener("click", (e) => { if (e.target.closest(".l-action")) mot.remove(); });
    } else {
      const liste = (titre, l) => (l?.length ? [h("h3", {}, titre), h("ul", {}, ...l.map((t) => h("li", { html: rendu(t) })))] : []);
      racine.replaceChildren(
        h("section", { class: "l-carte-etape l-intro" }, h("h2", {}, D.titre), texte(L.intro.pourquoi),
          ...liste("À la fin, tu sauras", L.intro.savoir), ...liste("Avant de commencer, il faut savoir", L.intro.avant),
          h("p", { class: "l-consigne" }, `${etapes.length} petits écrans. Tu peux t'arrêter quand tu veux : tu reprendras au même endroit.`)),
        h("div", { class: "l-pied" }, h("button", { type: "button", class: "l-action", onclick: () => { lancer(0); scrollTo({ top: 0 }); } }, "Commencer")));
    }
  }
} catch (erreur) {
  console.error(erreur);
  racine.replaceChildren(h("p", { class: "alert-banner" }, "Impossible de charger la leçon. Recharge la page ; si ça continue, préviens ton professeur."));
}
