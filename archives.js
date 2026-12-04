/* ARCHIVES
   Affiche automatiquement les onglets marqués  archived: true  dans common.js
   (ex. Anniversaire 26 ou Noël 2026 une fois l'événement passé). */
const archived = SITE_PAGES.filter(p => p.archived && !p.fixed);
const grid = document.getElementById("archiveGrid");
document.getElementById("noArchive").style.display = archived.length ? "none" : "block";

grid.innerHTML = archived.map(p => `
  <a class="page-card" href="${p.file}" data-kanji="${p.kanji}">
    <span class="ep">${p.ep}</span>
    <h3>${p.label}</h3>
    <p>${p.desc}</p>
    <span class="badge">Archivé</span>
  </a>`).join("");

spawnStickers([
  { e: 8, x: 4,  y: 15, s: 52 },
  { e: 1, x: 86, y: 12, s: 54 },
  { e: 7, x: 5,  y: 60, s: 48 },
  { e: 2, x: 87, y: 65, s: 54 },
  { e: 4, x: 46, y: 90, s: 46 }
]);
