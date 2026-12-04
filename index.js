/* ACCUEIL */

// Cartes vers les onglets (générées depuis la liste dans common.js)
const cards = document.getElementById("cards");
cards.innerHTML = SITE_PAGES
  .filter(p => p.id !== "accueil" && (!p.archived || p.fixed))
  .map(p => p.locked
    ? `<a class="page-card locked" href="#" data-locked="1" aria-disabled="true" data-kanji="${p.kanji}">
        <span class="ep">${p.ep}</span>
        <h3>${p.label}</h3>
        <p>Bientôt disponible…</p>
        <span class="badge">${emoImg(10, "mini", true)} Verrouillé</span>
      </a>`
    : `<a class="page-card" href="${p.file}" data-kanji="${p.kanji}">
        <span class="ep">${p.ep}</span>
        <h3>${p.label}</h3>
        <p>${p.desc}</p>
      </a>`).join("");

// Bulle de BD : mots du jour
const mots = [
  "Tu n'as pas besoin d'aller vite, seulement de continuer.",
  "Un bon chapitre commence souvent par une page blanche.",
  "Les cerisiers ne fleurissent qu'après l'hiver.",
  "Même les meilleurs arcs narratifs prennent leur temps.",
  "Aujourd'hui, une petite victoire suffit.",
  "Respire. Le prochain épisode n'est pas pour tout de suite."
];
const bubble = document.getElementById("welcome");
bubble.addEventListener("click", e => {
  bubble.textContent = mots[Math.floor(Math.random() * mots.length)];
  burst([1, 2, 5], 10, e.clientX, e.clientY);
});

// Décors déplaçables : e = numéro d'image, x/y = position en %, s = largeur en px
spawnStickers([
  { e: 1,  x: 3,  y: 6,  s: 58 },
  { e: 7,  x: 86, y: 8,  s: 54 },
  { e: 2,  x: 6,  y: 38, s: 50 },
  { e: 3,  x: 88, y: 42, s: 54 },
  { e: 5,  x: 5,  y: 70, s: 40 },
  { e: 4,  x: 85, y: 75, s: 56 },
  { e: 17, x: 45, y: 90, s: 46 }
]);
