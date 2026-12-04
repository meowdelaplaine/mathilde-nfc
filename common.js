/* ==========================================================
   SCRIPT COMMUN (chargé par toutes les pages)
   ========================================================== */

/* ----------------------------------------------------------
   IMAGES À LA PLACE DES EMOJIS
   Tes images sont dans le dossier "images" et s'appellent
   emo1.png, emo2.png ... emo18.png (PNG à fond transparent).
   Si tu utilises un autre format (ex. webp), change EMO_EXT.
   ---------------------------------------------------------- */
const EMO_DIR = "images/";
const EMO_EXT = "png";

/* ----------------------------------------------------------
   LISTE DES ONGLETS
   archived: true -> l'onglet quitte le menu et va dans « Archives »
   locked: true   -> l'onglet est verrouillé (clic = chaînes + secousse)
   Pour DÉBLOQUER l'anniversaire : supprime  locked: true
   ---------------------------------------------------------- */
const SITE_PAGES = [
  { id: "accueil",    file: "index.html",          label: "Accueil",         ep: "第一話", kanji: "花", desc: "Le point de départ du jardin.",                  archived: false },
  { id: "motivation", file: "motivation.html",     label: "Motivation",      ep: "第二話", kanji: "光", desc: "Des mots justes pour les jours qui pèsent.",     archived: false },
  { id: "book",       file: "book.html",           label: "Book",            ep: "第三話", kanji: "本", desc: "Lus, à lire, en physique ou non.",              archived: false },
  { id: "jeux",       file: "jeux.html",           label: "Jeux",            ep: "第四話", kanji: "遊", desc: "Memory, pétales et quiz anime.",                archived: false },
  { id: "anniv26",    file: "anniversaire26.html", label: "Anniversaire 26", ep: "第五話", kanji: "祝", desc: "Un épisode spécial, rien que pour la fête.",    archived: false, locked: true },
  { id: "noel2026",   file: "noel2026.html",       label: "Noël 2026",       ep: "第六話", kanji: "雪", desc: "Calendrier de l'avent et magie hivernale.",     archived: false },
  { id: "archives",   file: "archives.html",       label: "Archives",        ep: "第七話", kanji: "記", desc: "Les épisodes précédents, à revisiter.",         archived: false, fixed: true }
];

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

  /* ---------- MENU ---------- */
  function buildNav() {
    const nav = document.getElementById("nav");
    if (!nav) return;
    nav.className = "nav";
    nav.innerHTML = SITE_PAGES
      .filter(p => !p.archived || p.fixed)
      .map(p => {
        if (p.locked && p.id !== currentId) {
          return '<a href="#" class="locked" data-locked="1" aria-disabled="true" title="Bientôt disponible">' +
            emoImg(10, "", true) + p.label + "</a>";
        }
        return '<a href="' + p.file + '" class="' + (p.id === currentId ? "active" : "") + '">' + p.label + "</a>";
      })
      .join("");
  }

  /* ---------- ANIMATION CHAÎNES + SECOUSSE ---------- */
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
      '<div class="chains-lock">' + emoImg(10, "", true) + "<span>Pas encore, patience…</span></div>";
    body.appendChild(o);
    setTimeout(() => body.classList.add("shake"), 250);
    setTimeout(() => body.classList.remove("shake"), 1000);
    try { if (navigator.vibrate) navigator.vibrate([90, 50, 90]); } catch (e) {}
    setTimeout(() => { o.remove(); lockBusy = false; }, 2100);
  };
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-locked]");
    if (!t) return;
    e.preventDefault();
    window.lockedClick();
  });

  /* ---------- PÉTALES QUI TOMBENT (data-fall="1,2,3" = numéros d'images) ---------- */
  function petals() {
    const ids = (body.dataset.fall || "1,2,3").split(",").map(s => parseInt(s, 10)).filter(n => n > 0);
    if (!ids.length) return;
    const count = window.innerWidth < 600 ? 8 : 14;
    for (let i = 0; i < count; i++) {
      const p = document.createElement("div");
      p.className = "petal";
      p.innerHTML = emoImg(ids[Math.floor(Math.random() * ids.length)], "", true);
      p.firstChild.style.width = 16 + Math.random() * 16 + "px";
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

  /* ---------- EXPLOSION D'IMAGES : burst([1,5,6], 12, x, y) ---------- */
  window.burst = function (ids, n, x, y) {
    ids = ids || [1, 5, 6, 2];
    n = n || 12;
    x = x == null ? window.innerWidth / 2 : x;
    y = y == null ? window.innerHeight / 2 : y;
    for (let i = 0; i < n; i++) {
      const el = document.createElement("span");
      el.className = "pop";
      el.innerHTML = emoImg(ids[Math.floor(Math.random() * ids.length)], "", true);
      el.firstChild.style.width = 18 + Math.random() * 16 + "px";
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
      const l = Math.max(0, Math.min(sl + e.clientX - sx, p.clientWidth - el.offsetWidth));
      const t = Math.max(0, Math.min(st + e.clientY - sy, p.clientHeight - el.offsetHeight));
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
    el.addEventListener("dblclick", e => window.burst([1, 6, 5], 8, e.clientX, e.clientY));
  }
  window.makeDraggable = makeDraggable;

  /* ----------------------------------------------------------
     spawnStickers([...]) : décors déplaçables
       { e: 1, x: 5, y: 20, s: 54 }  e = numéro d'image (emo1...), x/y = position en %, s = largeur en px
       { html: polaroid("images/photo1.jpg", "Légende"), x: 5, y: 20 }  pour une photo
     ---------------------------------------------------------- */
  window.spawnStickers = function (list) {
    const stage = document.getElementById("stage");
    if (!stage) return;
    list.forEach((it, i) => {
      const key = "pos:" + currentId + ":" + i;
      let saved = null;
      try { saved = JSON.parse(localStorage.getItem(key)); } catch (e) {}
      const el = document.createElement("div");
      el.className = "sticker";
      el.innerHTML = it.html ? it.html : emoImg(it.e, "", true);
      el.style.setProperty("--s", (it.s || 54) + "px");
      el.style.left = saved ? saved.l : it.x + "%";
      el.style.top = saved ? saved.t : it.y + "%";
      stage.appendChild(el);
      makeDraggable(el, (l, t) => {
        try { localStorage.setItem(key, JSON.stringify({ l, t })); } catch (e) {}
      });
    });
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
      Object.keys(localStorage).filter(k => k.startsWith("pos:" + currentId + ":"))
        .forEach(k => localStorage.removeItem(k));
      location.reload();
    });
  }

  buildNav();
  petals();
  dust();
  footer();
})();
