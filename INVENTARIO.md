# Inventario con Google Sheets

La tienda lee **existencias, precios y visibilidad** de una hoja de Google Sheets.
Solo la edita el personal; los clientes solo ven la página.

## 1. Crear la hoja (una sola vez)

1. Entra a <https://sheets.new> con la **cuenta de Google de la marca**.
2. **Archivo → Importar → Subir** y elige `inventario-plantilla.xlsx`.
   En "Ubicación de importación" elige **Reemplazar hoja de cálculo** y pulsa **Importar datos**.
3. Ponle nombre, por ejemplo *Inventario Valery Dermesropian*.
4. Revisa que haya dos pestañas: **Inventario** (no cambies ese nombre) e **Instrucciones**.
5. **Reemplaza las cantidades de ejemplo por las reales.**

## 2. Permisos

En el botón **Compartir**:

- **Personal que edita el inventario:** agrégalos por correo como **Editor**.
- **Acceso general:** *Cualquier persona con el enlace* → **Lector**.
  Es necesario para que la página pueda leer la hoja. Con eso nadie puede modificarla,
  pero cualquiera que tenga el enlace puede verla: **no pongas datos privados** (costos, proveedores, clientes).

## 3. Conectar la página

Copia el enlace de la hoja (Compartir → Copiar enlace) y pégalo en `inventory.js`, en **las dos opciones**:

```js
const INVENTORY_SHEET_URL = "https://docs.google.com/spreadsheets/d/…/edit";
```

Mientras ese valor esté vacío, la tienda usa `inventario.csv` (datos de ejemplo).

## 4. Uso diario

| Quiero… | Hago esto en la pestaña **Inventario** |
|---|---|
| Actualizar existencias | Cambio el número de cada talla (o de **Única** en pareos, toallas y bolsos). |
| Marcar una talla agotada | Pongo **0** (o la dejo vacía). En la tienda aparece tachada. |
| Ocultar un producto | **Visible = No**. Para volver a mostrarlo: **Sí**. |
| Cambiar un precio | Escribo el nuevo precio en USD (solo el número). |
| Eliminar un producto | Borro su fila. |
| Agregar un producto nuevo | Nueva fila con el siguiente **Nº** libre, ID único, Producto, Colección, Categoría, precio, existencias, **Visible = Sí** y **Foto** (enlace de Google Drive compartido como "Cualquier persona con el enlace"). |
| Registrar una venta | Al confirmar el pedido por WhatsApp, resto las unidades vendidas. |

Los cambios se ven en la página **al recargarla** (normalmente al instante; como mucho, 1 minuto).

## El número (Nº)

Cada prenda tiene un número fijo (columna **Nº**). Aparece pequeño en las fotos de su página en la tienda, en la bolsa y en el pedido de WhatsApp (por ejemplo *Top tejido con mostacilla [Nº 04]*). Sirve para encontrarla rápido en la hoja. **No cambies los números existentes.**

## Qué ve el cliente

- **Talla en 0:** tachada, no se puede elegir.
- **Todo en 0:** la prenda sale como **Agotado**, pasa al final de la lista y el botón cambia a **"Avísame cuando vuelva"** (por WhatsApp).
- **2 o menos unidades:** aviso de *"¡Últimas unidades!"*.
- **En la bolsa:** no deja pedir más de lo que hay. Si algo se agota mientras está en la bolsa, se marca y **no se incluye** en el pedido de WhatsApp.
