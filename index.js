/* 🌸 ACCUEIL */

// Cartes vers les onglets (générées depuis la liste dans common.js)
const cards = document.getElementById("cards");
cards.innerHTML = SITE_PAGES
  .filter(p => p.id !== "accueil" && (!p.archived || p.fixed))
  .map(p => p.locked
    ? `
    <a class="page-card locked" href="#" data-locked="1" aria-disabled="true">
      <span class="big">🔒</span>
      <h3>${p.label}</h3>
      <p>Bientôt disponible…</p>
      <span class="badge">🔒 Verrouillé</span>
    </a>`
    : `
    <a class="page-card" href="${p.file}">
      <span class="big">${p.emoji}</span>
      <h3>${p.label}</h3>
      <p>${p.desc}</p>
    </a>`).join("");

// Bulle de BD : petits mots doux
const mots = [
  "Tu as le droit de briller aujourd'hui ✨",
  "Un petit thé, un chapitre, et ça repart 🍵",
  "Tu es plus forte que tu ne le crois 💪",
  "Les fleurs aussi ont besoin de temps pour éclore 🌷",
  "Aujourd'hui, c'est toi l'héroïne du chapitre 🎀",
  "Tu mérites plein de douceur 💖"
];
const bubble = document.getElementById("welcome");
bubble.style.cursor = "pointer";
bubble.addEventListener("click", e => {
  bubble.textContent = mots[Math.floor(Math.random() * mots.length)];
  burst(["🌸", "💖", "✨"], 10, e.clientX, e.clientY);
});

spawnStickers([
  { c: "🌸", x: 3,  y: 6,  s: 54 },
  { c: "🦋", x: 86, y: 8,  s: 50 },
  { c: "🎀", x: 8,  y: 38, s: 46 },
  { c: "🌷", x: 88, y: 42, s: 56 },
  { c: "⭐", x: 5,  y: 70, s: 40 },
  { c: "🌺", x: 85, y: 75, s: 52 },
  { c: "🍓", x: 45, y: 90, s: 42 }
]);
