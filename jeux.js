document.querySelectorAll("#gameTabs button").forEach(b => {
  b.addEventListener("click", () => {
    document.querySelectorAll("#gameTabs button").forEach(x => x.classList.remove("on"));
    document.querySelectorAll(".panel").forEach(x => x.classList.remove("on"));
    b.classList.add("on");
    document.getElementById(b.dataset.p).classList.add("on");
    stopCatch();
  });
});

function getNum(key) { const v = parseInt(localStorage.getItem(key), 10); return isNaN(v) ? null : v; }
function setNum(key, v) { try { localStorage.setItem(key, v); } catch (e) {} }

/* ===== 1) MEMORY ===== */
const EMOJIS = ["🌸", "🌷", "🌺", "🎀", "🦋", "🍓", "🌙", "⭐"];
const board = document.getElementById("memBoard");
const movesEl = document.getElementById("moves");
const memMsg = document.getElementById("memMsg");
const bestMemEl = document.getElementById("bestMem");
let first = null, lock = false, moves = 0, found = 0;

function showBestMem() { const b = getNum("memory-best"); bestMemEl.textContent = b == null ? "–" : b; }

function newMemory() {
  board.innerHTML = "";
  memMsg.textContent = "";
  first = null; lock = false; moves = 0; found = 0;
  movesEl.textContent = 0;
  const deck = [...EMOJIS, ...EMOJIS].sort(() => Math.random() - 0.5);
  deck.forEach(em => {
    const c = document.createElement("button");
    c.type = "button";
    c.className = "mem-card";
    c.dataset.e = em;
    c.textContent = "🌼";
    c.addEventListener("click", () => flip(c));
    board.appendChild(c);
  });
  showBestMem();
}

function flip(c) {
  if (lock || c.classList.contains("up") || c.classList.contains("ok")) return;
  c.classList.add("up");
  c.textContent = c.dataset.e;
  if (!first) { first = c; return; }
  moves++; movesEl.textContent = moves;
  if (first.dataset.e === c.dataset.e) {
    first.classList.replace("up", "ok"); c.classList.replace("up", "ok");
    first = null; found++;
    if (found === EMOJIS.length) {
      memMsg.textContent = "Bravo ! 🎉 Terminé en " + moves + " coups";
      const b = getNum("memory-best");
      if (b == null || moves < b) { setNum("memory-best", moves); showBestMem(); memMsg.textContent += " (nouveau record !)"; }
      burst(["🌸", "🎉", "✨", "💖"], 24);
    }
  } else {
    lock = true;
    const a = first; first = null;
    setTimeout(() => {
      [a, c].forEach(x => { x.classList.remove("up"); x.textContent = "🌼"; });
      lock = false;
    }, 800);
  }
}
document.getElementById("memReset").addEventListener("click", newMemory);
newMemory();

/* ===== 2) ATTRAPE-PÉTALES ===== */
const arena = document.getElementById("arena");
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const bestCatchEl = document.getElementById("bestCatch");
const catchMsg = document.getElementById("catchMsg");
let score = 0, timeLeft = 30, spawnT = null, clockT = null, running = false;
bestCatchEl.textContent = getNum("catch-best") || 0;

function spawnDrop() {
  const d = document.createElement("button");
  d.type = "button";
  d.className = "drop";
  const rare = Math.random() < 0.12;
  d.textContent = rare ? "⭐" : ["🌸", "🌷", "🌺"][Math.floor(Math.random() * 3)];
  d.style.left = Math.random() * (arena.clientWidth - 50) + "px";
  d.style.animationDuration = (2.6 + Math.random() * 2) + "s";
  d.addEventListener("pointerdown", e => {
    if (!running) return;
    score += rare ? 3 : 1;
    scoreEl.textContent = score;
    burst(["✨"], 3, e.clientX, e.clientY);
    d.remove();
  });
  d.addEventListener("animationend", () => d.remove());
  arena.appendChild(d);
}

function stopCatch() {
  clearInterval(spawnT); clearInterval(clockT);
  running = false;
  arena.innerHTML = "";
}

function startCatch() {
  stopCatch();
  score = 0; timeLeft = 30; running = true;
  scoreEl.textContent = 0; timeEl.textContent = 30; catchMsg.textContent = "";
  spawnT = setInterval(spawnDrop, 550);
  clockT = setInterval(() => {
    timeLeft--; timeEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      stopCatch();
      catchMsg.textContent = "Temps écoulé ! Score : " + score + " 🌸";
      const b = getNum("catch-best") || 0;
      if (score > b) { setNum("catch-best", score); bestCatchEl.textContent = score; catchMsg.textContent += " — nouveau record !"; }
      burst(["🎉", "🌸", "⭐"], 22);
    }
  }, 1000);
}
document.getElementById("catchStart").addEventListener("click", startCatch);

/* ===== 3) QUIZ MANGA ===== */
// q = question, o = réponses, a = numéro de la bonne réponse (0 = la première)
const QUIZ = [
  { q: "Comment s'appelle l'héroïne de Sailor Moon ?", o: ["Usagi Tsukino", "Sakura Kinomoto", "Tohru Honda"], a: 0 },
  { q: "Quel est le nom du gardien de Sakura dans Cardcaptor Sakura ?", o: ["Luna", "Kérobéros (Kero)", "Totoro"], a: 1 },
  { q: "Quel studio a produit « Le Voyage de Chihiro » ?", o: ["Ghibli", "Toei", "Bones"], a: 0 },
  { q: "Quel est le rêve de Luffy dans One Piece ?", o: ["Devenir Hokage", "Devenir le Roi des pirates", "Devenir pâtissier"], a: 1 },
  { q: "Comment appelle-t-on la contemplation des fleurs de cerisier au Japon ?", o: ["Hanami", "Ramen", "Kawaii"], a: 0 },
  { q: "Que veut dire « kawaii » ?", o: ["Rapide", "Mignon", "Délicieux"], a: 1 }
];
let qi = 0, qScore = 0;
const qEl = document.getElementById("quizQ");
const optsEl = document.getElementById("quizOpts");
const quizMsg = document.getElementById("quizMsg");

function showQuestion() {
  quizMsg.textContent = "";
  if (qi >= QUIZ.length) {
    qEl.textContent = "Quiz terminé ! 🎉";
    optsEl.innerHTML = "";
    quizMsg.textContent = "Score : " + qScore + " / " + QUIZ.length + (qScore === QUIZ.length ? " — parfait ! 💖" : " 🌸");
    burst(["🎌", "🌸", "✨"], 20);
    return;
  }
  const cur = QUIZ[qi];
  qEl.textContent = (qi + 1) + "/" + QUIZ.length + " — " + cur.q;
  optsEl.innerHTML = "";
  cur.o.forEach((txt, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "quiz-opt"; b.textContent = txt;
    b.addEventListener("click", () => {
      if (optsEl.dataset.done) return;
      optsEl.dataset.done = "1";
      const ok = i === cur.a;
      b.classList.add(ok ? "good" : "bad");
      if (!ok) optsEl.children[cur.a].classList.add("good"); else qScore++;
      quizMsg.textContent = ok ? "Bonne réponse ! ✨" : "Oups, pas tout à fait 🌷";
      setTimeout(() => { delete optsEl.dataset.done; qi++; showQuestion(); }, 1100);
    });
    optsEl.appendChild(b);
  });
}
document.getElementById("quizReset").addEventListener("click", () => { qi = 0; qScore = 0; delete optsEl.dataset.done; showQuestion(); });
showQuestion();

spawnStickers([
  { c: "🎮", x: 3,  y: 8,  s: 48 },
  { c: "🌸", x: 87, y: 6,  s: 52 },
  { c: "🦋", x: 5,  y: 55, s: 46 },
  { c: "🍓", x: 88, y: 60, s: 44 },
  { c: "⭐", x: 6,  y: 90, s: 40 },
  { c: "🎀", x: 86, y: 92, s: 46 }
]);
