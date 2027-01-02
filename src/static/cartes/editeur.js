// Création d'une carte : question et réponse, ou méthode en étapes, avec formules et images.
import { champ, fermer, formuleOuverte, h, valeur, zone } from "./champ.js";
import { choixImage } from "./image.js";

const form = document.getElementById("creer-carte"), recto = document.getElementById("recto"), verso = document.getElementById("verso");
const images = { question: choixImage("question", form.dataset.imageQuestion), reponse: choixImage("reponse", form.dataset.imageReponse) };

// --- Les deux modèles --------------------------------------------------------------------------------
const modele = () => form.elements.modele.value;
const versos = { formule: null, methode: null }; // on garde ce qui est écrit en passant d'un modèle à l'autre
function etape(texte = "") {
  const bloc = champ("", "Ce qu'on fait, puis Entrée pour l'étape suivante", texte, {
    entree: () => { const b = etape(); bloc.after(b); numeroter(); zone(b).focus(); },
    retirer: h("button", { type: "button", class: "retirer", "aria-label": "Retirer cette étape", onclick: () => { if (versos.methode.querySelectorAll(".champ").length > 1) { fermer(); bloc.remove(); numeroter(); } } }, "✕") });
  return bloc;
}
function numeroter() { versos.methode.querySelectorAll(".champ").forEach((b, i) => { b.querySelector("span").textContent = `Étape ${i + 1}`; zone(b).setAttribute("aria-label", `Étape ${i + 1}`); }); }
function construire(texte) {
  const m = modele(); fermer();
  if (m === "formule" && !versos.formule) versos.formule = champ("Réponse", "Ex : la formule à savoir", texte, { bouton: images.reponse.bouton, image: images.reponse.mettre });
  if (m === "methode" && !versos.methode) {
    const lignes = texte.split("\n").filter((t) => t.trim());
    versos.methode = h("div", { class: "etapes" }, ...(lignes.length ? lignes : [""]).map(etape),
      h("button", { type: "button", class: "secondaire", onclick: (e) => { const b = etape(); e.target.before(b); numeroter(); zone(b).focus(); } }, "+ Étape")); numeroter();
  }
  verso.replaceChildren(versos[m], images.reponse.cadre);
  if (m === "methode") versos.methode.lastChild.after(images.reponse.bouton); else versos.formule.querySelector(".champ-tete").append(images.reponse.bouton);
  zone(recto).dataset.indice = m === "methode" ? "Ex : Comment étudier le signe d'un trinôme ?" : "Ex : Dérivée d'un produit ?";
}
recto.append(champ("Question", "", form.dataset.question, { bouton: images.question.bouton, image: images.question.mettre }), images.question.cadre);
construire(form.dataset.reponse);
for (const r of form.elements.modele) r.addEventListener("change", () => construire(""));

// --- Envoi --------------------------------------------------------------------------------------------
form.addEventListener("submit", (e) => {
  const manque = document.getElementById("manque"), dire = (t, ed) => { e.preventDefault(); manque.textContent = t; manque.hidden = false; ed?.focus(); };
  if (formuleOuverte()) return dire("Valide d'abord ta formule avec « Insérer ».");
  const champs = [...verso.querySelectorAll(".editeur")];
  form.elements.question.value = valeur(zone(recto));
  form.elements.answer.value = modele() === "methode" ? champs.map((c) => valeur(c).replace(/\n/g, " ")).filter(Boolean).join("\n") : valeur(champs[0]);
  if (form.querySelector("[type=checkbox][name=eleve]") && !form.querySelector("[name=eleve]:checked")) return dire("Choisis au moins un élève.");
  if (!form.elements.question.value && !images.question.pleine()) return dire("Il manque la question.", zone(recto));
  if (!form.elements.answer.value && !images.reponse.pleine()) return dire("Il manque la réponse.", champs[0]);
  form.querySelector("[type=submit]").disabled = true; // pas de carte en double sur un double clic
});
addEventListener("pageshow", () => { form.querySelector("[type=submit]").disabled = false; });
form.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); form.requestSubmit(); } });

if (!("seance" in form.dataset) && !matchMedia("(pointer: coarse)").matches) (form.dataset.question ? zone(verso) : zone(recto)).focus();
