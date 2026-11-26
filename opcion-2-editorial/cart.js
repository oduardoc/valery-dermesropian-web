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

function addToCart(id, size = null, qty = 1) {
  const p = PRODUCTS[id];
  if (!p) return;
  const s = p.sizes ? (size || "") : "Única";
  const cart = getCart();
  const key = lineKey(id, s);
  const line = cart.find(l => l.key === key);
  if (line) line.qty += qty; else cart.push({ key, id, size: s, qty });
  saveCart(cart);
  showToast(`${p.name} se añadió a tu bolsa`);
}
function setQty(key, qty) {
  let cart = getCart();
  const line = cart.find(l => l.key === key);
  if (!line) return;
  line.qty = Math.max(0, Math.min(20, qty));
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
function cartTotal() { return getCart().reduce((a, l) => a + PRODUCTS[l.id].price * l.qty, 0); }

function updateBagCount() {
  const n = cartCount();
  document.querySelectorAll("[data-bag-count]").forEach(el => {
    el.textContent = n;
    el.classList.toggle("has-items", n > 0);
  });
}

/* WhatsApp order message */
function buildOrderMessage(customer = {}) {
  const cart = getCart();
  const lines = cart.map((l, i) => {
    const p = PRODUCTS[l.id];
    const talla = p.sizes ? `Talla ${l.size || "por confirmar"}` : "Talla única";
    return `${i + 1}. ${p.name} (${p.detail})\n   ${talla} · Cant. ${l.qty} · ${money(p.price * l.qty)}`;
  });
  let msg = `¡Hola, Valery! Quiero hacer este pedido desde la web:\n\n${lines.join("\n")}\n\n*Total: ${money(cartTotal())}*`;
  msg += `\n(Envío por confirmar)`;
  const extra = [];
  if (customer.name) extra.push(`Nombre: ${customer.name}`);
  if (customer.place) extra.push(`Ciudad / país: ${customer.place}`);
  if (customer.notes) extra.push(`Notas: ${customer.notes}`);
  if (extra.length) msg += `\n\n${extra.join("\n")}`;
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
