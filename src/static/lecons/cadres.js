// Les énoncés s'affichent dans des cadres (fond blanc, moteur à part) : chaque cadre prend la hauteur de son contenu.
addEventListener("message", (e) => {
  if (e.origin !== location.origin || !e.data?.hauteur) return;
  for (const c of document.querySelectorAll("iframe.cadre-enonce")) if (c.contentWindow === e.source) c.style.height = `${e.data.hauteur}px`;
});
