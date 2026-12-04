/* NOËL 2026 */
const YEAR = 2026;
const TEST_MODE = false;   // true = toutes les cases s'ouvrent (pour tester), puis remets false

// Un message par jour (modifie-les pour les personnaliser)
const DAYS = [
  "Lance une playlist de saison et prends cinq minutes pour toi.",
  "Prépare un chocolat chaud, sans te presser.",
  "Regarde un film de Noël sous un plaid.",
  "Envoie un message sincère à quelqu'un que tu apprécies.",
  "Dessine un flocon, même maladroit.",
  "Savoure une clémentine en repensant à un bon souvenir.",
  "Offre-toi dix minutes de silence.",
  "Regarde un épisode d'un anime réconfortant.",
  "Note trois choses dont tu es fière cette année.",
  "Décore un petit coin de ton intérieur.",
  "Croque dans un biscuit de saison.",
  "Marche un moment pour voir les illuminations.",
  "Mets ta chanson préférée à fond.",
  "Fais un compliment sincère à quelqu'un.",
  "Prends un bain ou une douche bien chaude.",
  "Formule un vœu pour l'année qui arrive.",
  "Emballe un petit cadeau avec soin.",
  "Appelle un proche que tu n'as pas vu depuis longtemps.",
  "Offre un vrai câlin.",
  "Écris tes envies pour 2027.",
  "Nuit la plus longue : bougie et tisane.",
  "Prépare une petite surprise pour quelqu'un.",
  "Relis la liste de tes fiertés de 2026.",
  "Ce soir, profite pleinement de la magie de Noël."
];
// Images affichées dans les cases ouvertes (numéros emoN, répétés en boucle) :
// flocons, thé, café, lanterne, étoile, coeur, coeur dessiné, pivoine, sakura, papillon, érable, ginkgo
const ICONS = [7, 17, 18, 19, 25, 1, 23, 13, 12, 22, 15, 16];

const today = new Date();
const inDecember = today.getFullYear() === YEAR && today.getMonth() === 11;
const afterXmas = today.getFullYear() > YEAR || (inDecember && today.getDate() > 24);
const todayNum = (TEST_MODE || afterXmas) ? 24 : (inDecember ? today.getDate() : 0);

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
    if (isOpen) { b.classList.add("open"); b.innerHTML = emoImg(ICONS[(n - 1) % ICONS.length], "", true); }
    else b.textContent = n;
    if (locked) { b.classList.add("locked"); b.title = "Pas encore"; }
    b.addEventListener("click", e => {
      if (locked) {
        msg.textContent = "Patience… cette case s'ouvrira le " + n + " décembre.";
        return;
      }
      if (!opened.includes(n)) {
        opened.push(n);
        try { localStorage.setItem("advent-" + YEAR, JSON.stringify(opened)); } catch (er) {}
        burst([7, 25, 1], 14, e.clientX, e.clientY);
      }
      msg.textContent = "Case " + n + " : " + DAYS[n - 1];
      renderDoors();
    });
    adv.appendChild(b);
  }
}
renderDoors();
msg.textContent = todayNum === 0 ? "Le calendrier s'ouvre le 1er décembre."
  : "Aujourd'hui : " + DAYS[Math.min(todayNum, 24) - 1];

// ---------- Compte à rebours ----------
const cd = document.getElementById("countdown");
const cdMsg = document.getElementById("cdMsg");
const target = new Date(YEAR, 11, 25, 0, 0, 0).getTime();
let timer = null;

function tick() {
  let diff = target - Date.now();
  if (diff <= 0) {
    cd.innerHTML = "";
    cdMsg.textContent = "Joyeux Noël !";
    clearInterval(timer);
    return;
  }
  const d = Math.floor(diff / 864e5); diff -= d * 864e5;
  const h = Math.floor(diff / 36e5);  diff -= h * 36e5;
  const m = Math.floor(diff / 6e4);   diff -= m * 6e4;
  const s = Math.floor(diff / 1e3);
  cd.innerHTML = [[d, "jours"], [h, "heures"], [m, "min"], [s, "sec"]]
    .map(([v, l]) => "<div><b>" + v + "</b><span>" + l + "</span></div>").join("");
}
tick();
timer = setInterval(tick, 1000);

// ---------- Neige (flocons = emo7) ----------
document.getElementById("snow").addEventListener("click", () => {
  for (let i = 0; i < 5; i++) setTimeout(() => burst([7, 7, 25, 1], 20,
    Math.random() * window.innerWidth, 120 + Math.random() * 300), i * 200);
  document.getElementById("xmasMsg").textContent = "Joyeux Noël.";
});

// ---------- Décors déplaçables ----------
// Pour ajouter une photo : { html: polaroid("images/noel1.jpg", "Noël"), x: 5, y: 40 }
spawnStickers([
  { e: 7,  x: 2,  y: 8,  s: 58 },
  { e: 19, x: 88, y: 10, s: 54 },
  { e: 17, x: 3,  y: 40, s: 52 },
  { e: 25, x: 89, y: 45, s: 44 },
  { e: 18, x: 3,  y: 72, s: 52 },
  { e: 7,  x: 87, y: 78, s: 52 },
  { e: 1,  x: 46, y: 95, s: 44 }
]);
