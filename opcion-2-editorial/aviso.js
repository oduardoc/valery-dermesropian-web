/* =========================================================
   Aviso de "versión de prueba"
   Mientras SITE_TEST_MODE sea true:
   - se muestra una franja arriba de cada página, y
   - los pedidos de WhatsApp llevan una nota de que vienen de la versión de prueba.
   Para abrir la tienda de verdad: cambia a false (y quita la línea
   <meta name="robots" content="noindex"> de las páginas para que aparezca en Google).
   Este archivo es idéntico en las dos opciones.
   ========================================================= */
window.SITE_TEST_MODE = true;

if (window.SITE_TEST_MODE) {
  document.addEventListener("DOMContentLoaded", () => {
    const bar = document.createElement("div");
    bar.className = "test-banner";
    bar.setAttribute("role", "note");
    bar.textContent = "Versión de prueba · Los precios y las existencias son de ejemplo";
    bar.style.cssText = "position:relative;z-index:200;background:#F5C84C;color:#2A2522;text-align:center;" +
      "font:500 11px/1.3 system-ui,-apple-system,'Segoe UI',sans-serif;letter-spacing:.04em;padding:6px 12px";
    document.body.prepend(bar);
  });
}
