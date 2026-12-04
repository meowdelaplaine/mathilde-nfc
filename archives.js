/* ARCHIVES
   Affiche automatiquement les onglets marqués  archived: true  dans common.js
   (ex. Anniversaire 26 ou Noël 2026 une fois l'événement passé). */
const archived = SITE_PAGES.filter(p => p.archived && !p.fixed);
const grid = document.getElementById("archiveGrid");
document.getElementById("noArchive").style.display = archived.length ? "none" : "block";

grid.innerHTML = archived.map(p => `
  <a class="page-card" href="${p.file}" data-kanji="${p.kanji}">
    <span class="ep">${p.ep}</span>
    <h3>${emoImg(p.icon, "card-ico", true)}${p.label}</h3>
    <p>${p.desc}</p>
    <span class="badge">Archivé</span>
  </a>`).join("");

spawnStickers([
  { e: 15, x: 3,  y: 12, s: 56 },
  { e: 16, x: 87, y: 10, s: 56 },
  { e: 14, x: 4,  y: 58, s: 52 },
  { e: 19, x: 88, y: 62, s: 52 },
  { e: 12, x: 46, y: 90, s: 52 }
]);
