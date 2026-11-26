/* Opción 2 · tarjetas de producto y botón "Añadir" (necesita catalog.js y cart.js) */
function prodCard(id, p) {
  return `
  <article class="prod" data-id="${id}">
    <div class="ph ${p.mock ? "" : "dark"}">
      ${p.tag ? `<span class="tag">${p.tag}</span>` : ""}
      <img src="${p.img}" alt="${p.name}" loading="lazy" class="${p.mock ? "mock" : ""}">
      ${p.alt ? `<img class="alt" src="${p.alt}" alt="" loading="lazy">` : ""}
      <button type="button" class="add">+ Añadir a la bolsa</button>
    </div>
    <div class="info">
      <span class="name">${p.name}</span>
      <span class="meta">${p.detail}</span>
      <span class="price">${money(p.price)}</span>
    </div>
  </article>`;
}

document.addEventListener("click", e => {
  const btn = e.target.closest(".prod .add");
  if (!btn) return;
  addToCart(btn.closest(".prod").dataset.id);
  btn.textContent = "Añadido ✓"; btn.classList.add("done");
  setTimeout(() => { btn.textContent = "+ Añadir a la bolsa"; btn.classList.remove("done"); }, 1500);
});
