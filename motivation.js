const QUOTES = [
  "Tu n'as pas besoin d'être parfaite pour être incroyable.",
  "Un petit pas chaque jour, et les fleurs finissent toujours par éclore.",
  "Respire. Tu as déjà surmonté bien pire que ça.",
  "Ta douceur est une force, pas une faiblesse.",
  "Même les cerisiers attendent l'hiver avant de fleurir.",
  "Aujourd'hui, fais de ton mieux. C'est largement suffisant.",
  "Tu as le droit de te reposer sans culpabiliser.",
  "Les grands rêves commencent par une toute petite envie.",
  "Tu es l'héroïne de ton histoire, pas un personnage secondaire.",
  "Chaque erreur est un chapitre de plus dans ton arc de progression.",
  "Crois en la version de toi qui y arrive déjà.",
  "Brille à ta façon : personne d'autre ne peut le faire.",
  "Les journées difficiles passent aussi.",
  "Sois fière de ce que tu as déjà accompli.",
  "Un sourire, un thé, un épisode : la vie est faite de petites joies.",
  "Tu mérites autant de gentillesse que celle que tu donnes aux autres."
];

const AFFIRMATIONS = [
  "Je suis capable de grandes choses.",
  "Je mérite le meilleur.",
  "Je suis courageuse.",
  "Je grandis un peu chaque jour.",
  "Je suis entourée d'amour.",
  "Mon énergie est précieuse.",
  "Je suis fière de moi.",
  "J'ai le droit de faire des pauses."
];

const quoteEl = document.getElementById("quote");
const favsEl = document.getElementById("favs");
const noFav = document.getElementById("noFav");
let current = "";
let favs = [];
try { favs = JSON.parse(localStorage.getItem("motiv-favs")) || []; } catch (e) {}

function showQuote(q, e) {
  current = q;
  quoteEl.textContent = "“ " + q + " ”";
  if (e) burst(["🌸", "✨", "💖"], 10, e.clientX, e.clientY);
}

const day = Math.floor(Date.now() / 86400000);
showQuote(QUOTES[day % QUOTES.length]);

document.getElementById("newQuote").addEventListener("click", e => {
  let q;
  do { q = QUOTES[Math.floor(Math.random() * QUOTES.length)]; } while (q === current && QUOTES.length > 1);
  showQuote(q, e);
});

document.getElementById("favBtn").addEventListener("click", e => {
  if (current && !favs.includes(current)) {
    favs.push(current);
    save();
    burst(["💖"], 8, e.clientX, e.clientY);
  }
});

function save() {
  try { localStorage.setItem("motiv-favs", JSON.stringify(favs)); } catch (e) {}
  renderFavs();
}

function renderFavs() {
  favsEl.innerHTML = "";
  noFav.style.display = favs.length ? "none" : "block";
  favs.forEach((f, i) => {
    const li = document.createElement("li");
    li.innerHTML = "<span>💖 " + f + "</span>";
    const x = document.createElement("button");
    x.className = "x"; x.type = "button"; x.textContent = "✖"; x.setAttribute("aria-label", "Supprimer");
    x.addEventListener("click", () => { favs.splice(i, 1); save(); });
    li.appendChild(x);
    favsEl.appendChild(li);
  });
}
renderFavs();

const grid = document.getElementById("affirmations");
AFFIRMATIONS.forEach((a, i) => {
  const d = document.createElement("div");
  d.className = "flip";
  d.innerHTML = `<div class="flip-in"><div class="flip-face flip-front">${["🌸","🌷","🎀","🦋","⭐","🍓","🌺","💖"][i % 8]}</div><div class="flip-face flip-back">${a}</div></div>`;
  d.addEventListener("click", e => {
    d.classList.toggle("flipped");
    if (d.classList.contains("flipped")) burst(["✨"], 5, e.clientX, e.clientY);
  });
  grid.appendChild(d);
});

spawnStickers([
  { c: "🌸", x: 3,  y: 10, s: 50 },
  { c: "💪", x: 87, y: 12, s: 46 },
  { c: "🦋", x: 6,  y: 50, s: 46 },
  { c: "🌷", x: 88, y: 55, s: 54 },
  { c: "⭐", x: 5,  y: 85, s: 40 },
  { c: "🎀", x: 86, y: 88, s: 46 }
]);
