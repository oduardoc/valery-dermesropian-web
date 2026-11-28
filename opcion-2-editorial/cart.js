/* =========================================================
   Bolsa de compras · Valery Dermesropian (prototipo)
   - Los productos y precios viven en catalog.js.
   - La bolsa se guarda en el navegador (localStorage).
   ========================================================= */

// Número de WhatsApp de la tienda (formato internacional, sin "+" ni espacios)
const STORE_WHATSAPP = "584245365922";
const CURRENCY = "USD";

// Los productos y precios viven en catalog.js (cargar antes que este archivo).

const SIZES = ["XS", "S", "M", "L", "XL"];
const CART_KEY = "vd_bag_opcion2";

function money(n) {
  return `${CURRENCY} ${n.toLocaleString("es-VE", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}

// Cart line: { key, id, size, qty }
function getCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY)) || [];
    return raw.filter(l => PRODUCTS[l.id] && l.qty > 0);
  } catch { return []; }
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateBagCount();
  document.dispatchEvent(new CustomEvent("cart:change"));
}
function lineKey(id, size) { return `${id}__${size || "U"}`; }

/* existencias (inventory.js); sin inventario todo está disponible */
const hasStockInfo = () => typeof stockOf === "function";
function lineMax(l) {
  if (!hasStockInfo()) return Infinity;
  const p = PRODUCTS[l.id]; if (!p) return 0;
  return stockOf(l.id, p.sizes ? (l.size || null) : null);
}
function lineQty(l) { return Math.min(l.qty, lineMax(l)); }   // lo que realmente se puede pedir

function addToCart(id, size = null, qty = 1) {
  const p = PRODUCTS[id];
  if (!p) return false;
  if (hasStockInfo() && isSoldOut(id)) { showToast(`${p.name} está agotado`); return false; }
  const s = p.sizes ? (size || "") : "Única";
  const cart = getCart();
  const key = lineKey(id, s);
  const line = cart.find(l => l.key === key);
  const max = hasStockInfo() ? stockOf(id, p.sizes ? (size || null) : null) : Infinity;
  const have = line ? line.qty : 0;
  const add = Math.min(qty, max - have);
  if (add <= 0) { showToast(max === 0 ? `Talla ${s} agotada` : `Ya tienes en tu bolsa todas las unidades disponibles (${max})`); return false; }
  if (line) line.qty += add; else cart.push({ key, id, size: s, qty: add });
  saveCart(cart);
  showToast(add < qty ? `Solo quedaban ${add} · añadidas a tu bolsa` : `${p.name} se añadió a tu bolsa`);
  return true;
}
function setQty(key, qty) {
  let cart = getCart();
  const line = cart.find(l => l.key === key);
  if (!line) return;
  line.qty = Math.max(0, Math.min(20, lineMax(line), qty));
  cart = cart.filter(l => l.qty > 0);
  saveCart(cart);
}
function setSize(key, size) {
  let cart = getCart();
  const line = cart.find(l => l.key === key);
  if (!line) return;
  const newKey = lineKey(line.id, size);
  const dup = cart.find(l => l.key === newKey && l !== line);
  if (dup) { dup.qty += line.qty; cart = cart.filter(l => l !== line); }
  else { line.size = size; line.key = newKey; }
  saveCart(cart);
}
function removeLine(key) { saveCart(getCart().filter(l => l.key !== key)); }
function clearCart() { saveCart([]); }

function cartCount() { return getCart().reduce((a, l) => a + l.qty, 0); }
function cartTotal() { return getCart().reduce((a, l) => a + PRODUCTS[l.id].price * lineQty(l), 0); }

function updateBagCount() {
  const n = cartCount();
  document.querySelectorAll("[data-bag-count]").forEach(el => {
    el.textContent = n;
    el.classList.toggle("has-items", n > 0);
  });
}

/* WhatsApp order message */
function buildOrderMessage(customer = {}) {
  const cart = getCart().filter(l => lineQty(l) > 0);          // lo agotado no se envía
  const lines = cart.map((l, i) => {
    const p = PRODUCTS[l.id], q = lineQty(l);
    const talla = p.sizes ? `Talla ${l.size || "por confirmar"}` : "Talla única";
    return `${i + 1}. ${p.name}${p.ref ? ` [${refLabel(p)}]` : ""} (${p.detail})\n   ${talla} · Cant. ${q} · ${money(p.price * q)}`;
  });
  let msg = `¡Hola, Valery! Quiero hacer este pedido desde la web:\n\n${lines.join("\n")}\n\n*Total: ${money(cartTotal())}*`;
  msg += `\n(Envío por confirmar)`;
  const extra = [];
  if (customer.name) extra.push(`Nombre: ${customer.name}`);
  if (customer.place) extra.push(`Ciudad / país: ${customer.place}`);
  if (customer.notes) extra.push(`Notas: ${customer.notes}`);
  if (extra.length) msg += `\n\n${extra.join("\n")}`;
  if (window.SITE_TEST_MODE) msg = "(Pedido desde la VERSIÓN DE PRUEBA de la web · precios de ejemplo)" + String.fromCharCode(10, 10) + msg;
  return msg;
}
function buildWhatsAppUrl(customer) {
  return `https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(buildOrderMessage(customer))}`;
}

/* Toast */
function showToast(text) {
  let t = document.getElementById("vd-toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "vd-toast";
    t.className = "toast";
    t.innerHTML = `<span class="toast-text"></span><a href="carrito.html">Ver bolsa</a>`;
    document.body.appendChild(t);
  }
  t.querySelector(".toast-text").textContent = text;
  t.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => t.classList.remove("show"), 3200);
}

// Keep the count in sync across tabs
window.addEventListener("storage", e => { if (e.key === CART_KEY) { updateBagCount(); document.dispatchEvent(new CustomEvent("cart:change")); } });
document.addEventListener("DOMContentLoaded", updateBagCount);
