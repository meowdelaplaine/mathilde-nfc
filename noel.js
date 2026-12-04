const YEAR = 2026;
const TEST_MODE = false; // true = toutes les cases s'ouvrent (pour tester), puis remets false

const DAYS = [
  "Mets une playlist de Noël et danse un peu 🎶",
  "Prépare-toi un chocolat chaud avec des guimauves ☕",
  "Regarde un film de Noël sous un plaid 🎬",
  "Envoie un message doux à quelqu'un que tu aimes 💌",
  "Dessine un petit flocon de neige ❄️",
  "Mange une clémentine en pensant à un bon souvenir 🍊",
  "Fais une pause de 10 minutes rien que pour toi 🧘",
  "Regarde un épisode d'anime cozy 🎀",
  "Écris 3 choses dont tu es fière cette année ✨",
  "Décore un petit coin de ta chambre 🎄",
  "Croque dans un petit biscuit de Noël 🍪",
  "Va te promener voir les lumières de la ville 🌟",
  "Écoute ta chanson préférée à fond 🎤",
  "Fais un compliment sincère à quelqu'un 💖",
  "Prends une douche ou un bain bien chaud 🛁",
  "Fais un vœu pour l'année qui arrive 🌠",
  "Emballe un petit cadeau avec un joli ruban 🎁",
  "Appelle un proche que tu n'as pas vu depuis longtemps 📞",
  "Fais un énorme câlin à quelqu'un 🤗",
  "Écris tes rêves et envies pour 2027 📝",
  "Nuit la plus longue : bougie et tisane 🕯️",
  "Prépare une petite surprise pour quelqu'un 🎀",
  "Relis ta liste de fiertés de 2026 🌸",
  "Ce soir, profite : tu mérites la magie de Noël ✨"
];
const ICONS = ["🎄","⛄","🔔","🍪","🎁","⭐","🦌","🧦","🍬","🕯️","🌟","🎅"];

const today = new Date();
const inDecember = today.getFullYear() === YEAR && today.getMonth() === 11;
const afterXmas = today.getFullYear() > YEAR || (inDecember && today.getDate() > 24);
const todayNum = TEST_MODE || afterXmas ? 24 : (inDecember ? today.getDate() : 0);

let opened = [];
try { opened = JSON.parse(localStorage.getItem("advent-" + YEAR)) || []; } catch (e) {}

const adv = document.getElementById("advent");
const msg = document.getElementById("todayMsg");

function renderDoors() {
  adv.innerHTML = "";
  for (let n = 1; n <= 24; n++) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "door";
    const isOpen = opened.includes(n);
    const locked = n > todayNum;
    if (isOpen) { b.classList.add("open"); b.textContent = ICONS[(n - 1) % ICONS.length]; }
    else b.textContent = n;
    if (locked) { b.classList.add("locked"); b.title = "Pas encore !"; }
    b.addEventListener("click", e => {
      if (locked) {
        msg.textContent = "Patience… cette case s'ouvrira le " + n + " décembre 🎅";
        return;
      }
      if (!opened.includes(n)) {
        opened.push(n);
        try { localStorage.setItem("advent-" + YEAR, JSON.stringify(opened)); } catch (er) {}
        burst(["❄️", "✨", "🎁", "🌸"], 14, e.clientX, e.clientY);
      }
      msg.textContent = "Case " + n + " : " + DAYS[n - 1];
      renderDoors();
    });
    adv.appendChild(b);
  }
}
renderDoors();
msg.textContent = todayNum === 0 ? "Le calendrier s'ouvre le 1er décembre 🎄"
  : "Aujourd'hui : " + DAYS[Math.min(todayNum, 24) - 1];

const cd = document.getElementById("countdown");
const cdMsg = document.getElementById("cdMsg");
const target = new Date(YEAR, 11, 25, 0, 0, 0).getTime();
function tick() {
  let diff = target - Date.now();
  if (diff <= 0) {
    cd.innerHTML = "";
    cdMsg.textContent = "🎄 Joyeux Noël ! 🎄";
    clearInterval(timer);
    return;
  }
  const d = Math.floor(diff / 864e5); diff -= d * 864e5;
  const h = Math.floor(diff / 36e5);  diff -= h * 36e5;
  const m = Math.floor(diff / 6e4);   diff -= m * 6e4;
  const s = Math.floor(diff / 1e3);
  cd.innerHTML = [[d, "jours"], [h, "heures"], [m, "min"], [s, "sec"]]
    .map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join("");
}
tick();
const timer = setInterval(tick, 1000);

document.getElementById("snow").addEventListener("click", () => {
  for (let i = 0; i < 5; i++) setTimeout(() => burst(["❄️", "✨", "⛄", "🎄"], 20,
    Math.random() * window.innerWidth, 120 + Math.random() * 300), i * 200);
  document.getElementById("xmasMsg").textContent = "Joyeux Noël ! 🎅💖";
});

spawnStickers([
  { c: "🎄", x: 3,  y: 8,  s: 56 },
  { c: "⛄", x: 87, y: 10, s: 52 },
  { c: "🎁", x: 5,  y: 40, s: 48 },
  { c: "🔔", x: 88, y: 45, s: 44 },
  { c: "🧦", x: 4,  y: 72, s: 44 },
  { c: "🌸", x: 86, y: 78, s: 50 },
  { c: "⭐", x: 46, y: 95, s: 40 }
]);
