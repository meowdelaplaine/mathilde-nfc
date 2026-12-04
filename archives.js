const archived = SITE_PAGES.filter(p => p.archived && !p.fixed);
const grid = document.getElementById("archiveGrid");
document.getElementById("noArchive").style.display = archived.length ? "none" : "block";

grid.innerHTML = archived.map(p => `
  <a class="page-card" href="${p.file}">
    <span class="big">${p.emoji}</span>
    <h3>${p.label}</h3>
    <p>${p.desc}</p>
    <span class="badge">🗂️ Archivé</span>
  </a>`).join("");

spawnStickers([
  { c: "📚", x: 4,  y: 15, s: 50 },
  { c: "🌸", x: 86, y: 12, s: 52 },
  { c: "🦋", x: 5,  y: 60, s: 46 },
  { c: "🌷", x: 87, y: 65, s: 52 },
  { c: "🎀", x: 46, y: 90, s: 44 }
]);
