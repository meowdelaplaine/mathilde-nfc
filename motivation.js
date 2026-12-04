/* MOTIVATION : phrases inspirées de Demon Slayer, Naruto, Les Carnets de l'apothicaire
   et de grands animes de romance.
   Chaque entrée : { t: "la phrase", s: "Série · Personnage", e: numéro d'image (facultatif) }
   e = le personnage qui dépasse du coin de la bulle (emoN). Sans e, aucune image. */

const QUOTES = [
  /* ---------- Demon Slayer ---------- */
  { e: 44, t: "Même quand tout semble s'éteindre, allume ta flamme : le cœur peut continuer à brûler quand le corps fatigue.", s: "Demon Slayer · Kyojuro Rengoku" },
  { e: 44, t: "Les forts sont là pour protéger ceux qui le sont moins. Ta force n'a de valeur que si elle élève les autres.", s: "Demon Slayer · Kyojuro Rengoku" },
  { e: 8,  t: "Tanjiro s'est relevé après chaque chute, sans jamais se plaindre. Tu peux te relever une fois de plus.", s: "Demon Slayer · Tanjiro Kamado" },
  { e: 33, t: "Zenitsu ne maîtrise qu'une seule technique, mais il l'a travaillée jusqu'à la perfection. Un seul talent bien cultivé suffit.", s: "Demon Slayer · Zenitsu Agatsuma" },
  { e: 36, t: "Shinobu n'avait pas la force des autres, alors elle a inventé sa propre arme. Tu n'as pas à gagner de la même façon que tout le monde.", s: "Demon Slayer · Shinobu Kocho" },
  { e: 40, t: "Nezuko protège ceux qu'elle aime sans prononcer un mot. La force peut être silencieuse.", s: "Demon Slayer · Nezuko Kamado" },
  {        t: "Giyu se croyait indigne de sa place. Toi aussi, tu doutes sûrement plus que nécessaire de la tienne.", s: "Demon Slayer · Giyu Tomioka" },
  { e: 38, t: "Inosuke avance sans se soucier du regard des autres. Ose prendre ta place, même si elle est différente.", s: "Demon Slayer · Inosuke Hashibira" },
  { e: 35, t: "Tengen vit sans demi-mesure et sans complexe. Prends toute la place que tu mérites, avec éclat.", s: "Demon Slayer · Tengen Uzui" },

  /* ---------- Naruto ---------- */
  { e: 45, t: "Naruto était le dernier de la classe. Être dernier aujourd'hui n'empêche pas de devenir Hokage demain.", s: "Naruto · Naruto Uzumaki" },
  { e: 46, t: "Tiens ta parole, même quand c'est difficile : c'est ça, ta voie du ninja.", s: "Naruto · Naruto Uzumaki" },
  {        t: "Rock Lee n'avait aucun don pour le ninjutsu, alors il a tout misé sur le travail. L'effort peut battre le talent.", s: "Naruto · Rock Lee" },
  {        t: "Neji a fini par comprendre que le destin n'était pas écrit d'avance. Ton histoire non plus.", s: "Naruto · Neji Hyuga" },
  {        t: "Hinata a trouvé son courage en regardant quelqu'un ne jamais abandonner. Le courage est contagieux.", s: "Naruto · Hinata Hyuga" },
  {        t: "Iruka a été le premier à voir Naruto tel qu'il était. Un regard bienveillant peut changer une vie.", s: "Naruto · Iruka Umino" },
  { e: 48, t: "Kakashi le répète : on n'abandonne jamais ses compagnons. Accepte aussi de compter sur eux.", s: "Naruto · Kakashi Hatake" },
  { e: 49, t: "Sakura n'avait aucun pouvoir spectaculaire au départ, et elle est devenue l'une des plus fortes. Tu progresses plus vite que tu ne le crois.", s: "Naruto · Sakura Haruno" },
  {        t: "Jiraiya n'était pas parfait, mais il a continué à écrire son histoire jusqu'au bout. Tu n'as pas besoin d'être irréprochable pour accomplir de grandes choses.", s: "Naruto · Jiraiya" },

  /* ---------- Les Carnets de l'apothicaire ---------- */
  { e: 27, t: "Maomao goûte chaque mystère avec curiosité. Ta curiosité est une force : suis-la.", s: "Les Carnets de l'apothicaire · Maomao" },
  { e: 28, t: "Au milieu des intrigues du palais, Maomao garde la tête froide. Observe d'abord, agis ensuite.", s: "Les Carnets de l'apothicaire · Maomao" },
  { e: 28, t: "Maomao s'en sort grâce à son savoir, pas à son rang. Ce que tu apprends t'ouvre des portes que les titres ne peuvent pas ouvrir.", s: "Les Carnets de l'apothicaire · Maomao" },
  {        t: "Gyokuyou reste douce au cœur des rivalités. Choisir la bienveillance est parfois le plus courageux des choix.", s: "Les Carnets de l'apothicaire · Gyokuyou" },
  {        t: "Gaoshun veille en silence pour que tout fonctionne. Les personnes discrètes sont souvent celles dont on ne peut pas se passer.", s: "Les Carnets de l'apothicaire · Gaoshun" },
  { e: 32, t: "Jinshi cache beaucoup derrière son sourire. Tu as le droit de ne pas tout montrer, et aussi de demander de l'aide.", s: "Les Carnets de l'apothicaire · Jinshi" },

  /* ---------- Animes de romance ---------- */
  {        t: "Tohru offre de la gentillesse à des gens blessés, sans rien attendre en retour. Ta douceur guérit plus que tu ne l'imagines.", s: "Fruits Basket · Tohru Honda" },
  {        t: "Sawako a commencé par un simple bonjour. Les plus grands changements débutent par un tout petit geste.", s: "Kimi ni Todoke · Sawako Kuronuma" },
  {        t: "Taiga a fini par montrer sa vulnérabilité. Dire ce que l'on ressent demande du courage, et ça en vaut la peine.", s: "Toradora! · Taiga Aisaka" },
  {        t: "Hori et Miyamura ont chacun des facettes que personne ne voit. Tu n'as pas à rentrer dans une seule case.", s: "Horimiya · Hori & Miyamura" },
  {        t: "Mitsuha et Taki oublient leurs noms, mais pas ce qui compte. Ce qui est vraiment important finit toujours par revenir.", s: "Your Name · Mitsuha & Taki" },
  {        t: "Haruhi refuse d'être jugée sur les apparences. Sois jugée sur ce que tu vaux vraiment.", s: "Ouran High School Host Club · Haruhi Fujioka" },
  {        t: "Kaguya et Shirogane se compliquent la vie par orgueil. Avouer plus tôt ce que tu veux simplifie presque tout.", s: "Kaguya-sama: Love is War · Kaguya & Shirogane" },
  {        t: "Risa et Otani ont dépassé leurs complexes. Ce que tu vois comme un défaut est parfois ce qu'on aime le plus chez toi.", s: "Lovely Complex · Risa & Otani" }
];

/* Cartes d'affirmations : e = image de la face avant, t/s = texte et source au dos */
const AFFIRMATIONS = [
  { e: 44, t: "J'allume ma flamme, même les jours sombres.", s: "Demon Slayer · Rengoku" },
  { e: 8,  t: "Je me relève une fois de plus.", s: "Demon Slayer · Tanjiro" },
  { e: 45, t: "Je tiens ma parole, c'est ma voie.", s: "Naruto · Naruto" },
  { e: 48, t: "Je n'abandonne pas ceux qui comptent sur moi.", s: "Naruto · Kakashi" },
  { e: 28, t: "Je reste curieuse et je cherche à comprendre.", s: "Carnets de l'apothicaire · Maomao" },
  { e: 27, t: "Je garde la tête froide quand tout s'agite.", s: "Carnets de l'apothicaire · Maomao" },
  { e: 12, t: "Je donne de la douceur sans m'oublier.", s: "Fruits Basket · Tohru" },
  { e: 23, t: "J'ose dire ce que je ressens.", s: "Toradora! · Taiga" }
];

const quoteEl = document.getElementById("quote");
const favsEl = document.getElementById("favs");
const noFav = document.getElementById("noFav");
let current = null;

// Favoris : on accepte aussi les anciens favoris enregistrés sous forme de texte simple
let favs = [];
try { favs = JSON.parse(localStorage.getItem("motiv-favs")) || []; } catch (e) {}
favs = favs.map(f => typeof f === "string" ? { t: f, s: "" } : f).filter(f => f && f.t);

function showQuote(q, e) {
  current = q;
  quoteEl.innerHTML = "";
  const t = document.createElement("span");
  t.textContent = "« " + q.t + " »";
  const s = document.createElement("small");
  s.className = "src";
  s.textContent = q.s;
  quoteEl.append(t, s);
  if (q.e) quoteEl.insertAdjacentHTML("beforeend", emoImg(q.e, "quote-char", true));
  if (e) burst([12, 13, 25], 10, e.clientX, e.clientY);
}

// Message du jour par défaut (change chaque jour)
const day = Math.floor(Date.now() / 86400000);
showQuote(QUOTES[day % QUOTES.length]);

document.getElementById("newQuote").addEventListener("click", e => {
  let q;
  do { q = QUOTES[Math.floor(Math.random() * QUOTES.length)]; } while (current && q.t === current.t && QUOTES.length > 1);
  showQuote(q, e);
});

document.getElementById("favBtn").addEventListener("click", e => {
  if (current && !favs.some(f => f.t === current.t)) {
    favs.push({ t: current.t, s: current.s });
    save();
    burst([1, 23], 8, e.clientX, e.clientY);
  }
});

function save() {
  try { localStorage.setItem("motiv-favs", JSON.stringify(favs)); } catch (e) {}
  renderFavs();
}

function renderFavs() {
  favsEl.innerHTML = "";
  noFav.style.display = favs.length ? "none" : "block";
  favs.forEach((f, i) => {
    const li = document.createElement("li");
    const box = document.createElement("span");
    box.textContent = f.t;
    if (f.s) {
      const src = document.createElement("small");
      src.className = "src";
      src.textContent = f.s;
      box.appendChild(src);
    }
    const x = document.createElement("button");
    x.className = "x"; x.type = "button"; x.textContent = "Retirer";
    x.addEventListener("click", () => { favs.splice(i, 1); save(); });
    li.append(box, x);
    favsEl.appendChild(li);
  });
}
renderFavs();

// Cartes retournables (face avant = image, face arrière = affirmation + source)
const grid = document.getElementById("affirmations");
AFFIRMATIONS.forEach(a => {
  const d = document.createElement("div");
  d.className = "flip";
  d.innerHTML = '<div class="flip-in"><div class="flip-face flip-front">' + emoImg(a.e) +
    '</div><div class="flip-face flip-back"><div></div></div></div>';
  const inner = d.querySelector(".flip-back div");
  inner.textContent = a.t;
  const src = document.createElement("small");
  src.className = "src";
  src.textContent = a.s;
  inner.appendChild(src);
  d.addEventListener("click", e => {
    d.classList.toggle("flipped");
    if (d.classList.contains("flipped")) burst([25], 5, e.clientX, e.clientY);
  });
  grid.appendChild(d);
});

spawnStickers([
  { e: 33, x: 2,  y: 8,  s: 56 },
  { e: 36, x: 87, y: 10, s: 56 },
  { e: 40, x: 3,  y: 48, s: 56 },
  { e: 37, x: 87, y: 54, s: 56 },
  { e: 35, x: 3,  y: 84, s: 56 },
  { e: 25, x: 88, y: 88, s: 44 }
]);
