# EA Soluciones

[Portafolio en español](https://njua4551-commits.github.io/ea-demos/) · [English portfolio](https://njua4551-commits.github.io/ea-demos/en.html)

| Muestra | Español | English |
|---|---|---|
| Sitios web | [Web](web/) | [Websites](web/en.html) |
| Catálogo | [Catálogo](catalogo/) | [Catalogue](catalogo/en/) |
| Menú QR | [Menú](menu-qr/) | [Menu](menu-qr/en/) |
| Inventario | [Excel](excel/) | [Excel](excel/en.html) |
| Automatización | [n8n](n8n/) | [n8n](n8n/en.html) |
| Video | [Galería](video/) | [Gallery](video/en.html) |

Para probar, ejecutá `python3 -m http.server 8000 --bind 127.0.0.1` en la raíz. Revisá ambas variantes, los enlaces compartidos y la reproducción en móvil antes de publicar. Las muestras de pedidos usan datos de demostración.

## Edición y pruebas locales

Abrí `http://127.0.0.1:8000/`. No hace falta compilar ni instalar dependencias. La portada y los elementos de navegación comunes usan `ea.css`. Cada muestra tiene su propia carpeta. Conservá los enlaces directos en los dos idiomas.

En ambas portadas, alterná entre menú, hotel e inventario con el selector de `portada.js`. Comprobá que se vea una sola captura, que el enlace abra la muestra en el idioma elegido y que las seis opciones de la galería sigan accesibles al desactivar JavaScript. Las vistas previas de `vistas/` son capturas WebP de 1120 × 630 de las propias demos.

- **Menú QR:** los dos `app.js` contienen los platos en cada idioma. Mantené el mismo ID, precio e ilustración en ambos. `events.js` controla búsqueda, categorías y pedido. Buscá «pina», agregá el licuado y volvé a las bebidas desde el carrito: el total sigue en C$73.50 con el 5 % de servicio. Esc debe devolver el foco al control que abrió el carrito.
- **Catálogo:** cada artículo lleva su precio en centavos en `data-cents`. Si cambiás un precio, actualizá también el importe visible en ambas páginas. Una unidad de cada producto suma C$165.50. La vista previa del chat es local; cerrarla no borra el pedido.
- **Excel:** `data-target` y `data-cents` alimentan el cálculo en pantalla. Al sumar ocho unidades al café, el costo pasa de C$2,282.00 a C$962.00. Reiniciar recupera los valores iniciales. La simulación no modifica los archivos descargables.
- **n8n:** al activar el aviso duplicado se reciben tres avisos, se omite uno y quedan dos ventas. También se admite la ruta anterior `n8n/?lang=en`.
- **Web:** `web/sites.js` gestiona las tres simulaciones. Probá dos noches en la suite (US$290), una cita en sábado (inválida) y dos mochilas (US$108). Ninguna acción genera reservas ni pagos.
- **Video:** comprobá filtros, apertura, pausa al cerrar y devolución de foco. Conservá los créditos y la ruta `video/#zuvo`.
