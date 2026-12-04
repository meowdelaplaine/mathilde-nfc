/* ==========================================================
   🌸 SCRIPT COMMUN (chargé par toutes les pages)
   ========================================================== */

/* ⚙️ LISTE DES ONGLETS
   archived: true  → l'onglet quitte le menu et va dans « Archives »
   locked: true    → l'onglet est verrouillé (clic = chaînes + secousse)
   Pour DÉBLOQUER l'anniversaire : mets locked: false (ou supprime locked: true) */
const SITE_PAGES = [
  { id: "accueil",    file: "index.html",          label: "Accueil",         emoji: "🌸", desc: "Le point de départ de ton petit univers.",        archived: false },
  { id: "motivation", file: "motivation.html",     label: "Motivation",      emoji: "💪", desc: "Des mots doux et des boosts d'énergie.",           archived: false },
  { id: "book",       file: "book.html",           label: "Book",            emoji: "📖", desc: "Ta bibliothèque : lus, à lire, en physique ou non.", archived: false },
  { id: "jeux",       file: "jeux.html",           label: "Jeux",            emoji: "🎮", desc: "Memory, pétales à attraper, quiz manga.",          archived: false },
  { id: "anniv26",    file: "anniversaire26.html", label: "Anniversaire 26", emoji: "🎂", desc: "Une page rien que pour la fête !",                 archived: false, locked: true },
  { id: "noel2026",   file: "noel2026.html",       label: "Noël 2026",       emoji: "🎄", desc: "Calendrier de l'avent et magie de Noël.",          archived: false },
  { id: "archives",   file: "archives.html",       label: "Archives",        emoji: "📚", desc: "Tous les souvenirs à revisiter.",                  archived: false, fixed: true }
];

(function () {
  "use strict";
  const body = document.body;
  const currentId = body.dataset.page;

  /* ---------- MENU ---------- */
  function buildNav() {
    const nav = document.getElementById("nav");
    if (!nav) return;
    nav.className = "nav";
    nav.innerHTML = SITE_PAGES
      .filter(p => !p.archived || p.fixed)
      .map(p => {
        if (p.locked && p.id !== currentId) {
          return `<a href="#" class="locked" data-locked="1" aria-disabled="true" title="Bientôt disponible">🔒 ${p.label}</a>`;
        }
        return `<a href="${p.file}" class="${p.id === currentId ? "active" : ""}">${p.emoji} ${p.label}</a>`;
      })
      .join("");
  }

  /* ---------- 🔒 ANIMATION CHAÎNES + SECOUSSE ---------- */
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
      '<div class="chains-lock">🔒<span>Pas encore, patience…</span></div>';
    body.appendChild(o);

    // L'écran bouge au moment où les chaînes s'abattent
    setTimeout(() => body.classList.add("shake"), 250);
    setTimeout(() => body.classList.remove("shake"), 1000);

    // Petite vibration sur téléphone (si supporté)
    try { if (navigator.vibrate) navigator.vibrate([90, 50, 90]); } catch (e) {}

    setTimeout(() => { o.remove(); lockBusy = false; }, 2100);
  };

  // Un seul écouteur pour tous les éléments verrouillés (menu + cartes d'accueil)
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-locked]");
    if (!t) return;
    e.preventDefault();
    window.lockedClick();
  });

  /* ---------- PÉTALES ---------- */
  function petals() {
    const list = (body.dataset.fall || "🌸,🌷,🌺,✨").split(",");
    const count = window.innerWidth < 600 ? 9 : 16;
    for (let i = 0; i < count; i++) {
      const p = document.createElement("div");
      p.className = "petal";
      p.textContent = list[Math.floor(Math.random() * list.length)];
      p.style.left = Math.random() * 100 + "vw";
      p.style.fontSize = 14 + Math.random() * 18 + "px";
      p.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
      p.style.animationDuration = 9 + Math.random() * 10 + "s";
      p.style.animationDelay = -Math.random() * 18 + "s";
      body.appendChild(p);
    }
  }

  /* ---------- ÉTINCELLES ---------- */
  function sparkles() {
    const hero = document.querySelector(".hero");
    if (!hero) return;
    const marks = ["✦", "✧", "★", "✿"];
    for (let i = 0; i < 14; i++) {
      const s = document.createElement("span");
      s.className = "sparkle";
      s.textContent = marks[i % marks.length];
      s.style.left = Math.random() * 96 + "%";
      s.style.top = Math.random() * 90 + "%";
      s.style.fontSize = 12 + Math.random() * 20 + "px";
      s.style.animationDelay = -Math.random() * 3 + "s";
      hero.appendChild(s);
    }
  }

  /* ---------- EXPLOSION D'EMOJIS ---------- */
  window.burst = function (emojis, n, x, y) {
    emojis = emojis || ["🌸", "💖", "✨", "🎀"];
    n = n || 14;
    x = x == null ? window.innerWidth / 2 : x;
    y = y == null ? window.innerHeight / 2 : y;
    for (let i = 0; i < n; i++) {
      const el = document.createElement("span");
      el.className = "pop";
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.left = x + "px";
      el.style.top = y + "px";
      el.style.fontSize = 18 + Math.random() * 18 + "px";
      const a = Math.random() * Math.PI * 2;
      const d = 80 + Math.random() * 160;
      el.style.setProperty("--tx", Math.cos(a) * d + "px");
      el.style.setProperty("--ty", Math.sin(a) * d + "px");
      el.style.setProperty("--r", Math.random() * 360 - 180 + "deg");
      body.appendChild(el);
      setTimeout(() => el.remove(), 1400);
    }
  };

  /* ---------- DÉPLACEMENT (souris + tactile) ---------- */
  let zTop = 30;
  function makeDraggable(el, onSave) {
    let sx, sy, sl, st, active = false;
    el.addEventListener("pointerdown", e => {
      active = true;
      el.setPointerCapture(e.pointerId);
      sx = e.clientX; sy = e.clientY;
      sl = el.offsetLeft; st = el.offsetTop;
      el.classList.add("dragging");
      el.style.zIndex = ++zTop;
      e.preventDefault();
    });
    el.addEventListener("pointermove", e => {
      if (!active) return;
      const p = el.offsetParent || document.body;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      const l = Math.max(0, Math.min(sl + dx, p.clientWidth - el.offsetWidth));
      const t = Math.max(0, Math.min(st + dy, p.clientHeight - el.offsetHeight));
      el.style.left = l + "px";
      el.style.top = t + "px";
    });
    const end = () => {
      if (!active) return;
      active = false;
      el.classList.remove("dragging");
      const p = el.offsetParent || document.body;
      el.style.left = (el.offsetLeft / p.clientWidth * 100) + "%";
      el.style.top = (el.offsetTop / p.clientHeight * 100) + "%";
      if (onSave) onSave(el.style.left, el.style.top);
    };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
    el.addEventListener("dblclick", e => window.burst(["💖", "✨", "🌸"], 8, e.clientX, e.clientY));
  }
  window.makeDraggable = makeDraggable;

  window.spawnStickers = function (list) {
    const stage = document.getElementById("stage");
    if (!stage) return;
    list.forEach((it, i) => {
      const key = "pos:" + currentId + ":" + i;
      let saved = null;
      try { saved = JSON.parse(localStorage.getItem(key)); } catch (e) {}
      const el = document.createElement("div");
      el.className = "sticker" + (it.cls ? " " + it.cls : "");
      if (it.html) el.innerHTML = it.html; else el.textContent = it.c;
      el.style.left = saved ? saved.l : it.x + "%";
      el.style.top = saved ? saved.t : it.y + "%";
      el.style.fontSize = (it.s || 44) + "px";
      stage.appendChild(el);
      makeDraggable(el, (l, t) => {
        try { localStorage.setItem(key, JSON.stringify({ l, t })); } catch (e) {}
      });
    });
  };

  window.polaroid = function (src, caption) {
    const id = "ph" + Math.random().toString(36).slice(2, 7);
    setTimeout(() => {
      const img = document.getElementById(id);
      if (img) img.onerror = () => { img.outerHTML = '<div class="ph">📷</div>'; };
      if (img && img.complete && img.naturalWidth === 0) img.onerror();
    }, 50);
    return `<div class="polaroid"><img id="${id}" src="${src}" alt=""><small>${caption || ""}</small></div>`;
  };

  /* ---------- PIED DE PAGE ---------- */
  function footer() {
    const f = document.createElement("footer");
    f.className = "footer";
    f.innerHTML = 'Fait avec 💗 et beaucoup de fleurs ✿<br>' +
      '<button class="btn small alt" type="button" id="resetStickers">↺ Remettre les stickers à leur place</button>';
    body.appendChild(f);
    document.getElementById("resetStickers").addEventListener("click", () => {
      Object.keys(localStorage).filter(k => k.startsWith("pos:" + currentId + ":"))
        .forEach(k => localStorage.removeItem(k));
      location.reload();
    });
  }

  buildNav();
  petals();
  sparkles();
  footer();
})();
