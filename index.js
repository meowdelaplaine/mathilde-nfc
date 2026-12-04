/* ACCUEIL */

// Cartes vers les onglets (générées depuis la liste dans common.js)
const cards = document.getElementById("cards");
cards.innerHTML = SITE_PAGES
  .filter(p => p.id !== "accueil" && (!p.archived || p.fixed))
  .map(p => p.locked
    ? `<a class="page-card locked" href="#" data-locked="1" aria-disabled="true" data-kanji="${p.kanji}">
        <span class="ep">${p.ep}</span>
        <h3>${emoImg(p.icon, "card-ico", true)}${p.label}</h3>
        <p>Bientôt disponible…</p>
        <span class="badge">Verrouillé</span>
      </a>`
    : `<a class="page-card" href="${p.file}" data-kanji="${p.kanji}">
        <span class="ep">${p.ep}</span>
        <h3>${emoImg(p.icon, "card-ico", true)}${p.label}</h3>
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
  burst([12, 13, 23], 10, e.clientX, e.clientY);
});

// Bouton « Réveiller les personnages » : un visiteur surprise arrive
document.getElementById("surprise").addEventListener("click", () => fxSurprise());

// Décors sur les bords de la page : e = numéro d'image, x/y = position en %, s = largeur en px
spawnStickers([
  { e: 12, x: 2,  y: 3,  s: 62 },
  { e: 22, x: 87, y: 4,  s: 54 },
  { e: 13, x: 88, y: 30, s: 58 },
  { e: 19, x: 1,  y: 44, s: 52 },
  { e: 17, x: 88, y: 58, s: 50 }
]);

// Coin des personnages (les touches et déplacements déclenchent des surprises, voir FX dans common.js)
spawnStickers([
  // Haikyuu : touche-les 3 fois au total...
  { e: 51, x: 5,  y: 3,  s: 62 },
  { e: 52, x: 23, y: 9,  s: 62 },
  { e: 55, x: 41, y: 3,  s: 62 },
  { e: 57, x: 59, y: 9,  s: 62 },
  { e: 54, x: 77, y: 3,  s: 62 },
  { e: 56, x: 10, y: 22, s: 62 },
  { e: 59, x: 30, y: 28, s: 62 },
  { e: 53, x: 52, y: 22, s: 62 },
  { e: 61, x: 74, y: 28, s: 62 },
  // Naruto : ne les secoue pas trop...
  { e: 45, x: 4,  y: 41, s: 62 },
  { e: 46, x: 22, y: 47, s: 62 },
  { e: 47, x: 40, y: 41, s: 62 },
  { e: 48, x: 58, y: 47, s: 62 },
  { e: 49, x: 76, y: 41, s: 62 },
  // Maomao et Jinshi : fais-les se toucher
  { e: 28, x: 6,  y: 60, s: 62 },
  { e: 31, x: 66, y: 60, s: 62 },
  // Les protecteurs des visiteurs surprise
  { e: 44, x: 30, y: 66, s: 62 },
  { e: 34, x: 82, y: 66, s: 62 },
  { e: 8,  x: 48, y: 57, s: 62 }
], "playground");
