# Generador de imágenes de combos (v15.1)

Crea `img/COMBO-N01..N04.jpg` (800x600, se guardan a 1200x900) con las fotos reales de cada producto.
No se publica en la web (carpeta `_archivo`).

1. Edite la lista `C` en `gen.py` si cambia el contenido de un combo (código de foto, nombre, presentación).
   Producto sin foto: ponga `None` y sale una ilustración de chispa.
2. `python3 gen.py` → crea `COMBO-N0x.html`.
3. `node shot.js` (requiere Playwright) → crea `COMBO-N0x.png`; conviértalos a JPG (calidad 84) en `img/`.

La franja superior de la imagen va vacía a propósito: ahí la web pone las etiquetas del código y "Promoción".
El precio NO va en la imagen: lo muestra la tarjeta y se actualiza desde la pestaña PVP.
