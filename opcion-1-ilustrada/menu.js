/* =========================================================
   Menú lateral (arriba a la izquierda) · igual en las dos opciones
   Necesita catalog.js. Marca esperada en la página:
     <div class="scrim" id="scrim"></div>
     <aside class="drawer" id="drawer"> ... <nav id="menuTree"></nav> ... </aside>
   Si la página define window.onMenuFilter(cat, sub), los enlaces
   de categoría filtran ahí mismo en lugar de navegar.
   ========================================================= */
function menuHref(cat, sub) {
  return `index.html?cat=${cat}${sub ? `&sub=${sub}` : ""}#piezas`;
}

function renderMenuTree(el) {
  const leaf = (href, label, cat, sub) =>
    `<a href="${href}"${cat ? ` data-cat="${cat}"` : ""}${sub ? ` data-sub="${sub}"` : ""}>${label}</a>`;
  const items = [
    `<li>${leaf(menuHref("all"), "Lo nuevo", "all")}</li>`,
    `<li class="hl">${leaf("colecciones.html", "Colecciones")}</li>`,
    ...CATEGORIES.map(c => !c.subs
      ? `<li>${leaf(menuHref(c.key), c.name, c.key)}</li>`
      : `<li class="has-subs">
           <div class="row">${leaf(menuHref(c.key), c.name, c.key)}
             <button type="button" class="tg" aria-expanded="false" aria-label="Mostrar ${c.name}">+</button></div>
           <ul class="subs">${c.subs.map(s => `<li>${leaf(menuHref(c.key, s.key), s.name, c.key, s.key)}</li>`).join("")}</ul>
         </li>`),
  ];
  el.innerHTML = `<ul class="tree">${items.join("")}</ul>`;
  el.addEventListener("click", e => {
    const tg = e.target.closest(".tg");
    if (tg) {
      const li = tg.closest("li"); const open = li.classList.toggle("open");
      tg.setAttribute("aria-expanded", open); tg.textContent = open ? "−" : "+";
      return;
    }
    const a = e.target.closest("a[data-cat]");
    if (a && typeof window.onMenuFilter === "function") {
      e.preventDefault();
      window.onMenuFilter(a.dataset.cat, a.dataset.sub || "");
      openMenu(false);
    } else if (e.target.closest("a")) {
      openMenu(false);
    }
  });
}

function openMenu(o) {
  document.getElementById("drawer")?.classList.toggle("on", o);
  document.getElementById("scrim")?.classList.toggle("on", o);
  document.body.style.overflow = o ? "hidden" : "";
}

document.addEventListener("DOMContentLoaded", () => {
  const tree = document.getElementById("menuTree");
  if (tree) renderMenuTree(tree);
  document.getElementById("scrim")?.addEventListener("click", () => openMenu(false));
  addEventListener("keydown", e => { if (e.key === "Escape") openMenu(false); });
});
