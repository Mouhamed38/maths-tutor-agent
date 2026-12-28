// Démarre la leçon demandée et enregistre la progression au fil des étapes.
import { rendu } from "./base.js";
import { creer } from "./figures.js";
import { h, jouer } from "./lecteur.js";

const D = JSON.parse(document.getElementById("donnees").textContent);
const racine = document.getElementById("lecon");

let file = Promise.resolve(); // les envois partent l'un après l'autre, dans l'ordre
// Le professeur n'a pas de compte élève : sa position reste dans son navigateur
const cle = `essai-prof:${D.slug}`;
const local = () => { try { return JSON.parse(localStorage.getItem(cle)) || { depart: 0, acquis: [] }; } catch { return { depart: 0, acquis: [] }; } };
const noterIci = (d) => {
  const l = local(); l.depart = d.fin ? 0 : d.suivante;
  if (d.fin) l.acquis = []; else if (d.question) l.acquis = [...l.acquis.filter((a) => a.etape !== d.etape), { etape: d.etape, premier: d.premier, points: d.points }];
  try { localStorage.setItem(cle, JSON.stringify(l)); } catch { /* stockage refusé : tant pis pour la reprise */ }
};
const enregistre = (d) => {
  if (!D.enregistrer) { if (!D.figure) noterIci(d); return; }
  file = file.then(() => fetch(D.enregistrer, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d), keepalive: true }))
    .then((r) => { if (!r.ok) throw new Error(r.status); document.getElementById("hors-ligne")?.remove(); })
    .catch(() => { if (!document.getElementById("hors-ligne")) document.body.prepend(h("p", { id: "hors-ligne", class: "alert-banner", role: "status" }, "Ta progression n'est pas enregistrée : vérifie ta connexion.")); });
};

/** « Aire : $c^2$ » donne une question et une réponse ; sinon, l'élève écrit sa question. */
const enCarte = (t) => {
  const propre = t.replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, "$1").replace(/\*\*/g, "").replace(/\$\$/g, "$"), m = /^([^$]*(?:\$[^$]+\$[^$]*)*?)\s?:\s(.+)$/s.exec(propre);
  return m && m[1].length < 90 ? { q: `${m[1].trim()} ?`, r: m[2].replace(/\.$/, "") } : { r: propre };
};
const aRetenir = (liste) => h("ul", { class: "l-retenir" }, ...liste.map((t) => h("li", {}, h("span", { html: rendu(t) }),
  D.figure ? null : h("a", { class: "l-vers-carte", href: `${D.carte}&${new URLSearchParams(enCarte(t))}` }, D.enregistrer ? "+ Ajouter à mes cartes" : "+ Créer une carte"))));

const lien = (texte, url, classe) => h("a", { class: classe, href: url }, texte);

try {
  const L = await import(`./contenu/${D.module}.js`);
  if (D.figure || D.resume) {
    if (D.figure) document.body.classList.add("figure-seule");
    const boite = h("div", { class: "l-figure" });
    racine.replaceChildren(h("section", { class: "l-carte-etape" }, boite, aRetenir(L.retenir)));
    if (D.resume) racine.append(lien("Faire la leçon", D.fiche.split("?")[0], "l-action l-vers-lecon"));
    creer(L.labo[0], boite, L.labo[1]);
  } else {
    const etapes = [...L.etapes, ...(D.niveau !== "2e" ? L.defi : [])];
    const lancer = (depart, acquis = []) => jouer({
      racine, etapes, depart, acquis, enregistre,
      fin: ({ etoiles, premiers, questions }) => h("section", { class: "l-carte-etape l-fin" },
        h("div", { class: "etoiles", "aria-label": `${etoiles} étoile(s) sur 3`, html: "★".repeat(etoiles) + `<i>${"★".repeat(3 - etoiles)}</i>` }),
        h("h2", {}, "Leçon terminée !"),
        questions ? h("p", {}, `${premiers} question${premiers > 1 ? "s" : ""} sur ${questions} réussie${premiers > 1 ? "s" : ""} du premier coup.`) : null,
        h("div", { class: "l-bilan" }, h("strong", {}, "À retenir"), aRetenir(L.retenir)),
        h("div", { class: "l-suites" },
          D.exercices ? lien("S'entraîner sur les exercices", D.exercices, "l-action") : null,
          D.suivante ? lien(`Leçon suivante : ${D.suivante.titre}`, D.suivante.url, D.exercices ? "l-lien" : "l-action") : null,
          h("button", { type: "button", class: "l-lien", onclick: () => lancer(0) }, "Refaire la leçon"),
          lien("Retour aux leçons", D.parcours, "l-lien"))),
    });
    const { depart, acquis } = D.enregistrer ? D : local();
    if (depart > 0 && depart < etapes.length) {
      lancer(depart, acquis.filter((a) => a.etape < depart));
      const mot = h("p", { class: "l-reprise" }, h("span", {}, "Tu reprends là où tu t'étais arrêté."), h("button", { type: "button", onclick: () => { mot.remove(); lancer(0); } }, "Recommencer"));
      racine.before(mot); racine.addEventListener("click", (e) => { if (e.target.closest(".l-action")) mot.remove(); });
    } else lancer(0);
  }
} catch (erreur) {
  console.error(erreur);
  racine.replaceChildren(h("p", { class: "alert-banner" }, "Impossible de charger la leçon. Recharge la page ; si ça continue, préviens ton professeur."));
}
