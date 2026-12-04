const DEFAULT_LIST = [
  { title: "Fruits Basket",                      status: "todo", rating: 0 },
  { title: "Ouran High School Host Club",        status: "todo", rating: 0 },
  { title: "Cardcaptor Sakura",                  status: "todo", rating: 0 },
  { title: "Kimi ni Todoke",                     status: "todo", rating: 0 },
  { title: "Sailor Moon",                        status: "todo", rating: 0 },
  { title: "Horimiya",                           status: "todo", rating: 0 },
  { title: "Kaguya-sama: Love is War",           status: "todo", rating: 0 },
  { title: "Spy x Family",                       status: "todo", rating: 0 },
  { title: "Violet Evergarden",                  status: "todo", rating: 0 },
  { title: "Your Name (Kimi no Na wa)",          status: "todo", rating: 0 }
];

const KEY = "anime-list-v1";
let list;
try { list = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
if (!Array.isArray(list)) list = DEFAULT_LIST.map(a => ({ ...a }));

let filter = "all";
const ul = document.getElementById("list");
const empty = document.getElementById("noAnime");
const LABEL = { todo: "📌 À voir", watching: "▶️ En cours", done: "✅ Terminé" };
const NEXT = { todo: "watching", watching: "done", done: "todo" };

function save() { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} }

function render() {
  ul.innerHTML = "";
  const shown = list.map((a, i) => ({ a, i })).filter(o => filter === "all" || o.a.status === filter);
  empty.style.display = shown.length ? "none" : "block";

  shown.forEach(({ a, i }) => {
    const li = document.createElement("li");
    li.className = "anime-item";

    const t = document.createElement("span");
    t.className = "title";
    t.textContent = a.title;

    const st = document.createElement("button");
    st.type = "button";
    st.className = "status " + a.status;
    st.textContent = LABEL[a.status];
    st.addEventListener("click", e => {
      a.status = NEXT[a.status];
      if (a.status === "done") burst(["🎉", "⭐", "🌸"], 10, e.clientX, e.clientY);
      save(); render();
    });

    const stars = document.createElement("span");
    stars.className = "stars";
    for (let n = 1; n <= 5; n++) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = "⭐";
      b.setAttribute("aria-label", n + " étoile(s)");
      if (n <= a.rating) b.className = "on";
      b.addEventListener("click", () => { a.rating = (a.rating === n ? 0 : n); save(); render(); });
      stars.appendChild(b);
    }

    const del = document.createElement("button");
    del.type = "button"; del.className = "x"; del.textContent = "🗑️"; del.setAttribute("aria-label", "Supprimer");
    del.addEventListener("click", () => {
      if (confirm("Supprimer « " + a.title + " » ?")) { list.splice(i, 1); save(); render(); }
    });

    li.append(t, st, stars, del);
    ul.appendChild(li);
  });
}

document.getElementById("addForm").addEventListener("submit", e => {
  e.preventDefault();
  const input = document.getElementById("newTitle");
  const title = input.value.trim();
  if (!title) return;
  list.unshift({ title, status: "todo", rating: 0 });
  input.value = "";
  save(); render();
  burst(["🎀", "✨"], 8);
});

document.querySelectorAll("#filters button").forEach(b => {
  b.addEventListener("click", () => {
    document.querySelectorAll("#filters button").forEach(x => x.classList.remove("on"));
    b.classList.add("on");
    filter = b.dataset.f;
    render();
  });
});

render();

spawnStickers([
  { c: "🎀", x: 3,  y: 8,  s: 50 },
  { c: "🌸", x: 87, y: 10, s: 52 },
  { c: "⭐", x: 5,  y: 45, s: 42 },
  { c: "🍙", x: 88, y: 50, s: 46 },
  { c: "🦋", x: 4,  y: 80, s: 46 },
  { c: "🌷", x: 87, y: 85, s: 52 }
]);
