/* Opción 1 · tarjetas, estantes con filtros y botón "Añadir" (necesita catalog.js y cart.js) */

// Tarjeta grande con foto (piezas destacadas)
function photoCard(id, p) {
  return `
  <article class="card" data-id="${id}">
    <div class="ph ${p.mock ? "mock" : ""}">
      ${p.tag ? `<span class="badge">${p.tag.toLowerCase()}</span>` : ""}
      <img src="${p.img}" alt="${p.name}" loading="lazy"/>
      ${p.alt ? `<img class="alt" src="${p.alt}" alt="" loading="lazy"/>` : ""}
      <button type="button" class="quick">Añadir a la bolsa</button>
    </div>
    <h3>${p.name}</h3>
    <div class="meta"><span>${p.detail}</span><span class="price">${money(p.price)}</span></div>
  </article>`;
}

// Tarjeta de producto de catálogo (chaquetas, sudaderas, accesorios)
function accCard(id, p) {
  return `
  <article class="acc" data-id="${id}">
    <div class="im ${p.mock ? "" : "photo"}">${p.tag ? `<span class="badge">${p.tag.toLowerCase()}</span>` : ""}<img src="${p.img}" alt="${p.name}" loading="lazy"/></div>
    <h3>${p.name}</h3>
    <p>${p.detail}</p>
    <div class="acc-foot"><span class="price">${money(p.price)}</span><button class="add-btn" type="button">Añadir</button></div>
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
  chips.addEventListener("click", e => { const b = e.target.closest(".chip"); if (!b) return; cur = +b.dataset.i; shown = pageSize; render(); });
  more.querySelector("button").addEventListener("click", () => { shown += pageSize; render(); });
  render();
  return {
    select(pred) { const i = options.findIndex(pred); if (i >= 0) { cur = i; shown = pageSize; render(); } },
  };
}

// "Añadir" en cualquier tarjeta
document.addEventListener("click", e => {
  const btn = e.target.closest(".card .quick, .acc .add-btn");
  if (!btn) return;
  e.stopPropagation();
  addToCart(btn.closest("[data-id]").dataset.id);
  const old = btn.textContent; btn.textContent = "Añadido ✓"; btn.classList.add("done");
  setTimeout(() => { btn.textContent = old; btn.classList.remove("done"); }, 1400);
});
