/* NOËL 2026 : un gros cadeau qui s'ouvre sur une lettre.
   ➜ PERSONNALISE LA LETTRE ICI (tout en haut du fichier). */
const CONFIG = {
  salutation: "Chère Prénom,",                    // première ligne de la lettre
  date: "Le 25 décembre 2026",                    // sous le timbre (laisse "" pour ne rien afficher)
  lettre: [                                       // un paragraphe = une ligne entre guillemets, séparée par une virgule
    "Joyeux Noël ! J'espère que cette année t'a apporté autant de belles choses que tu en as offertes autour de toi.",
    "Écris ici ce que tu as vraiment envie de lui dire : un souvenir, un merci, un vœu pour l'année qui arrive.",
    "Tu peux ajouter autant de paragraphes que tu veux, ou en supprimer."
  ],
  signature: "Avec tout mon cœur,",               // formule avant ton prénom
  de: "Ton prénom"                                // ta signature
};

/* Image du gros cadeau : mets une photo "emo63.png" dans le dossier images.
   Tant qu'elle n'existe pas, un cadeau dessiné par le site s'affiche à la place. */
const GIFT_IMG = 63;
const STAMP_IMG = 6;      // timbre (emo6)
const ENVELOPE_IMG = 5;   // enveloppe (emo5)

const SVG_GIFT =
  '<svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cadeau">' +
  '<ellipse cx="110" cy="206" rx="78" ry="9" fill="rgba(0,0,0,.18)"/>' +
  '<rect x="30" y="98" width="160" height="104" rx="6" fill="#a3364d"/>' +
  '<rect x="30" y="98" width="160" height="104" rx="6" fill="url(#sh)"/>' +
  '<rect x="97" y="98" width="26" height="104" fill="#e8d8b6"/>' +
  '<g class="lid">' +
  '<rect x="22" y="70" width="176" height="36" rx="6" fill="#b8445d"/>' +
  '<rect x="97" y="70" width="26" height="36" fill="#f0e2c4"/>' +
  '<path d="M110 70 C 80 30, 36 38, 60 66 C 72 76, 100 72, 110 70Z" fill="#e8d8b6" stroke="#b8935a" stroke-width="2"/>' +
  '<path d="M110 70 C 140 30, 184 38, 160 66 C 148 76, 120 72, 110 70Z" fill="#e8d8b6" stroke="#b8935a" stroke-width="2"/>' +
  '<circle cx="110" cy="68" r="11" fill="#d9bf8a" stroke="#b8935a" stroke-width="2"/>' +
  '</g>' +
  '<defs><linearGradient id="sh" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient></defs>' +
  '</svg>';

const gift = document.getElementById("bigGift");
const giftCard = document.getElementById("giftCard");
const letterWrap = document.getElementById("letterWrap");
const letter = document.getElementById("letter");
const OPEN_KEY = "noel2026-open";

// ---------- Le gros cadeau (image emo63, ou cadeau dessiné si l'image n'existe pas) ----------
function showGift() {
  gift.classList.remove("opening");
  gift.innerHTML = "";
  const img = new Image();
  img.className = "emo";
  img.alt = "";
  img.draggable = false;
  img.onerror = function () { gift.innerHTML = SVG_GIFT; };
  img.src = emoSrc(GIFT_IMG);
  gift.appendChild(img);
}
showGift();

// ---------- La lettre ----------
function buildLetter() {
  letter.innerHTML = "";
  const add = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    letter.appendChild(e);
    return e;
  };
  letter.insertAdjacentHTML("beforeend", emoImg(STAMP_IMG, "letter-stamp", true));
  letter.insertAdjacentHTML("beforeend", emoImg(ENVELOPE_IMG, "letter-env", true));
  if (CONFIG.date) add("p", "letter-date", CONFIG.date);
  add("p", "letter-hello", CONFIG.salutation);
  CONFIG.lettre.forEach(txt => add("p", "l", txt));
  const sign = add("p", "letter-sign", CONFIG.signature);
  const b = document.createElement("b");
  b.textContent = CONFIG.de;
  sign.appendChild(b);
}
buildLetter();

function showLetter(animate) {
  document.body.classList.add("letter-open");
  giftCard.style.display = "none";
  letterWrap.classList.add("on");
  if (animate) setTimeout(() => letterWrap.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
}

// ---------- Ouvrir / refermer ----------
let busy = false;
gift.addEventListener("click", e => {
  if (busy) return;
  busy = true;
  gift.classList.add("opening");
  burst([7, 1, 25, 23], 18, e.clientX, e.clientY);
  setTimeout(() => burst([7, 1, 25, 23], 26), 650);
  setTimeout(() => {
    try { localStorage.setItem(OPEN_KEY, "1"); } catch (er) {}
    showLetter(true);
    busy = false;
  }, 1000);
});

document.getElementById("closeLetter").addEventListener("click", () => {
  try { localStorage.removeItem(OPEN_KEY); } catch (er) {}
  letterWrap.classList.remove("on");
  document.body.classList.remove("letter-open");
  giftCard.style.display = "";
  showGift();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Si le cadeau a déjà été ouvert sur cet appareil, la lettre s'affiche directement
let wasOpen = false;
try { wasOpen = localStorage.getItem(OPEN_KEY) === "1"; } catch (e) {}
if (wasOpen) showLetter(false);

// ---------- Décors déplaçables ----------
// Pour ajouter une photo : { html: polaroid("images/noel1.jpg", "Noël"), x: 5, y: 40 }
spawnStickers([
  { e: 7,  x: 1,  y: 6,  s: 52 },
  { e: 19, x: 87, y: 8,  s: 50 },
  { e: 17, x: 1,  y: 52, s: 50 },
  { e: 18, x: 87, y: 56, s: 50 }
]);
