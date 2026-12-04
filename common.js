/* ==========================================================
   SCRIPT COMMUN (chargé par toutes les pages)
   ========================================================== */

/* ----------------------------------------------------------
   IMAGES : dossier "images", fichiers emo1.png ... emo62.png
   Si tu utilises un autre format (ex. webp), change EMO_EXT.
   ---------------------------------------------------------- */
const EMO_DIR = "images/";
const EMO_EXT = "png";

/* Taille des décors : multiplie le "s:" de tous les spawnStickers (augmente pour des images plus grandes) */
const STICKER_SCALE = 1.8;

/* ----------------------------------------------------------
   LISTE DES ONGLETS
   icon: numéro de l'image affichée dans le menu
   archived: true -> l'onglet quitte le menu et va dans « Archives »
   locked: true   -> l'onglet est verrouillé (clic = chaînes + secousse)
   Pour DÉBLOQUER l'anniversaire : supprime  locked: true
   ---------------------------------------------------------- */
const SITE_PAGES = [
  { id: "accueil",    file: "index.html",          label: "Accueil",         icon: 12, ep: "第一話", kanji: "花", desc: "Le point de départ du jardin.",               archived: false },
  { id: "motivation", file: "motivation.html",     label: "Motivation",      icon: 25, ep: "第二話", kanji: "光", desc: "Des mots justes pour les jours qui pèsent.",  archived: false },
  { id: "book",       file: "book.html",           label: "Book",            icon: 4,  ep: "第三話", kanji: "本", desc: "Lus, à lire, en physique ou non.",           archived: false },
  { id: "jeux",       file: "jeux.html",           label: "Jeux",            icon: 3,  ep: "第四話", kanji: "遊", desc: "Memory, pétales et quiz anime.",             archived: false },
  { id: "anniv26",    file: "anniversaire26.html", label: "Anniversaire 26", icon: 10, ep: "第五話", kanji: "祝", desc: "Un épisode spécial, rien que pour la fête.", archived: false, locked: true },
  { id: "noel2026",   file: "noel2026.html",       label: "Noël 2026",       icon: 11, ep: "第六話", kanji: "雪", desc: "Calendrier de l'avent et magie hivernale.",  archived: false },
  { id: "archives",   file: "archives.html",       label: "Archives",        icon: 6,  ep: "第七話", kanji: "記", desc: "Les épisodes précédents, à revisiter.",      archived: false, fixed: true }
];

/* ----------------------------------------------------------
   RÉGLAGES DES INTERACTIONS (numéros = emoN)
   La page d'accueil affiche 4 personnages maximum à la fois (2 à gauche, 2 à droite),
   par « scènes » (voir SCENES dans index.js). Les personnages qui interagissent
   ensemble sont toujours dans la même scène.
   ---------------------------------------------------------- */
const FX = {
  /* toucher 3 fois (au total) un de ces personnages -> emo2 (volley) te vole en pleine figure */
  volleyTaps: [51, 52, 54, 55, 56, 57, 59],
  volleyNeeded: 3,

  /* trop bouger ces personnages -> emo50 (shuriken) te vole en pleine figure
     shurikenDistance = distance totale (en pixels) avant le lancer */
  shurikenSet: [45, 46, 47, 48, 49],
  shurikenDistance: 1000,

  /* faire se toucher emo28 et emo31 -> emo26 et emo30 apparaissent puis disparaissent */
  meet: [28, 31],
  meetShow: [26, 30],

  /* visiteurs surprise : arrivent avec leur effet et disparaissent quand on touche 3 fois leur "killer"
     fx : "water" = larmes, "slime" = gel vert, "hearts" = coeurs (emo1) */
  killNeeded: 3,
  intruders: {
    42: { killer: 44, fx: "water" },
    43: { killer: 34, fx: "slime" },
    60: { killer: 61, fx: "hearts" },
    62: { killer: 53, fx: "hearts" }
  },

  charSize: 150,       // taille des personnages de la page d'accueil (en pixels)
  idleMs: 25000,       // la scène change toute seule après ce délai sans toucher un personnage
  afterDoneMs: 5000,   // délai avant de changer de scène une fois la surprise terminée

  /* emplacements sur les côtés : L = gauche, R = droite, y = hauteur en % de la page */
  slots: [{ side: "L", y: 4 }, { side: "R", y: 4 }, { side: "L", y: 52 }, { side: "R", y: 52 }]
};

function emoSrc(n) { return EMO_DIR + "emo" + n + "." + EMO_EXT; }

/* Balise <img> d'une image. quiet = true : si l'image manque, on la cache.
   Sinon un petit cercle pointillé "emoN" s'affiche (pratique pour voir ce qui manque). */
function emoImg(n, cls, quiet) {
  const onerr = quiet ? "this.style.display='none'" : "emoMissing(this," + n + ")";
  return '<img class="emo' + (cls ? " " + cls : "") + '" src="' + emoSrc(n) + '" alt="" draggable="false" onerror="' + onerr + '">';
}
function emoMissing(img, n) {
  const s = document.createElement("span");
  s.className = "emo-missing";
  s.textContent = "emo" + n;
  img.replaceWith(s);
}

(function () {
  "use strict";
  const body = document.body;
  const currentId = body.dataset.page;
  const fxState = { volley: 0, dist: 0, meetArmed: true, present: {}, dragging: 0 };
  let fxDone = function () {};   // remplacés par le moteur de scènes (runScenes)
  let fxBump = function () {};

  function shake(ms) {
    body.classList.add("shake");
    setTimeout(() => body.classList.remove("shake"), ms || 700);
  }
  function vibrate(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }

  /* ---------- MENU ---------- */
  function buildNav() {
    const nav = document.getElementById("nav");
    if (!nav) return;
    nav.className = "nav";
    nav.innerHTML = SITE_PAGES
      .filter(p => !p.archived || p.fixed)
      .map(p => {
        const ico = p.icon ? emoImg(p.icon, "nav-ico", true) : "";
        if (p.locked && p.id !== currentId) {
          return '<a href="#" class="locked" data-locked="1" aria-disabled="true" title="Bientôt disponible">' + ico + p.label + "</a>";
        }
        return '<a href="' + p.file + '" class="' + (p.id === currentId ? "active" : "") + '">' + ico + p.label + "</a>";
      })
      .join("");
  }

  /* ---------- ANIMATION CHAÎNES + SECOUSSE (cadenas = emo21) ---------- */
  let lockBusy = false;
  window.lockedClick = function () {
    if (lockBusy) return;
    lockBusy = true;
    const o = document.createElement("div");
    o.className = "chains";
    o.innerHTML =
      '<div class="chain" style="--a:-24deg;--y:-70px;--from:-130vw"></div>' +
      '<div class="chain" style="--a:24deg;--y:70px;--from:130vw"></div>' +
      '<div class="chain" style="--a:0deg;--y:0px;--from:-130vw"></div>' +
      '<div class="chains-lock">' + emoImg(21, "", true) + "<span>Pas encore, patience…</span></div>";
    body.appendChild(o);
    setTimeout(() => shake(750), 250);
    vibrate([90, 50, 90]);
    setTimeout(() => { o.remove(); lockBusy = false; }, 2100);
  };
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-locked]");
    if (!t) return;
    e.preventDefault();
    window.lockedClick();
  });

  /* ---------- FLOCONS QUI TOMBENT : uniquement sur la page Noël (flocons = emo7) ---------- */
  function petals() {
    if (currentId !== "noel2026") return;
    const count = window.innerWidth < 600 ? 12 : 22;
    for (let i = 0; i < count; i++) {
      const p = document.createElement("div");
      p.className = "petal";
      p.innerHTML = emoImg(7, "", true);
      p.firstChild.style.width = 28 + Math.random() * 28 + "px";
      p.style.left = Math.random() * 100 + "vw";
      p.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
      p.style.animationDuration = 10 + Math.random() * 10 + "s";
      p.style.animationDelay = -Math.random() * 20 + "s";
      body.appendChild(p);
    }
  }

  /* ---------- POUSSIÈRE DORÉE DANS LA COUVERTURE (pur CSS) ---------- */
  function dust() {
    const hero = document.querySelector(".hero");
    if (!hero) return;
    for (let i = 0; i < 18; i++) {
      const s = document.createElement("span");
      s.className = "dust";
      const sz = 2 + Math.random() * 3;
      s.style.width = s.style.height = sz + "px";
      s.style.left = Math.random() * 98 + "%";
      s.style.top = Math.random() * 94 + "%";
      s.style.animationDelay = -Math.random() * 3 + "s";
      s.style.animationDuration = 2.5 + Math.random() * 3 + "s";
      hero.appendChild(s);
    }
  }

  /* ---------- EXPLOSION D'IMAGES : burst([1,25,23], 12, x, y) ---------- */
  window.burst = function (ids, n, x, y) {
    ids = ids || [1, 23, 25, 12];
    n = n || 12;
    x = x == null ? window.innerWidth / 2 : x;
    y = y == null ? window.innerHeight / 2 : y;
    for (let i = 0; i < n; i++) {
      const el = document.createElement("span");
      el.className = "pop";
      el.innerHTML = emoImg(ids[Math.floor(Math.random() * ids.length)], "", true);
      el.firstChild.style.width = 30 + Math.random() * 26 + "px";
      el.style.left = x + "px";
      el.style.top = y + "px";
      const a = Math.random() * Math.PI * 2;
      const d = 80 + Math.random() * 160;
      el.style.setProperty("--tx", Math.cos(a) * d + "px");
      el.style.setProperty("--ty", Math.sin(a) * d + "px");
      el.style.setProperty("--r", Math.random() * 360 - 180 + "deg");
      body.appendChild(el);
      setTimeout(() => el.remove(), 1400);
    }
  };

  /* ---------- IMPACT SUR L'ÉCRAN : hitScreen(2, "ball") ou hitScreen(50, "stick") ---------- */
  let hitLock = false;
  window.hitScreen = function (n, kind) {
    if (hitLock) return;
    hitLock = true;
    const ball = kind === "ball";
    const o = document.createElement("div");
    o.className = "hit " + (ball ? "hit-ball" : "hit-stick");
    o.innerHTML = '<div class="hit-flash"></div>' + emoImg(n, "hit-obj", true) +
      '<div class="hit-word">' + (ball ? "ドン！" : "シュッ！") + "</div>";
    body.appendChild(o);
    setTimeout(() => { shake(750); vibrate([120, 40, 80]); }, ball ? 650 : 560);
    setTimeout(() => { o.remove(); hitLock = false; }, ball ? 1900 : 2500);
  };

  /* ---------- BALLONS QUI MONTENT (emo20) ; toucher un ballon l'éclate ---------- */
  window.floatBalloons = function (n) {
    n = n || 8;
    for (let i = 0; i < n; i++) {
      const b = document.createElement("span");
      b.className = "balloon";
      b.innerHTML = emoImg(20, "", true);
      b.style.left = 2 + Math.random() * 84 + "vw";
      b.style.width = 90 + Math.random() * 50 + "px";
      b.style.setProperty("--sw", (Math.random() * 60 - 30) + "px");
      b.style.animationDuration = 7 + Math.random() * 5 + "s";
      b.style.animationDelay = i * 0.3 + "s";
      b.addEventListener("click", e => { window.burst([25, 1, 23], 6, e.clientX, e.clientY); b.remove(); });
      b.addEventListener("animationend", () => b.remove());
      body.appendChild(b);
    }
  };

  /* ---------- BANDEAU AU CENTRE : popBanner(58, "Roi du terrain") ---------- */
  window.popBanner = function (n, text) {
    const b = document.createElement("div");
    b.className = "banner";
    b.innerHTML = emoImg(n, "", true) + "<span>" + text + "</span>";
    body.appendChild(b);
    setTimeout(() => b.remove(), 2700);
  };

  /* ==========================================================
     MOTEUR D'INTERACTIONS
     ========================================================== */
  function fxHint(t) {
    const h = document.getElementById("fxHint");
    if (h) h.textContent = t;
  }

  function wiggle(el) {
    const c = el.firstElementChild;
    if (c && c.animate) {
      c.animate([
        { transform: "rotate(0)" },
        { transform: "rotate(-14deg) scale(1.12)" },
        { transform: "rotate(10deg) scale(1.06)" },
        { transform: "rotate(0)" }
      ], { duration: 380 });
    }
  }

  function shrink(r, k) {
    const w = r.width * k, h = r.height * k;
    return { left: r.left + w, right: r.right - w, top: r.top + h, bottom: r.bottom - h };
  }
  function overlap(a, b) {
    return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  }

  /* emo28 et emo31 se touchent -> emo26 et emo30 apparaissent puis disparaissent */
  function fxMeet() {
    const a = document.querySelector('.sticker[data-e="' + FX.meet[0] + '"]');
    const b = document.querySelector('.sticker[data-e="' + FX.meet[1] + '"]');
    if (!a || !b) return;
    const touching = overlap(shrink(a.getBoundingClientRect(), 0.2), shrink(b.getBoundingClientRect(), 0.2));
    if (!touching) { fxState.meetArmed = true; return; }
    if (!fxState.meetArmed) return;
    fxState.meetArmed = false;

    const box = a.offsetParent;
    if (!box) return;
    const mx = ((a.offsetLeft + a.offsetWidth / 2) + (b.offsetLeft + b.offsetWidth / 2)) / 2;
    const my = Math.min(a.offsetTop, b.offsetTop);
    FX.meetShow.forEach((n, i) => {
      const p = document.createElement("div");
      p.className = "meet-pop";
      p.innerHTML = emoImg(n, "", true);
      box.appendChild(p);
      const w = p.offsetWidth || 120;
      const left = Math.max(0, Math.min(mx + (i === 0 ? -w - 6 : 6), box.clientWidth - w));
      p.style.left = left + "px";
      p.style.top = Math.max(0, my - w * 1.05) + "px";
      setTimeout(() => p.remove(), 3200);
    });
    const r = a.getBoundingClientRect();
    window.burst([1, 23], 6, r.left + r.width / 2, r.top);
    fxDone();
  }

  /* un personnage est touché (sans être déplacé) */
  function fxTap(n, el) {
    wiggle(el);
    if (FX.volleyTaps.includes(n)) {
      fxState.volley++;
      if (fxState.volley >= FX.volleyNeeded) {
        fxState.volley = 0;
        window.hitScreen(2, "ball");
        fxDone();
      }
    }
    Object.keys(fxState.present).forEach(id => {
      const cfg = FX.intruders[id];
      const p = fxState.present[id];
      if (!cfg || !p || cfg.killer !== n) return;
      p.taps++;
      showTapCount(el, p.taps + "/" + FX.killNeeded);
      if (p.taps >= FX.killNeeded) removeIntruder(id);
    });
  }

  /* un personnage est déplacé (d = pixels parcourus) */
  function fxDrag(n, d) {
    if (FX.shurikenSet.includes(n)) {
      fxState.dist += d;
      if (fxState.dist >= FX.shurikenDistance) {
        fxState.dist = 0;
        window.hitScreen(50, "stick");
        fxDone();
      }
    }
  }

  function showTapCount(el, txt) {
    const box = el.offsetParent;
    if (!box) return;
    const t = document.createElement("span");
    t.className = "tapcount";
    t.textContent = txt;
    t.style.left = el.offsetLeft + "px";
    t.style.top = Math.max(0, el.offsetTop - 24) + "px";
    box.appendChild(t);
    setTimeout(() => t.remove(), 950);
  }

  /* place un élément sur le côté gauche (L) ou droit (R) de la page */
  function placeSlot(el, slot, box) {
    const w = el.offsetWidth || 100;
    const edge = window.innerWidth < 600 ? -6 : 10;
    const left = slot.side === "L" ? edge : box.clientWidth - w - edge;
    el.style.left = (left / box.clientWidth * 100) + "%";
    el.style.top = slot.y + "%";
  }

  /* visiteur surprise (emo42, 43, 60, 62) : arrive avec son effet, non déplaçable */
  function spawnIntruder(id, slot, box) {
    const cfg = FX.intruders[id];
    const el = document.createElement("div");
    el.className = "intruder";
    el.style.setProperty("--s", FX.charSize + "px");
    const timers = [];

    if (cfg.fx === "water") {
      el.innerHTML = '<div class="puddle"></div>' + emoImg(id, "", true);
      timers.push(setInterval(() => {
        const t = document.createElement("i");
        t.className = "tear";
        t.style.left = (Math.random() < 0.5 ? 30 : 62) + "%";
        el.appendChild(t);
        t.addEventListener("animationend", () => t.remove());
      }, 260));
    } else if (cfg.fx === "slime") {
      el.innerHTML = '<div class="slime-blob"></div>' + emoImg(id, "", true) +
        '<div class="slime-cap">' +
        '<i style="left:8%;--h:56px;--d:2.2s"></i><i style="left:30%;--h:36px;--d:1.8s"></i>' +
        '<i style="left:52%;--h:66px;--d:2.6s"></i><i style="left:74%;--h:42px;--d:2s"></i></div>';
    } else {
      el.innerHTML = emoImg(id, "", true);
      timers.push(setInterval(() => {
        const h = document.createElement("span");
        h.className = "fx-heart";
        h.style.left = 10 + Math.random() * 75 + "%";
        h.style.animationDuration = 1.6 + Math.random() * 1.2 + "s";
        h.innerHTML = emoImg(1, "", true);
        h.firstChild.style.width = 26 + Math.random() * 20 + "px";
        el.appendChild(h);
        h.addEventListener("animationend", () => h.remove());
      }, 420));
    }
    box.appendChild(el);
    placeSlot(el, slot, box);
    fxState.present[id] = { el: el, timers: timers, taps: 0 };
  }

  function removeIntruder(id, silent) {
    const p = fxState.present[id];
    if (!p) return;
    p.timers.forEach(clearInterval);
    p.el.classList.add("leaving");
    if (!silent) {
      const r = p.el.getBoundingClientRect();
      window.burst([25, 1], 12, r.left + r.width / 2, r.top + r.height / 2);
    }
    setTimeout(() => p.el.remove(), 450);
    delete fxState.present[id];
    if (!silent) {
      fxHint("Ouf, le calme est revenu.");
      fxDone();
    }
  }

  /* ---------- DÉPLACEMENT (souris + tactile) ---------- */
  let zTop = 30;
  function makeDraggable(el, onSave) {
    const n = parseInt(el.dataset.e, 10) || 0;
    let sx, sy, sl, st, lx, ly, moved = 0, active = false;
    el.addEventListener("pointerdown", e => {
      active = true; moved = 0;
      fxState.dragging++;
      fxBump();
      el.setPointerCapture(e.pointerId);
      sx = lx = e.clientX; sy = ly = e.clientY;
      sl = el.offsetLeft; st = el.offsetTop;
      el.classList.add("dragging");
      el.style.zIndex = ++zTop;
      e.preventDefault();
    });
    el.addEventListener("pointermove", e => {
      if (!active) return;
      const step = Math.hypot(e.clientX - lx, e.clientY - ly);
      moved += step; lx = e.clientX; ly = e.clientY;
      const p = el.offsetParent || document.body;
      const l = Math.max(0, Math.min(sl + e.clientX - sx, p.clientWidth - el.offsetWidth));
      const t = Math.max(0, Math.min(st + e.clientY - sy, p.clientHeight - el.offsetHeight));
      el.style.left = l + "px";
      el.style.top = t + "px";
      if (n && moved > 6) { fxDrag(n, step); if (FX.meet.includes(n)) fxMeet(); }
    });
    const end = ok => {
      if (!active) return;
      active = false;
      fxState.dragging = Math.max(0, fxState.dragging - 1);
      el.classList.remove("dragging");
      const p = el.offsetParent || document.body;
      el.style.left = (el.offsetLeft / p.clientWidth * 100) + "%";
      el.style.top = (el.offsetTop / p.clientHeight * 100) + "%";
      if (onSave) onSave(el.style.left, el.style.top);
      if (ok && moved <= 6 && n) fxTap(n, el);
      else if (n && FX.meet.includes(n)) fxMeet();
    };
    el.addEventListener("pointerup", () => end(true));
    el.addEventListener("pointercancel", () => end(false));
  }
  window.makeDraggable = makeDraggable;

  /* crée un décor déplaçable (key = clé de sauvegarde de la position, ou null) */
  function createSticker(box, it, key) {
    let saved = null;
    if (key) { try { saved = JSON.parse(localStorage.getItem(key)); } catch (e) {} }
    const el = document.createElement("div");
    el.className = "sticker";
    if (it.e) el.dataset.e = it.e;
    el.innerHTML = it.html ? it.html : emoImg(it.e, "", true);
    el.style.setProperty("--s", ((it.raw ? 1 : STICKER_SCALE) * (it.s || 54)) + "px");
    if (saved) { el.style.left = saved.l; el.style.top = saved.t; }
    else {
      if (it.x != null) el.style.left = it.x + "%";
      if (it.y != null) el.style.top = it.y + "%";
    }
    box.appendChild(el);
    makeDraggable(el, key ? (l, t) => {
      try { localStorage.setItem(key, JSON.stringify({ l: l, t: t })); } catch (e) {}
    } : null);
    return el;
  }

  /* ----------------------------------------------------------
     spawnStickers([...], "idDuConteneur") : décors déplaçables
       { e: 12, x: 5, y: 20, s: 54 }  e = numéro d'image (emoN), x/y = position en %, s = largeur de base en px
       { html: polaroid("images/photo1.jpg", "Légende"), x: 5, y: 20 }  pour une photo
     Sans 2e argument, les images sont placées dans toute la page (#stage).
     ---------------------------------------------------------- */
  window.spawnStickers = function (list, containerId) {
    const cid = containerId || "stage";
    const box = document.getElementById(cid);
    if (!box) return;
    list.forEach((it, i) => {
      createSticker(box, it, "pos3:" + currentId + ":" + cid + ":" + i + ":" + (it.e || "p"));
    });
  };

  /* ----------------------------------------------------------
     runScenes(SCENES) : page d'accueil. Affiche 4 personnages maximum sur les côtés,
     scène après scène. Une scène = { chars: [ids], hint: "texte" }
     ou { pick: [ids], n: 4, hint: "texte" } (n personnages tirés au hasard dans la liste).
     ---------------------------------------------------------- */
  window.runScenes = function (scenes, boxId) {
    const box = document.getElementById(boxId || "stage");
    if (!box || !scenes.length) return;
    let order = [], pos = -1, last = -1, timer = null, spawnT = null;
    const els = [];

    function shuffle(a) {
      a = a.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    }

    function clear() {
      clearTimeout(spawnT);
      Object.keys(fxState.present).forEach(id => removeIntruder(id, true));
      els.splice(0).forEach(el => {
        el.removeAttribute("data-e");
        el.classList.add("scene-out");
        setTimeout(() => el.remove(), 380);
      });
      box.querySelectorAll(".meet-pop,.tapcount").forEach(n => n.remove());
      fxState.volley = 0; fxState.dist = 0; fxState.meetArmed = true; fxState.dragging = 0;
    }

    function spawn(i) {
      const sc = scenes[i];
      const ids = sc.chars ? sc.chars.slice(0, 4) : shuffle(sc.pick).slice(0, Math.min(4, sc.n || 4));
      ids.forEach((id, k) => {
        const slot = FX.slots[k];
        if (FX.intruders[id]) { spawnIntruder(id, slot, box); }
        else {
          const el = createSticker(box, { e: id, s: FX.charSize, raw: true }, null);
          el.classList.add("scene-char");
          placeSlot(el, slot, box);
          els.push(el);
        }
      });
      fxHint(sc.hint || "");
      fxBump();
    }

    function show(i, instant) {
      last = i;
      clear();
      fxHint("");
      if (instant) spawn(i); else spawnT = setTimeout(() => spawn(i), 400);
    }

    function pick() {
      pos++;
      if (pos >= order.length) { order = shuffle(scenes.map((_, i) => i)); pos = 0; }
      return order[pos];
    }

    function next(instant) {
      clearTimeout(timer);
      if (fxState.dragging > 0) { timer = setTimeout(next, 3000); return; }
      let i = pick();
      if (i === last && scenes.length > 1) i = pick();   // jamais deux fois la même scène de suite
      show(i, instant === true);
    }

    fxBump = function () { clearTimeout(timer); timer = setTimeout(next, FX.idleMs); };
    fxDone = function () { clearTimeout(timer); timer = setTimeout(next, FX.afterDoneMs); };

    const more = document.getElementById("moreChars");
    if (more) more.addEventListener("click", () => next());
    window.fxScenes = { show: i => show(i), next: next };

    next(true);
  };

  /* Photo encadrée (cadre "Photo" si l'image n'existe pas encore) */
  window.polaroid = function (src, caption) {
    const id = "ph" + Math.random().toString(36).slice(2, 7);
    setTimeout(() => {
      const img = document.getElementById(id);
      if (!img) return;
      img.onerror = () => { img.outerHTML = '<div class="ph">Photo</div>'; };
      if (img.complete && img.naturalWidth === 0) img.onerror();
    }, 50);
    return '<div class="polaroid"><img id="' + id + '" src="' + src + '" alt=""><small>' + (caption || "") + "</small></div>";
  };

  /* ---------- PIED DE PAGE ---------- */
  function footer() {
    const f = document.createElement("footer");
    f.className = "footer";
    f.innerHTML = '<span class="tsuzuku">つづく</span>À suivre…<br>' +
      '<button class="btn small alt" type="button" id="resetStickers">Remettre les décors en place</button>';
    body.appendChild(f);
    document.getElementById("resetStickers").addEventListener("click", () => {
      Object.keys(localStorage).filter(k => k.startsWith("pos3:" + currentId + ":"))
        .forEach(k => localStorage.removeItem(k));
      location.reload();
    });
  }

  buildNav();
  petals();
  dust();
  footer();
})();
