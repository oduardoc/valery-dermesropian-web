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
    desc: "Las salinas, la Basílica del Valle y los cayos de Tucacas, ilustrados a mano y llevados a trajes de baño, tejidos y accesorios.",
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
    desc: "El estampado que lo empezó todo: Mérida, el Ávila, Choroní, Tucacas, Los Roques y el Salto Ángel en una sola ilustración.",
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
  "vestido-caribe":       { name: "Vestido largo Caribe",      detail: "Caribe & Postcard",    cat: "ropa",   col: "caribe", price: 150, img: "img/g/vestido-caribe-1.jpg", alt: "img/g/vestido-caribe-2.jpg", tag: "", sizes: true },
  "conjunto-falda-caribe":{ name: "Conjunto falda larga Caribe", detail: "Caribe & Postcard",  cat: "ropa",   col: "caribe", price: 165, img: "img/g/conjunto-falda-caribe-1.jpg", tag: "", sizes: true },
  "kimono-caribe":        { name: "Kimono Caribe",             detail: "Caribe & Postcard",    cat: "ropa",   col: "caribe", price: 120, img: "img/g/kimono-caribe-1.jpg", tag: "", sizes: true },
  "short-venezuela":      { name: "Short de baño Venezuela",   detail: "Estampado Venezuela",  cat: "bano",   col: "venezuela", price: PRICE.short, img: "img/mk/short-venezuela.jpg", mock: true, tag: "", sizes: true, print: "venezuela" },
  "short-caribe":         { name: "Short de baño Caribe",      detail: "Estampado Caribe",     cat: "bano",   col: "caribe", price: PRICE.short, img: "img/mk/short-caribe.jpg", alt: "img/g/short-caribe-1.jpg", mock: true, tag: "", sizes: true, print: "caribe" },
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
    tag: pr.col === "margarita" ? "Nuevo" : "", print,
  };
});
// short de baño también vive en "Trajes de baño"
PRODUCTS["short-venezuela"].sub = "short";
PRODUCTS["short-caribe"].sub = "short";
// estampado de las piezas con foto de campaña
["bikini-los-roques", "enterizo-los-roques", "enterizo-manga-larga", "top-mostacilla"].forEach(id => PRODUCTS[id].print = "los-roques");
["conjunto-caribe", "vestido-caribe", "conjunto-falda-caribe", "kimono-caribe"].forEach(id => PRODUCTS[id].print = "caribe");

// Galerías: fotos de modelos usando la pieza (tomadas de los catálogos de la marca)
const GALLERY = {
  "bikini-los-roques":     ["img/g/bikini-los-roques-1.jpg", "img/g/bikini-los-roques-2.jpg", "img/g/bikini-los-roques-3.jpg"],
  "enterizo-los-roques":   ["img/g/enterizo-los-roques-1.jpg", "img/g/enterizo-los-roques-2.jpg", "img/g/enterizo-los-roques-3.jpg"],
  "enterizo-manga-larga":  ["img/g/enterizo-manga-larga-1.jpg", "img/g/enterizo-manga-larga-2.jpg"],
  "top-mostacilla":        ["img/g/top-mostacilla-1.jpg", "img/g/top-mostacilla-2.jpg"],
  "conjunto-caribe":       ["img/g/conjunto-caribe-1.jpg", "img/g/conjunto-caribe-2.jpg", "img/g/conjunto-caribe-3.jpg"],
  "vestido-caribe":        ["img/g/vestido-caribe-1.jpg", "img/g/vestido-caribe-2.jpg", "img/g/vestido-caribe-3.jpg"],
  "conjunto-falda-caribe": ["img/g/conjunto-falda-caribe-1.jpg"],
  "kimono-caribe":         ["img/g/kimono-caribe-1.jpg"],
  "short-caribe":          ["img/g/short-caribe-1.jpg"],
  "pareo-caribe":          ["img/g/pareo-caribe-1.jpg"],
  "pareo-venezuela":       ["img/g/pareo-venezuela-1.jpg"],
};
// fotos de una pieza: primero la modelo (si hay), luego el producto
function productImages(id) {
  const p = PRODUCTS[id], model = GALLERY[id] || [];
  const imgs = p.mock ? [...model, p.img] : (model.length ? model : [p.img]);
  return [...new Set(imgs)];
}
function hasModelPhoto(id) { return !!(GALLERY[id] && GALLERY[id].length); }
function productDescription(id) {
  const p = PRODUCTS[id], pr = PRINTS[p.print]?.name || "";
  const by = {
    chaqueta: `Chaqueta cortaviento ligera con el estampado ${pr}, ilustrado a mano. Ideal para la brisa de la tarde o para viajar.`,
    sudadera: `Sudadera de manga larga con el estampado ${pr}, ilustrado a mano.`,
    pareo:    `Pareo con el estampado ${pr}, ilustrado a mano. Llévalo como falda, como vestido o sobre los hombros.`,
    toalla:   `Toalla de microfibra con el estampado ${pr}, ilustrado a mano. Ligera y fácil de llevar a la playa.`,
    bolso:    `Bolso de viaje con el estampado ${pr}, ilustrado a mano. Para llevar todo lo de la playa.`,
    short:    `Short de baño con el estampado ${pr}, ilustrado a mano.`,
  };
  if (by[p.sub]) return by[p.sub];
  if (p.cat === "tejido") return "Top tejido a mano con mostacilla, pieza a pieza, por manos artesanas venezolanas. Cada uno es ligeramente distinto.";
  if (p.cat === "bano") return `Traje de baño con el estampado ${pr}, ilustrado a mano por Valery. Colección ${collection(p.col).name}.`;
  return `Pieza de playa con el estampado ${pr}, ilustrado a mano. Colección ${collection(p.col).name}.`;
}

// Número de cada prenda: es el mismo de la columna "Nº" de la hoja de inventario.
// No cambies los números existentes; a una prenda nueva dale el siguiente libre.
const REFS = {
  "bikini-los-roques": 1,
  "enterizo-los-roques": 2,
  "enterizo-manga-larga": 3,
  "top-mostacilla": 4,
  "conjunto-caribe": 5,
  "vestido-caribe": 6,
  "conjunto-falda-caribe": 7,
  "kimono-caribe": 8,
  "short-venezuela": 9,
  "short-caribe": 10,
  "chaqueta-margarita": 11,
  "chaqueta-tucacas": 12,
  "chaqueta-los-roques": 13,
  "chaqueta-canaima": 14,
  "chaqueta-caribe": 15,
  "chaqueta-postales": 16,
  "chaqueta-venezuela": 17,
  "sudadera-margarita": 18,
  "sudadera-tucacas": 19,
  "sudadera-los-roques": 20,
  "sudadera-canaima": 21,
  "sudadera-caribe": 22,
  "sudadera-postales": 23,
  "sudadera-venezuela": 24,
  "pareo-margarita": 25,
  "pareo-lugares-margarita": 26,
  "pareo-tucacas": 27,
  "pareo-los-roques": 28,
  "pareo-canaima": 29,
  "pareo-caribe": 30,
  "pareo-postales": 31,
  "pareo-venezuela": 32,
  "toalla-tucacas": 33,
  "toalla-postales": 34,
  "toalla-venezuela": 35,
  "bolso-margarita": 36,
  "bolso-tucacas": 37,
  "bolso-los-roques": 38,
  "bolso-canaima": 39,
  "bolso-postales": 40,
  "bolso-venezuela": 41,
};
Object.entries(REFS).forEach(([id, n]) => { if (PRODUCTS[id]) PRODUCTS[id].ref = n; });
function refLabel(p) { return p && p.ref ? `Nº ${String(p.ref).padStart(2, "0")}` : ""; }

/* ---------- helpers ---------- */
function catName(key) { const c = CATEGORIES.find(c => c.key === key); return c ? c.name : ""; }
function subName(cat, sub) { const c = CATEGORIES.find(c => c.key === cat); const s = c && c.subs && c.subs.find(s => s.key === sub); return s ? s.name : ""; }
function collection(key) { return COLLECTIONS.find(c => c.key === key); }
const soldRank = id => (typeof isSoldOut === "function" && isSoldOut(id)) ? 1 : 0;
function productsWhere({ cat = "all", sub = "", col = "", q = "" } = {}) {
  q = q.trim().toLowerCase();
  return Object.entries(PRODUCTS).filter(([id, p]) =>
    (cat === "all" || p.cat === cat) &&
    (!sub || p.sub === sub) &&
    (!col || p.col === col) &&
    (!q || `${p.name} ${p.detail} ${collection(p.col)?.name || ""}`.toLowerCase().includes(q))
  ).sort((a, b) => soldRank(a[0]) - soldRank(b[0]));   // lo agotado va al final
}
// lee ?cat=acc&sub=pareo de la URL
function filterFromUrl() {
  const u = new URLSearchParams(location.search);
  return { cat: u.get("cat") || "all", sub: u.get("sub") || "", q: u.get("q") || "" };
}
