/* =========================================================
   Inventario · Valery Dermesropian
   La tienda lee existencias, precios y visibilidad desde una
   hoja de Google Sheets que solo edita el personal.
   Este archivo es idéntico en las dos opciones de la web.
   ========================================================= */

// 1) Pega aquí el enlace de la hoja de Google (botón "Compartir" → "Copiar enlace").
//    La hoja debe estar en "Cualquier persona con el enlace: Lector".
//    Mientras esté vacío, la tienda usa la copia local "inventario.csv" (datos de ejemplo).
const INVENTORY_SHEET_URL = "https://docs.google.com/spreadsheets/d/1AsID85dGxftIucvO6_bdAqZwHwsL9tKCtIJy81uVV88/edit";
const INVENTORY_TAB = "Inventario";          // nombre exacto de la pestaña
const INVENTORY_LOCAL = "inventario.csv";
const INVENTORY_TIMEOUT_MS = 6000;
const INV_CACHE_KEY = "vd_inventory_cache_v1";

/* ---------- lectura ---------- */
function inventoryCsvUrl() {
  const url = INVENTORY_SHEET_URL.trim();
  if (!url) return null;
  if (/output=csv/.test(url)) return url;                       // "Publicar en la Web" como CSV
  const m = url.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  const id = m ? m[1] : url;
  return `https://docs.google.com/spreadsheets/d/${id}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(INVENTORY_TAB)}`;
}

function parseCSV(text) {
  const rows = []; let row = [], cell = "", q = false;
  text = text.replace(/^﻿/, "");
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
  return rows.filter(r => r.some(v => String(v).trim() !== ""));
}

async function fetchText(url, ms) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(url, { cache: "no-store", signal: ctl.signal });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return await r.text();
  } finally { clearTimeout(t); }
}

/* ---------- aplicar al catálogo ---------- */
const invNorm = s => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
const invInt = v => { const n = parseInt(String(v).replace(/[^\d-]/g, ""), 10); return Number.isFinite(n) && n > 0 ? n : 0; };
const invNum = v => { const n = parseFloat(String(v).replace(",", ".").replace(/[^\d.]/g, "")); return Number.isFinite(n) ? n : null; };
const invSlug = s => invNorm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
function driveImage(url) {
  url = String(url || "").trim();
  const m = url.match(/(?:\/d\/|[?&]id=)([a-zA-Z0-9_-]{20,})/);
  return /drive\.google\.com/.test(url) && m ? `https://drive.google.com/thumbnail?id=${m[1]}&sz=w1600` : url;
}

let INVENTORY_SOURCE = "catálogo (sin inventario)";

function applyInventory(rows) {
  if (rows.length < 2) return false;
  const head = rows[0].map(invNorm);
  const col = name => head.indexOf(invNorm(name));
  const get = (r, name) => { const i = col(name); return i >= 0 ? String(r[i] ?? "").trim() : ""; };
  if (col("ID") < 0 && col("Producto") < 0) return false;

  const seen = new Set();
  for (const r of rows.slice(1)) {
    const name = get(r, "Producto");
    let id = get(r, "ID") || invSlug(name);
    if (!id) continue;

    // producto nuevo (no está en catalog.js): necesita nombre, categoría, colección y foto
    if (!PRODUCTS[id]) {
      const cat = CATEGORIES.find(c => [c.key, c.name].map(invNorm).includes(invNorm(get(r, "Categoría"))));
      const colc = COLLECTIONS.find(c => [c.key, c.name].map(invNorm).includes(invNorm(get(r, "Colección"))));
      const foto = driveImage(get(r, "Foto"));
      if (!name || !cat || !colc || !foto) continue;
      const sub = cat.subs?.find(s => [s.key, s.name].map(invNorm).includes(invNorm(get(r, "Subcategoría"))));
      PRODUCTS[id] = {
        name, detail: colc.name, cat: cat.key, sub: sub?.key, col: colc.key, print: colc.prints[0],
        price: invNum(get(r, "Precio")) ?? 0, img: foto, tag: "Nuevo",
        sizes: SIZES.some(s => get(r, s) !== ""), mock: false,
      };
      GALLERY[id] = [foto];
    }
    seen.add(id);
    const p = PRODUCTS[id];
    const nRef = invInt(get(r, "Nº") || get(r, "N°") || get(r, "No") || get(r, "Número"));
    if (nRef) p.ref = nRef;                                 // el número de la hoja manda
    if (invNorm(get(r, "Visible")) === "no") { delete PRODUCTS[id]; continue; }
    const price = invNum(get(r, "Precio")); if (price !== null && price > 0) p.price = price;
    // foto extra (p. ej. modelo usándola): se muestra primero en la página de la prenda
    const foto = driveImage(get(r, "Foto"));
    if (foto && !(GALLERY[id] || []).includes(foto)) GALLERY[id] = [foto, ...(GALLERY[id] || [])];
    p.stock = {};
    if (p.sizes) SIZES.forEach(s => p.stock[s] = invInt(get(r, s)));
    else p.stock.U = invInt(get(r, "Única"));
  }
  // si borran la fila de un producto, deja de mostrarse en la tienda
  Object.keys(PRODUCTS).forEach(id => { if (!seen.has(id)) delete PRODUCTS[id]; });
  return true;
}

/* ---------- consultas de existencias ---------- */
// Sin inventario cargado, todo se considera disponible.
function stockOf(id, size) {
  const p = PRODUCTS[id];
  if (!p) return 0;
  if (!p.stock) return Infinity;
  if (!p.sizes) return p.stock.U ?? 0;
  if (size) return p.stock[size] ?? 0;
  return SIZES.reduce((a, s) => a + (p.stock[s] ?? 0), 0);
}
function isSoldOut(id) { return stockOf(id) <= 0; }
function isLowStock(id) { const n = stockOf(id); return n > 0 && n <= 2; }

/* ---------- carga (las páginas esperan a "inventoryReady") ---------- */
const inventoryReady = (async () => {
  const remote = inventoryCsvUrl();
  const sources = remote ? [[remote, "Google Sheets"]] : [[INVENTORY_LOCAL, "copia local de ejemplo"]];
  for (const [url, label] of sources) {
    try {
      const text = await fetchText(url, INVENTORY_TIMEOUT_MS);
      if (applyInventory(parseCSV(text))) {
        INVENTORY_SOURCE = label;
        try { localStorage.setItem(INV_CACHE_KEY, text); } catch {}
        return true;
      }
    } catch (e) { console.warn("Inventario: no se pudo leer", label, e.message); }
  }
  // sin conexión: última versión guardada en este navegador
  try {
    const cached = localStorage.getItem(INV_CACHE_KEY);
    if (cached && applyInventory(parseCSV(cached))) { INVENTORY_SOURCE = "última copia guardada"; return true; }
  } catch {}
  return false;
})();
