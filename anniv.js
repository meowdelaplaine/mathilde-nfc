/* ANNIVERSAIRE 26
   PERSONNALISE ICI (tout en haut du fichier) :
*/
const CONFIG = {
  prenom: "Prénom",              // le prénom de la personne
  date: "2026-12-20T00:00:00",   // date de l'anniversaire (AAAA-MM-JJTHH:MM:SS), à modifier
  messageCadeau: "Joyeux anniversaire ! Merci d'être une personne aussi précieuse. Cette surprise est remplie de petites attentions rien que pour toi."
};

// Les 26 raisons : remplace-les par tes vraies phrases personnelles
const REASONS = [
  "Ton rire est contagieux.",
  "Tu sais toujours trouver les mots justes.",
  "Tu es une vraie source de bonne humeur.",
  "Ta gentillesse fait du bien autour de toi.",
  "Tu rends les moments simples spéciaux.",
  "Tu es là dans les bons comme dans les mauvais moments.",
  "Tu as un style unique.",
  "Tu m'inspires à être meilleure.",
  "Tu sais écouter vraiment.",
  "Tu as toujours une idée géniale.",
  "Ta curiosité est adorable.",
  "Tu fais les meilleures surprises.",
  "Tu es courageuse.",
  "Tu as un super sens de l'humour.",
  "Tu rends chaque sortie mémorable.",
  "Ta créativité est incroyable.",
  "Tu es fidèle et sincère.",
  "Tu as un cœur immense.",
  "Tu sais remonter le moral.",
  "Tu es tellement déterminée.",
  "Tu mets de la couleur partout.",
  "Tu as le meilleur des câlins.",
  "Tu es passionnée par ce que tu aimes.",
  "Tu fais confiance et tu inspires confiance.",
  "Tu es toi, tout simplement.",
  "Et pour tout le reste… merci d'exister."
];

document.getElementById("title").innerHTML = "Joyeux <em>anniversaire</em><br>" + CONFIG.prenom;

// ---------- Compte à rebours ----------
const cd = document.getElementById("countdown");
const cdMsg = document.getElementById("cdMsg");
const target = new Date(CONFIG.date).getTime();
let timer = null;

function tick() {
  let diff = target - Date.now();
  if (isNaN(target)) { cd.innerHTML = ""; cdMsg.textContent = "Date à configurer dans anniv.js"; return; }
  if (diff <= 0) {
    cd.innerHTML = "";
    cdMsg.textContent = "C'est le grand jour (ou il est passé). Joyeux anniversaire !";
    clearInterval(timer);
    return;
  }
  const d = Math.floor(diff / 864e5); diff -= d * 864e5;
  const h = Math.floor(diff / 36e5);  diff -= h * 36e5;
  const m = Math.floor(diff / 6e4);   diff -= m * 6e4;
  const s = Math.floor(diff / 1e3);
  cd.innerHTML = [[d, "jours"], [h, "heures"], [m, "min"], [s, "sec"]]
    .map(([v, l]) => "<div><b>" + v + "</b><span>" + l + "</span></div>").join("");
  cdMsg.textContent = "";
}
tick();
timer = setInterval(tick, 1000);

// ---------- Surprise : le gâteau (emo10) ; l'ouvrir fait monter des ballons (emo20) ----------
const gift = document.getElementById("gift");
gift.innerHTML = emoImg(10);
gift.addEventListener("click", e => {
  gift.style.animation = "none";
  document.getElementById("giftMsg").textContent = CONFIG.messageCadeau;
  burst([1, 23, 25, 12, 13], 26, e.clientX, e.clientY);
  floatBalloons(9);
});

// ---------- 26 raisons (enveloppe fermée = emo5) ----------
const box = document.getElementById("reasons");
REASONS.forEach((r, i) => {
  const d = document.createElement("div");
  d.className = "reason locked";
  d.innerHTML = emoImg(5, "", true) + "<span>" + (i + 1) + "</span>";
  d.addEventListener("click", e => {
    if (!d.classList.contains("locked")) return;
    d.classList.remove("locked");
    d.innerHTML = '<span class="n">' + (i + 1) + ".</span>" + r;
    burst([1, 23], 4, e.clientX, e.clientY);
  });
  box.appendChild(d);
});

// ---------- Fête : confettis d'images + ballons ----------
document.getElementById("party").addEventListener("click", () => {
  floatBalloons(7);
  for (let i = 0; i < 4; i++) setTimeout(() => burst([1, 23, 25, 12, 13, 22], 24,
    Math.random() * window.innerWidth, 150 + Math.random() * 300), i * 250);
});

// ---------- Décors + photos ----------
// Mets tes photos dans le dossier "images" (photo1.jpg, photo2.jpg, photo3.jpg).
spawnStickers([
  { e: 19, x: 2,  y: 5,  s: 56 },
  { e: 25, x: 89, y: 8,  s: 46 },
  { html: polaroid("images/photo1.jpg", "Souvenir 1"), x: 2,  y: 28 },
  { html: polaroid("images/photo2.jpg", "Souvenir 2"), x: 78, y: 34 },
  { e: 13, x: 4,  y: 54, s: 56 },
  { html: polaroid("images/photo3.jpg", "Souvenir 3"), x: 76, y: 60 },
  { e: 23, x: 4,  y: 78, s: 50 },
  { e: 3,  x: 86, y: 84, s: 58 },
  { e: 9,  x: 44, y: 94, s: 52 }
]);
