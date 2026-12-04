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

// Décors (objets) sur les côtés : e = numéro d'image, x/y = position en %, s = largeur de base en px
spawnStickers([
  { e: 12, x: 1,  y: 28, s: 50 },
  { e: 19, x: 85, y: 28, s: 50 },
  { e: 17, x: 1,  y: 83, s: 50 },
  { e: 13, x: 85, y: 83, s: 50 }
]);

/* PERSONNAGES : 4 maximum à l'écran (2 à gauche, 2 à droite), scène après scène.
   - chars : liste fixe (les personnages qui interagissent ensemble sont dans la même scène)
   - pick + n : n personnages tirés au hasard dans la liste
   Les surprises (ballon, shuriken, rencontre, visiteurs) sont réglées dans FX (common.js). */
const SCENES = [
  { chars: [28, 31] },
  { pick: [51, 52, 54, 55, 56, 57, 59], n: 4 },
  { pick: [45, 46, 47, 48, 49], n: 4 },
  { chars: [42, 44, 33, 35] },
  { chars: [43, 34, 39, 8] },
  { chars: [60, 61, 3, 36] },
  { chars: [62, 53, 29, 41] }
];
