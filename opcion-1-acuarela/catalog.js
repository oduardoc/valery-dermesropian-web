/* =========================================================
   Catálogo · Valery Dermesropian (prototipo)
   Productos, categorías (menú) y colecciones en un solo lugar.
   Este archivo es idéntico en las dos opciones de la web.
   ========================================================= */

// Ramas del menú. "subs" son las sub-ramas.
const CATEGORIES = [
  { key: "bano",    name: "Trajes de baño" },
  { key: "tejido",  name: "Tejido a mano" },
  { key: "ropa",    name: "Ropa de playa" },
  { key: "abrigos", name: "Chaquetas y sudaderas", subs: [
      { key: "chaqueta", name: "Chaquetas cortaviento" },
      { key: "sudadera", name: "Sudaderas" } ] },
  { key: "acc",     name: "Accesorios", subs: [
      { key: "pareo",  name: "Pareos" },
      { key: "toalla", name: "Toallas" },
      { key: "bolso",  name: "Bolsos de viaje" } ] },
];

const COLLECTIONS = [
  { key: "margarita", name: "Margarita & Tucacas", season: "Fall 2025", isNew: true,
    desc: "Las salinas, la Basílica del Valle y los cayos de Tucacas, pintados en acuarela y llevados a trajes de baño, tejidos y accesorios.",
    prints: ["margarita", "tucacas"], cover: "img/lb/lb-margarita-1.jpg", tile: "img/cat-margarita.jpg",
    lookbook: ["img/lb/lb-margarita-2.jpg", "img/lb/lb-margarita-3.jpg", "img/lb/lb-margarita-4.jpg", "img/lb/lb-margarita-5.jpg"] },
  { key: "roques", name: "Los Roques & Canaima", season: "Spring 2025",
    desc: "El turquesa de Los Roques y los tepuyes de Canaima en trajes de baño, tejidos con mostacilla y piezas para viajar.",
    prints: ["los-roques", "canaima"], cover: "img/lb/lb-roques-1.jpg", tile: "img/cat-roques.jpg",
    lookbook: ["img/lb/lb-roques-2.jpg", "img/lb/lb-roques-3.jpg", "img/lb/lb-roques-4.jpg", "img/lb/lb-roques-5.jpg"] },
  { key: "caribe", name: "Caribe & Postcard", season: "Fall 2024",
    desc: "Un recorrido por el Caribe en forma de postales: Aruba, Curazao, Cuba, Jamaica y más, en estampados llenos de color.",
    prints: ["caribe", "postales"], cover: "img/lb/lb-caribe-1.jpg", tile: "img/cat-caribe.jpg",
    lookbook: ["img/lb/lb-caribe-2.jpg", "img/lb/lb-caribe-3.jpg", "img/lb/lb-caribe-4.jpg"] },
  { key: "venezuela", name: "Venezuela", season: "Clásicos",
    desc: "El estampado que lo empezó todo: Mérida, el Ávila, Choroní, Tucacas, Los Roques y el Salto Ángel en una sola acuarela.",
    prints: ["venezuela"], cover: "img/print-venezuela.jpg", tile: "img/print-venezuela.jpg", lookbook: [] },
];

const PRINTS = {
  "venezuela": { name: "Venezuela", img: "img/print-venezuela.jpg", col: "venezuela" },
  "postales": { name: "Postales", img: "img/print-postales.jpg", col: "caribe" },
  "caribe": { name: "Caribe", img: "img/print-caribe.jpg", col: "caribe" },
  "margarita": { name: "Margarita", img: "img/print-margarita.jpg", col: "margarita" },
  "lugares-margarita": { name: "Lugares de Margarita", img: "img/print-margarita.jpg", col: "margarita" },
  "tucacas": { name: "Tucacas", img: "img/print-tucacas.jpg", col: "margarita" },
  "los-roques": { name: "Los Roques", img: "img/print-los-roques.jpg", col: "roques" },
  "canaima": { name: "Canaima", img: "img/print-canaima.jpg", col: "roques" },
};

// ⚠️ PRECIOS DE EJEMPLO (USD): reemplazar por los precios reales de la marca.
const PRICE = { chaqueta: 85, sudadera: 70, pareo: 45, toalla: 40, bolso: 65, short: 55 };

const PRODUCTS = {
  // Fotos de campaña
  "bikini-los-roques":    { name: "Bikini Los Roques",         detail: "Los Roques & Canaima", cat: "bano",   col: "roques", price: 95,  img: "img/p1a.jpg", alt: "img/p1b.jpg", tag: "Nuevo", sizes: true },
  "enterizo-los-roques":  { name: "Enterizo Los Roques",       detail: "Los Roques & Canaima", cat: "bano",   col: "roques", price: 110, img: "img/p2a.jpg", alt: "img/p2b.jpg", tag: "Nuevo", sizes: true },
  "enterizo-manga-larga": { name: "Enterizo manga larga",      detail: "Los Roques & Canaima", cat: "bano",   col: "roques", price: 125, img: "img/p3a.jpg", alt: "img/p3b.jpg", tag: "",      sizes: true },
  "top-mostacilla":       { name: "Top tejido con mostacilla", detail: "Tejido a mano",        cat: "tejido", col: "roques", price: 140, img: "img/p4a.jpg", alt: "img/p4b.jpg", tag: "Hecho a mano", sizes: true },
  "conjunto-caribe":      { name: "Conjunto Caribe",           detail: "Caribe & Postcard",    cat: "ropa",   col: "caribe", price: 160, img: "img/p5a.jpg", alt: "img/p5b.jpg", tag: "",      sizes: true },
  "vestido-caribe":       { name: "Vestido largo Caribe",      detail: "Caribe & Postcard",    cat: "ropa",   col: "caribe", price: 150, img: "img/p6a.jpg", alt: "img/p6b.jpg", tag: "",      sizes: true },
  "short-venezuela":      { name: "Short de baño",             detail: "Estampado Venezuela",  cat: "bano",   col: "venezuela", price: PRICE.short, img: "img/mk/short-venezuela.jpg", mock: true, tag: "", sizes: true },
};

// Productos del catálogo (mockups), uno por estampado
const MOCKUPS = [
  // [tipo, estampado]
  ["chaqueta", "margarita"], ["chaqueta", "tucacas"], ["chaqueta", "los-roques"], ["chaqueta", "canaima"],
  ["chaqueta", "caribe"], ["chaqueta", "postales"], ["chaqueta", "venezuela"],
  ["sudadera", "margarita"], ["sudadera", "tucacas"], ["sudadera", "los-roques"], ["sudadera", "canaima"],
  ["sudadera", "caribe"], ["sudadera", "postales"], ["sudadera", "venezuela"],
  ["pareo", "margarita"], ["pareo", "lugares-margarita"], ["pareo", "tucacas"], ["pareo", "los-roques"],
  ["pareo", "canaima"], ["pareo", "caribe"], ["pareo", "postales"], ["pareo", "venezuela"],
  ["toalla", "tucacas"], ["toalla", "postales"], ["toalla", "venezuela"],
  ["bolso", "margarita"], ["bolso", "tucacas"], ["bolso", "los-roques"], ["bolso", "canaima"],
  ["bolso", "postales"], ["bolso", "venezuela"],
];
const TYPE = {
  chaqueta: { label: "Chaqueta cortaviento", cat: "abrigos", sizes: true },
  sudadera: { label: "Sudadera",             cat: "abrigos", sizes: true },
  pareo:    { label: "Pareo",                cat: "acc",     sizes: false },
  toalla:   { label: "Toalla de microfibra", cat: "acc",     sizes: false },
  bolso:    { label: "Bolso de viaje",       cat: "acc",     sizes: false },
};
MOCKUPS.forEach(([type, print]) => {
  const t = TYPE[type], pr = PRINTS[print];
  PRODUCTS[`${type}-${print}`] = {
    name: `${t.label} ${pr.name}`, detail: `Estampado ${pr.name}`,
    cat: t.cat, sub: type, col: pr.col, price: PRICE[type],
    img: `img/mk/${type}-${print}.jpg`, mock: true, sizes: t.sizes,
    tag: pr.col === "margarita" ? "Nuevo" : "",
  };
});
// short de baño también vive en "Trajes de baño"
PRODUCTS["short-venezuela"].sub = "short";

/* ---------- helpers ---------- */
function catName(key) { const c = CATEGORIES.find(c => c.key === key); return c ? c.name : ""; }
function subName(cat, sub) { const c = CATEGORIES.find(c => c.key === cat); const s = c && c.subs && c.subs.find(s => s.key === sub); return s ? s.name : ""; }
function collection(key) { return COLLECTIONS.find(c => c.key === key); }
function productsWhere({ cat = "all", sub = "", col = "", q = "" } = {}) {
  q = q.trim().toLowerCase();
  return Object.entries(PRODUCTS).filter(([id, p]) =>
    (cat === "all" || p.cat === cat) &&
    (!sub || p.sub === sub) &&
    (!col || p.col === col) &&
    (!q || `${p.name} ${p.detail} ${collection(p.col)?.name || ""}`.toLowerCase().includes(q))
  );
}
// lee ?cat=acc&sub=pareo de la URL
function filterFromUrl() {
  const u = new URLSearchParams(location.search);
  return { cat: u.get("cat") || "all", sub: u.get("sub") || "", q: u.get("q") || "" };
}
