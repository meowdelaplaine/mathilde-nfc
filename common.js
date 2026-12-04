/* ==========================================================
   SCRIPT COMMUN (chargé par toutes les pages)
   ========================================================== */

/* ----------------------------------------------------------
   IMAGES : dossier "images", fichiers emo1.png ... emo62.png
   Si tu utilises un autre format (ex. webp), change EMO_EXT.
   ---------------------------------------------------------- */
const EMO_DIR = "images/";
const EMO_EXT = "png";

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
   ---------------------------------------------------------- */
const FX = {
  /* toucher 3 fois (au total) un de ces personnages -> emo2 (volley) te vole en pleine figure */
  volleyTaps: [51, 52, 54, 55, 56, 57, 59],
  volleyNeeded: 3,

  /* trop bouger ces personnages -> emo50 (shuriken) te vole en pleine figure.
     shurikenDistance = distance totale (en pixels) avant le lancer */
  shurikenSet: [45, 46, 47, 48, 49],
  shurikenDistance: 1200,

  /* faire se toucher emo28 et emo31 -> emo26 et emo30 apparaissent puis disparaissent */
  meet: [28, 31],
  meetShow: [26, 30],

  /* visiteurs surprise : apparaissent avec leur effet (bouton « Réveiller les personnages »)
     et disparaissent quand on touche 3 fois le personnage "killer" */
  killNeeded: 3,
  intruders: [
    { id: 42, killer: 44, fx: "water",  slot: 0, hint: "Un pilier pleure à chaudes larmes… Touche Rengoku 3 fois pour le consoler." },
    { id: 43, killer: 34, fx: "slime",  slot: 1, hint: "Quelqu'un est englué dans du gel vert ! Touche l'autre Inosuke 3 fois pour le libérer." },
    { id: 60, killer: 61, fx: "hearts", slot: 2, hint: "Une grande fan de Bokuto est arrivée, des cœurs plein les yeux ! Touche Bokuto 3 fois." },
    { id: 62, killer: 53, fx: "hearts", slot: 3, hint: "Maureen a débarqué avec plein de cœurs ! Touche Kuro 3 fois pour la calmer." }
  ],
  slots: [{ x: 2, y: 80 }, { x: 27, y: 80 }, { x: 51, y: 80 }, { x: 75, y: 80 }]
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
  const fxState = { volley: 0, dist: 0, meetArmed: true, present: {} };

  function shake(
