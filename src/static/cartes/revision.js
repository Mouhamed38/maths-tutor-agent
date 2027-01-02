// Révision d'une carte : on cherche, on dévoile (étape par étape pour une méthode), puis on se note.
import { rendreCarte } from "./carte.js";

const carte = document.getElementById("revision"), reponse = carte.querySelector(".answer");
const bouton = carte.querySelector(".reveal-btn"), texte = reponse.querySelector("[data-carte]"), notes = carte.querySelector(".rating-buttons");
const etapes = carte.dataset.modele === "methode" ? texte.dataset.carte.split("\n").filter((t) => t.trim()) : [];
let vues = 0;

const fini = () => { bouton.remove(); notes.classList.remove("hidden"); carte.querySelector(".vers-lecon")?.classList.remove("hidden"); };
function devoiler() {
  reponse.classList.remove("hidden");
  if (etapes.length < 2) return fini();
  if (!vues) texte.replaceChildren(document.createElement("ol"));
  const li = document.createElement("li"); li.innerHTML = rendreCarte(etapes[vues++]); texte.firstChild.append(li);
  if (vues === etapes.length) fini(); else bouton.textContent = `Étape suivante (${vues} sur ${etapes.length})`;
}
if (etapes.length > 1) bouton.textContent = "Voir la première étape";
bouton.addEventListener("click", devoiler);
// Un double toucher ne doit pas noter aussi la carte suivante
notes.addEventListener("submit", () => setTimeout(() => notes.querySelectorAll("button").forEach((b) => { b.disabled = true; })));
document.addEventListener("keydown", (e) => {
  if (e.target.closest("button, a, input") && e.key !== "1" && e.key !== "2" && e.key !== "3" && e.key !== "4") return;
  if (bouton.isConnected && (e.key === " " || e.key === "Enter")) { e.preventDefault(); devoiler(); }
  else if (!bouton.isConnected && "1234".includes(e.key)) notes.querySelectorAll("button")[e.key - 1].click();
});
