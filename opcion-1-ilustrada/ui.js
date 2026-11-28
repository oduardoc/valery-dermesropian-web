/* Opción 1 · tarjetas, estantes con filtros y botón "Añadir" (necesita catalog.js y cart.js) */
function productUrl(id) { return `producto.html?id=${encodeURIComponent(id)}`; }
// segunda foto al pasar el ratón: la de la modelo si existe
function altPhoto(id, p) { return p.alt || (p.mock && GALLERY[id] ? GALLERY[id][0] : ""); }

// Tarjeta grande con foto (piezas destacadas)
const soldOut = id => typeof isSoldOut === "function" && isSoldOut(id);
const lowStock = id => typeof isLowStock === "function" && isLowStock(id);
function photoCard(id, p) {
  const alt = altPhoto(id, p), out = soldOut(id), tag = out ? "agotado" : lowStock(id) ? "últimas unidades" : (p.tag || "").toLowerCase();
  return `
  <article class="card ${out ? "soldout" : ""}" data-id="${id}">
    <div class="ph ${p.mock ? "mock" : ""}">
      <a class="cover" href="${productUrl(id)}" aria-label="Ver ${p.name}"></a>
      ${tag ? `<span class="badge ${out ? "badge-out" : ""}">${tag}</span>` : ""}
      <img src="${p.img}" alt="${p.name}" loading="lazy"/>
      ${alt ? `<img class="alt" src="${alt}" alt="" loading="lazy"/>` : ""}
      ${out ? `<button type="button" class="quick" disabled>Agotado</button>` : `<button type="button" class="quick">Añadir a la bolsa</button>`}
    </div>
    <h3><a href="${productUrl(id)}">${p.name}</a></h3>
    <div class="meta"><span>${p.detail}</span><span class="price">${money(p.price)}</span></div>
  </article>`;
}

// Tarjeta de producto de catálogo (chaquetas, sudaderas, accesorios)
function accCard(id, p) {
  const alt = altPhoto(id, p), out = soldOut(id), tag = out ? "agotado" : lowStock(id) ? "últimas unidades" : (p.tag || "").toLowerCase();
  return `
  <article class="acc ${out ? "soldout" : ""}" data-id="${id}">
    <div class="im ${p.mock ? "" : "photo"}">
      <a class="cover" href="${productUrl(id)}" aria-label="Ver ${p.name}"></a>
      ${tag ? `<span class="badge ${out ? "badge-out" : ""}">${tag}</span>` : ""}
      <img src="${p.img}" alt="${p.name}" loading="lazy"/>
      ${alt ? `<img class="alt" src="${alt}" alt="" loading="lazy"/>` : ""}
      ${GALLERY[id] ? `<span class="model-tag">en modelo</span>` : ""}
    </div>
    <h3><a href="${productUrl(id)}">${p.name}</a></h3>
    <p>${p.detail}</p>
    <div class="acc-foot"><span class="price">${money(p.price)}</span>${out ? `<button class="add-btn" type="button" disabled>Agotado</button>` : `<button class="add-btn" type="button">Añadir</button>`}</div>
  </article>`;
}

/* Estante: chips de filtro + rejilla + "Ver más"
   options: [{ label, f: { cat, sub } | { cats: [...] } }] */
function makeShelf({ grid, chips, more, options, pageSize = 6, card }) {
  let cur = 0, shown = pageSize;
  chips.innerHTML = options.map((o, i) => `<button type="button" class="chip" data-i="${i}">${o.label}</button>`).join("");
  const list = () => {
    const f = options[cur].f;
    return f.cats ? f.cats.flatMap(c => productsWhere({ cat: c })) : productsWhere(f);
  };
  function render() {
    const l = list();
    grid.innerHTML = l.slice(0, shown).map(([id, p]) => card(id, p)).join("");
    chips.querySelectorAll(".chip").forEach((b, i) => b.classList.toggle("on", i === cur));
    const left = l.length - shown;
    more.style.display = left > 0 ? "" : "none";
    more.querySelector("button").textContent = `Ver más (${left})`;
  }
  chips.addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b || +b.dataset.i === cur) return;
    cur = +b.dataset.i; shown = pageSize;
    chips.querySelectorAll(".chip").forEach((c, i) => c.classList.toggle("on", i === cur));   // la pastilla cambia al instante
    swapGrid(grid, render);
  });
  more.querySelector("button").addEventListener("click", () => { const prev = shown; shown += pageSize; render(); animateIn(grid, prev); });
  render();
  return {
    select(pred) { const i = options.findIndex(pred); if (i >= 0 && i !== cur) { cur = i; shown = pageSize; swapGrid(grid, render); } },
  };
}

// "Añadir" rápido en cualquier tarjeta (la talla se elige en la bolsa o en la página de la prenda)
document.addEventListener("click", e => {
  const btn = e.target.closest(".card .quick, .acc .add-btn");
  if (!btn) return;
  e.preventDefault(); e.stopPropagation();
  if (!addToCart(btn.closest("[data-id]").dataset.id)) return;
  const old = btn.textContent; btn.textContent = "Añadido ✓"; btn.classList.add("done");
  setTimeout(() => { btn.textContent = old; btn.classList.remove("done"); }, 1400);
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
