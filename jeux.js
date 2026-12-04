/* JEUX : Memory, Pétales, Quiz anime
   Un record ou un sans-faute fait apparaître le Roi du terrain (emo58). */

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
function king(text) { popBanner(58, text); }

/* ============ 1) MEMORY : 8 paires (numéros emoN) ============ */
// tanjiro, maomao, rengoku, naruto, bokuto, papillon, fleur de cerisier, livre
const IMAGES = [8, 28, 44, 45, 61, 22, 12, 4];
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
      if (b == null || moves < b) {
        setNum("memory-best", moves); showBestMem();
        memMsg.textContent += " Nouveau record.";
        king("Roi du terrain !");
      }
      burst([1, 23, 25, 12], 24);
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

/* ============ 2) PÉTALES : fleurs (12, 13, 14) et feuilles (15, 16), étoile = emo25 ============ */
const FALLING = [12, 13, 14, 15, 16];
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
  d.innerHTML = emoImg(rare ? 25 : FALLING[Math.floor(Math.random() * FALLING.length)]);
  d.style.left = Math.random() * Math.max(10, arena.clientWidth - 56) + "px";
  d.style.animationDuration = (2.6 + Math.random() * 2) + "s";
  d.addEventListener("pointerdown", e => {
    if (!running) return;
    score += rare ? 3 : 1;
    scoreEl.textContent = score;
    burst([25], 3, e.clientX, e.clientY);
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
      if (score > b) {
        setNum("catch-best", score); bestCatchEl.textContent = score;
        catchMsg.textContent += " Nouveau record.";
        if (score > 0) king("Roi du terrain !");
      }
      burst([12, 13, 25], 22);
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
    const perfect = qScore === QUIZ.length;
    quizMsg.textContent = "Score : " + qScore + " / " + QUIZ.length + (perfect ? ", sans faute." : ".");
    burst([1, 25, 12], 20);
    if (perfect) king("Sans faute !");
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
  { e: 3,  x: 2,  y: 8,  s: 56 },
  { e: 38, x: 87, y: 6,  s: 56 },
  { e: 39, x: 3,  y: 50, s: 56 },
  { e: 41, x: 87, y: 58, s: 56 },
  { e: 9,  x: 3,  y: 86, s: 56 },
  { e: 14, x: 88, y: 90, s: 48 }
]);
