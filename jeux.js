/* JEUX : Memory, Pétales, Quiz anime */

// ---------- Onglets internes ----------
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

/* ============ 1) MEMORY (images emo1 à emo8) ============ */
const IMAGES = [1, 2, 3, 4, 5, 6, 7, 8];
const BACK = "花";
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
  const deck = [...IMAGES, ...IMAGES].sort(() => Math.random() - 0.5);
  deck.forEach(id => {
    const c = document.createElement("button");
    c.type = "button";
    c.className = "mem-card";
    c.dataset.e = id;
    c.textContent = BACK;
    c.addEventListener("click", () => flip(c));
    board.appendChild(c);
  });
  showBestMem();
}

function flip(c) {
  if (lock || c.classList.contains("up") || c.classList.contains("ok")) return;
  c.classList.add("up");
  c.innerHTML = emoImg(c.dataset.e);
  if (!first) { first = c; return; }
  moves++; movesEl.textContent = moves;
  if (first.dataset.e === c.dataset.e) {
    first.classList.replace("up", "ok"); c.classList.replace("up", "ok");
    first = null; found++;
    if (found === IMAGES.length) {
      memMsg.textContent = "Bravo, terminé en " + moves + " coups.";
      const b = getNum("memory-best");
      if (b == null || moves < b) { setNum("memory-best", moves); showBestMem(); memMsg.textContent += " Nouveau record."; }
      burst([1, 2, 5, 6], 24);
    }
  } else {
    lock = true;
    const a = first; first = null;
    setTimeout(() => {
      [a, c].forEach(x => { x.classList.remove("up"); x.textContent = BACK; });
      lock = false;
    }, 800);
  }
}
document.getElementById("memReset").addEventListener("click", newMemory);
newMemory();

/* ============ 2) PÉTALES (images emo1, emo2, emo3 + étoile emo5) ============ */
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
  const rare = Math.random() < 0.12;            // 12 % de chances d'avoir l'étoile bonus
  d.innerHTML = emoImg(rare ? 5 : [1, 2, 3][Math.floor(Math.random() * 3)]);
  d.style.left = Math.random() * Math.max(10, arena.clientWidth - 50) + "px";
  d.style.animationDuration = (2.6 + Math.random() * 2) + "s";
  d.addEventListener("pointerdown", e => {
    if (!running) return;
    score += rare ? 3 : 1;
    scoreEl.textContent = score;
    burst([5], 3, e.clientX, e.clientY);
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
      catchMsg.textContent = "Temps écoulé : " + score + " points.";
      const b = getNum("catch-best") || 0;
      if (score > b) { setNum("catch-best", score); bestCatchEl.textContent = score; catchMsg.textContent += " Nouveau record."; }
      burst([1, 2, 5], 22);
    }
  }, 1000);
}
document.getElementById("catchStart").addEventListener("click", startCatch);

/* ============ 3) QUIZ ANIME ============ */
// q = question, o = réponses, a = numéro de la bonne réponse (0 = la première)
const QUIZ = [
  { q: "Comment s'appelle l'héroïne de Sailor Moon ?", o: ["Usagi Tsukino", "Sakura Kinomoto", "Tohru Honda"], a: 0 },
  { q: "Quel est le nom du gardien de Sakura dans Cardcaptor Sakura ?", o: ["Luna", "Kérobéros (Kero)", "Totoro"], a: 1 },
  { q: "Quel studio a produit « Le Voyage de Chihiro » ?", o: ["Studio Ghibli", "Toei Animation", "Bones"], a: 0 },
  { q: "Comment s'appelle la comète de « Your Name » ?", o: ["Tiamat", "Halley", "Nibiru"], a: 0 },
  { q: "Quel est le métier de Violet Evergarden ?", o: ["Poupée de souvenirs automatiques", "Chasseuse de primes", "Pâtissière"], a: 0 },
  { q: "Comment appelle-t-on la contemplation des fleurs de cerisier au Japon ?", o: ["Hanami", "Ramen", "Origami"], a: 0 }
];
let qi = 0, qScore = 0;
const qEl = document.getElementById("quizQ");
const optsEl = document.getElementById("quizOpts");
const quizMsg = document.getElementById("quizMsg");

function showQuestion() {
  quizMsg.textContent = "";
  if (qi >= QUIZ.length) {
    qEl.textContent = "Quiz terminé.";
    optsEl.innerHTML = "";
    quizMsg.textContent = "Score : " + qScore + " / " + QUIZ.length + (qScore === QUIZ.length ? ", sans faute." : ".");
    burst([1, 5, 12], 20);
    return;
  }
  const cur = QUIZ[qi];
  qEl.textContent = (qi + 1) + "/" + QUIZ.length + " : " + cur.q;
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
      quizMsg.textContent = ok ? "Bonne réponse." : "Pas tout à fait.";
      setTimeout(() => { delete optsEl.dataset.done; qi++; showQuestion(); }, 1100);
    });
    optsEl.appendChild(b);
  });
}
document.getElementById("quizReset").addEventListener("click", () => { qi = 0; qScore = 0; delete optsEl.dataset.done; showQuestion(); });
showQuestion();

spawnStickers([
  { e: 18, x: 3,  y: 8,  s: 50 },
  { e: 1,  x: 87, y: 6,  s: 54 },
  { e: 7,  x: 5,  y: 55, s: 48 },
  { e: 12, x: 88, y: 60, s: 46 },
  { e: 5,  x: 6,  y: 90, s: 40 },
  { e: 4,  x: 86, y: 92, s: 52 }
]);
