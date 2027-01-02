// Une image à joindre : photo, fichier ou copier-coller. Elle est réduite avant l'envoi.
import { h } from "./champ.js";

async function reduire(f, max = 1400) {
  if (f.type === "image/gif" && f.size < 2e6) return f;
  const b = await createImageBitmap(f, { imageOrientation: "from-image" }), k = Math.min(1, max / Math.max(b.width, b.height));
  if (k === 1 && f.size < 4e5 && /png|jpeg|webp/.test(f.type)) return f;
  const c = document.createElement("canvas"); c.width = Math.round(b.width * k); c.height = Math.round(b.height * k);
  const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(b, 0, 0, c.width, c.height);
  return new File([await new Promise((r) => c.toBlob(r, "image/jpeg", .86))], "image.jpg", { type: "image/jpeg" });
}

/** nom : « question » donne les champs image_question et garder_question. url : image déjà enregistrée. */
export function choixImage(nom, url, champFichier = `image_${nom}`) {
  const fichier = h("input", { type: "file", name: champFichier, accept: "image/*", class: "invisible", tabindex: "-1", "aria-hidden": "true" });
  const garder = h("input", { type: "hidden", name: `garder_${nom}`, value: url ? "1" : "" });
  const img = h("img", { class: "carte-image", alt: "Image jointe" }), erreur = h("p", { class: "stat-line", role: "alert" });
  const vue = h("div", { class: "image-jointe" }, img, h("button", { type: "button", class: "secondaire", onclick: () => { fichier.value = ""; garder.value = ""; montrer(); } }, "Retirer l'image"));
  const montrer = (src) => { vue.hidden = !src; if (src) img.src = src; bouton.textContent = src ? "Changer l'image" : "+ Image"; erreur.textContent = ""; };
  const mettre = async (f) => {
    try { const t = new DataTransfer(); t.items.add(await reduire(f)); fichier.files = t.files; garder.value = ""; montrer(URL.createObjectURL(t.files[0])); }
    catch { fichier.value = ""; montrer(garder.value && url); erreur.textContent = "Cette image n'est pas lisible. Essaie une photo JPG ou PNG."; }
  };
  const bouton = h("button", { type: "button", class: "secondaire", onmousedown: (e) => e.preventDefault(), onclick: () => fichier.click() }, "+ Image");
  fichier.addEventListener("change", () => { if (fichier.files[0]) mettre(fichier.files[0]); });
  montrer(url);
  return { bouton, mettre, cadre: h("div", {}, fichier, garder, vue, erreur), pleine: () => !vue.hidden };
}
