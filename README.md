# Valery Dermesropian · Propuestas de página web

Dos prototipos de tienda online para la marca de resortwear **Valery Dermesropian**.

**Ver en línea:** <https://oduardoc.github.io/valery-dermesropian-web/> (versión de prueba, no aparece en buscadores)

| Opción | Carpeta | Estilo |
|---|---|---|
| 1 · Ilustrada | [`opcion-1-ilustrada/`](opcion-1-ilustrada/index.html) | Cálida y artesanal: papel crema, manchas de color, tipografía caligráfica. |
| 2 · Editorial | [`opcion-2-editorial/`](opcion-2-editorial/index.html) | Minimalista en blanco y negro, fotos a pantalla completa, estilo casa de moda. |

`index.html` (en la raíz) es una portada para elegir entre las dos.

## Cómo verlas

**Opción rápida:** descarga el repositorio (botón verde **Code → Download ZIP**), descomprímelo y abre `index.html` con doble clic.

**Con un servidor local** (recomendado, se comporta igual que en internet). Desde la carpeta del proyecto:

```bash
python -m http.server 5178
```

y abre <http://localhost:5178/> en el navegador.

## Qué incluye cada opción

- **Portada** con colecciones, piezas destacadas, estampados, hecho a mano y la sección *El sueño* (Rawayana).
- **Menú** (arriba a la izquierda): Lo nuevo, Colecciones, Trajes de baño, Tejido a mano, Ropa de playa,
  Chaquetas y sudaderas (chaquetas cortaviento, sudaderas) y Accesorios (pareos, toallas, bolsos de viaje).
- **Página de Colecciones** (`colecciones.html`): Margarita & Tucacas, Los Roques & Canaima, Caribe & Postcard y Venezuela,
  cada una con sus estampados, sus piezas y fotos de campaña.
- **Página de cada prenda** (`producto.html?id=…`): fotos (en modelo cuando existen), talla, cantidad, añadir a la bolsa,
  preguntar por WhatsApp, detalles y piezas de la misma colección.
- **Bolsa de compras** (`carrito.html`): tallas, cantidades, total y botón **Enviar pedido por WhatsApp**, que abre WhatsApp
  con el pedido escrito para el número de la tienda.

## Inventario

Existencias, precios y visibilidad se manejan desde Google Sheets. Guía paso a paso: [`INVENTARIO.md`](INVENTARIO.md). Plantilla: `inventario-plantilla.xlsx`.

## Archivos importantes

- `catalog.js` — productos, precios, categorías del menú y colecciones (igual en las dos opciones).
- `cart.js` — lógica de la bolsa y número de WhatsApp de la tienda.
- `inventory.js` — lee el inventario de Google Sheets (aquí se pega el enlace de la hoja).
- `inventario.csv` — inventario de ejemplo que se usa mientras no hay hoja conectada.
- `menu.js` — menú lateral.

## Notas

- Es un **prototipo de diseño**: los **precios son de ejemplo** y hay textos de relleno (prensa, direcciones de pop-ups).
- Las fotos e ilustraciones vienen de los catálogos públicos de la marca y son propiedad de Valery Dermesropian.
