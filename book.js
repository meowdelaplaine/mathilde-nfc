/* 📖 BOOK — suivi de lecture simple et sans pression
   Seul le titre est obligatoire : tout le reste est facultatif.
   Les données sont enregistrées sur l'appareil (localStorage). */

const KEY = "book-list-v1";
const GOAL_KEY = "book-goal-v1";

const STATUS_LABEL = { todo: "📌 À lire", reading: "📖 En cours", done: "✅ Lu" };
const STATUS_NEXT  = { todo: "reading", reading: "done", done: "todo" };
const STATUS_RANK  = { reading: 0, todo: 1, done: 2 };
const OWN_LABEL = { physical: "📚 Physique", digital: "📱 Numérique", borrowed: "🤝 Emprunté", wish: "🛒 À acheter" };
const OWN_NEXT  = { physical: "digital", digital: "borrowed", borrowed: "wish", wish: "physical" };

let books = [];
try { books = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) {}
if (!Array.isArray(books)) books = [];
let goal = parseInt(localStorage.getItem(GOAL_KEY), 10) || 0;

let fStatus = "all", fOwn = "all", query = "";

const $ = id => document.getElementById(id);
const listEl = $("list"), emptyEl = $("noBook"), statsEl = $("stats");

function save() { try { localStorage.setItem(KEY, JSON.stringify(books)); } catch (e) {} }

// Texte sans accents / majuscules / ponctuation (pour détecter les doublons et chercher)
function norm(s) {
  return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ").trim();
}

/* ---------- STATS + OBJECTIF DOUX ---------- */
function renderStats() {
  const year = new Date().getFullYear();
  const done = books.filter(b => b.status === "done");
  const doneYear = done.filter(b => b.finished && new Date(b.finished).getFullYear() === year).length;
  const items = [
    [books.length, "livres"],
    [done.length, "lus"],
    [books.filter(b => b.status === "reading").length, "en cours"],
    [books.filter(b => b.own === "physical").length, "en physique"],
    [books.filter(b => b.own === "wish").length, "à acheter"]
  ];
  statsEl.innerHTML = items.map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join("");

  const bar = $("goalBar"), txt = $("goalTxt");
  if (goal > 0) {
    bar.parentElement.style.display = "block";
    bar.style.width = Math.min(100, doneYear / goal * 100) + "%";
    txt.textContent = doneYear >= goal
      ? "🎉 Objectif atteint : " + doneYear + " livre(s) lus en " + year + " !"
      : doneYear + " / " + goal + " livres lus en " + year + " — à ton rythme 🌷";
  } else {
    bar.parentElement.style.display = "none";
    txt.textContent = "Facultatif : fixe-toi un objectif doux pour " + year + ", ou laisse vide.";
  }
}

/* ---------- LISTE ---------- */
function matches(b) {
  if (fStatus !== "all" && b.status !== fStatus) return false;
  if (fOwn === "physical" && b.own !== "physical") return false;
  if (fOwn === "notphys" && b.own === "physical") return false;
  if (fOwn === "wish" && b.own !== "wish") return false;
  if (query && !(norm(b.title) + " " + norm(b.author)).includes(query)) return false;
  return true;
}

function render() {
  renderStats();
  listEl.innerHTML = "";
  const shown = books.map((b, i) => ({ b, i })).filter(o => matches(o.b))
    .sort((x, y) => STATUS_RANK[x.b.status] - STATUS_RANK[y.b.status]);
  emptyEl.style.display = shown.length ? "none" : "block";
  emptyEl.textContent = books.length ? "Aucun livre ne correspond à ce filtre 🌷"
                                     : "Ta bibliothèque est vide : ajoute ton premier livre ci-dessus 📖";

  shown.forEach(({ b, i }) => {
    const li = document.createElement("li");
    li.className = "book-item";

    const info = document.createElement("div");
    info.className = "info";
    const t = document.createElement("span");
    t.className = "title"; t.textContent = b.title;
    info.appendChild(t);
    if (b.author) {
      const a = document.createElement("span");
      a.className = "author"; a.textContent = b.author;
      info.appendChild(a);
    }
    if (b.status === "done" && b.finished) {
      const d = document.createElement("span");
      d.className = "date"; d.textContent = " · lu le " + new Date(b.finished).toLocaleDateString("fr-FR");
      info.appendChild(d);
    }

    // statut (un clic = étape suivante)
    const st = document.createElement("button");
    st.type = "button"; st.className = "tag " + b.status; st.textContent = STATUS_LABEL[b.status];
    st.title = "Changer le statut";
    st.addEventListener("click", e => {
      b.status = STATUS_NEXT[b.status];
      b.finished = b.status === "done" ? (b.finished || new Date().toISOString()) : null;
      if (b.status === "done") burst(["📖", "⭐", "🌸"], 10, e.clientX, e.clientY);
      save(); render();
    });

    // possession (un clic = format suivant)
    const ow = document.createElement("button");
    ow.type = "button"; ow.className = "tag " + b.own; ow.textContent = OWN_LABEL[b.own];
    ow.title = "Changer : physique / numérique / emprunté / à acheter";
    ow.addEventListener("click", () => { b.own = OWN_NEXT[b.own]; save(); render(); });

    // étoiles (facultatif, re-clic = effacer)
    const stars = document.createElement("span");
    stars.className = "stars";
    for (let n = 1; n <= 5; n++) {
      const s = document.createElement("button");
      s.type = "button"; s.textContent = "⭐"; s.setAttribute("aria-label", n + " étoile(s)");
      if (n <= b.rating) s.className = "on";
      s.addEventListener("click", () => { b.rating = (b.rating === n ? 0 : n); save(); render(); });
      stars.appendChild(s);
    }

    const note = document.createElement("button");
    note.type = "button"; note.className = "x"; note.textContent = "✏️"; note.setAttribute("aria-label", "Ajouter une note");
    note.addEventListener("click", () => {
      const v = prompt("Une petite note (facultatif) :", b.note || "");
      if (v === null) return;
      b.note = v.trim(); save(); render();
    });

    const del = document.createElement("button");
    del.type = "button"; del.className = "x"; del.textContent = "🗑️"; del.setAttribute("aria-label", "Supprimer");
    del.addEventListener("click", () => {
      if (confirm("Supprimer « " + b.title + " » ?")) { books.splice(i, 1); save(); render(); }
    });

    li.append(info, st, ow, stars, note, del);
    if (b.note) {
      const p = document.createElement("p");
      p.className = "note"; p.textContent = "📝 " + b.note;
      li.appendChild(p);
    }
    listEl.appendChild(li);
  });
}

/* ---------- AJOUT (seul le titre est obligatoire) ---------- */
$("addForm").addEventListener("submit", e => {
  e.preventDefault();
  const title = $("newTitle").value.trim();
  if (!title) return;
  const author = $("newAuthor").value.trim();
  const own = $("newOwn").value;

  // Détection de doublon : évite de racheter un livre que tu as déjà
  const dup = books.find(b => norm(b.title) === norm(title));
  if (dup && !confirm("« " + dup.title + " » est déjà dans ta bibliothèque (" + OWN_LABEL[dup.own] + "). L'ajouter quand même ?")) return;

  books.unshift({ title, author, own, status: "todo", rating: 0, note: "", finished: null });
  $("newTitle").value = ""; $("newAuthor").value = "";
  save(); render();
  burst(["📖", "✨", "🌸"], 8);
});

/* ---------- "QUE LIRE MAINTENANT ?" ---------- */
$("pick").addEventListener("click", e => {
  const todo = books.filter(b => b.status === "todo");
  const phys = todo.filter(b => b.own === "physical");
  const pool = phys.length ? phys : todo;
  const out = $("pickMsg");
  if (!pool.length) { out.textContent = "Ta pile à lire est vide : ajoute un livre ou profite d'une pause 🌷"; return; }
  const b = pool[Math.floor(Math.random() * pool.length)];
  out.textContent = "Et si tu lisais « " + b.title + " » ? 📖" + (phys.length ? " (tu l'as en physique !)" : "");
  burst(["📖", "✨", "🌸"], 10, e.clientX, e.clientY);
});

/* ---------- OBJECTIF DOUX ---------- */
$("goalInput").value = goal || "";
$("goalInput").addEventListener("input", () => {
  goal = Math.max(0, Math.min(999, parseInt($("goalInput").value, 10) || 0));
  try { localStorage.setItem(GOAL_KEY, goal); } catch (e) {}
  renderStats();
});

/* ---------- FILTRES + RECHERCHE ---------- */
function wire(groupId, setter) {
  document.querySelectorAll("#" + groupId + " button").forEach(b => {
    b.addEventListener("click", () => {
      document.querySelectorAll("#" + groupId + " button").forEach(x => x.classList.remove("on"));
      b.classList.add("on");
      setter(b.dataset.f);
      render();
    });
  });
}
wire("statusFilters", v => fStatus = v);
wire("ownFilters", v => fOwn = v);
$("search").addEventListener("input", e => { query = norm(e.target.value); render(); });

render();

spawnStickers([
  { c: "📖", x: 3,  y: 8,  s: 50 },
  { c: "🌸", x: 87, y: 10, s: 52 },
  { c: "🔖", x: 5,  y: 45, s: 42 },
  { c: "☕", x: 88, y: 50, s: 46 },
  { c: "🦋", x: 4,  y: 80, s: 46 },
  { c: "📚", x: 87, y: 85, s: 52 }
]);
