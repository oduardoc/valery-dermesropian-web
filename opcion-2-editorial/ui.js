/* Opción 2 · tarjetas de producto y botón "Añadir" (necesita catalog.js y cart.js) */
function productUrl(id) { return `producto.html?id=${encodeURIComponent(id)}`; }

const soldOut = id => typeof isSoldOut === "function" && isSoldOut(id);
const lowStock = id => typeof isLowStock === "function" && isLowStock(id);
function prodCard(id, p) {
  const out = soldOut(id), tag = out ? "Agotado" : lowStock(id) ? "Últimas unidades" : p.tag;
  // segunda foto al pasar el ratón: la de la modelo si existe
  const alt = p.alt || (p.mock && GALLERY[id] ? GALLERY[id][0] : "");
  return `
  <article class="prod ${out ? "soldout" : ""}" data-id="${id}">
    <div class="ph ${p.mock ? "" : "dark"}">
      <a class="cover" href="${productUrl(id)}" aria-label="Ver ${p.name}"></a>
      ${tag ? `<span class="tag ${out ? "tag-out" : ""}">${tag}</span>` : ""}
      <img src="${p.img}" alt="${p.name}" loading="lazy" class="${p.mock ? "mock" : ""}">
      ${alt ? `<img class="alt" src="${alt}" alt="" loading="lazy">` : ""}
      ${out ? `<button type="button" class="add" disabled>Agotado</button>` : `<button type="button" class="add">+ Añadir a la bolsa</button>`}
    </div>
    <a class="info" href="${productUrl(id)}">
      <span class="name">${p.name}</span>
      <span class="meta">${p.detail}</span>
      <span class="price">${money(p.price)}</span>
    </a>
  </article>`;
}

// "Añadir" rápido desde la tarjeta (las piezas con talla se añaden sin talla y se elige en la bolsa)
document.addEventListener("click", e => {
  const btn = e.target.closest(".prod .add");
  if (!btn) return;
  e.preventDefault();
  if (!addToCart(btn.closest(".prod").dataset.id)) return;
  btn.textContent = "Añadido ✓"; btn.classList.add("done");
  setTimeout(() => { btn.textContent = "+ Añadir a la bolsa"; btn.classList.remove("done"); }, 1500);
});

/* ---------- Animación sutil al filtrar ----------
   swapGrid: desvanece la rejilla, vuelve a dibujarla y hace entrar
   las tarjetas una tras otra. animateIn: solo las tarjetas nuevas. */
const REDUCED_MOTION = matchMedia("(prefers-reduced-motion: reduce)").matches;
function animateIn(grid, from = 0) {
  if (REDUCED_MOTION) return;
  [...grid.children].slice(from).forEach((el, i) => {
    el.style.setProperty("--i", Math.min(i, 11));
    el.classList.remove("enter"); void el.offsetWidth; el.classList.add("enter");
  });
}
function swapGrid(grid, draw) {
  if (REDUCED_MOTION) { draw(); return; }
  grid.style.minHeight = grid.offsetHeight + "px";           // evita saltos mientras cambia
  grid.classList.add("swap-out");
  clearTimeout(grid._swapT);
  grid._swapT = setTimeout(() => {
    draw();
    grid.classList.remove("swap-out");
    animateIn(grid);
    setTimeout(() => { grid.style.minHeight = ""; }, 650);
  }, 160);
}
