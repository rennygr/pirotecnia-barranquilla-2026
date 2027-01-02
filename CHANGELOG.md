# CHANGELOG — Pirotecnia Barranquilla Web 2026

## v16.1 — 2027-01-02
- **Aviso de trayectoria** (pedido del usuario): "Desde 2016 iluminando la Navidad y las fiestas del Atlántico". Va en la portada, debajo del subtítulo, con una estrella, y en el pie de página.
- Solo texto y estilo (bloque CSS "v16.1" al final del `<style>`). No cambian precios, catálogo, carrito, pedido, domicilio, aviso +18 ni Apps Script.

## v16.0 — 2027-01-02
- **Rediseño visual "Noche de fuegos"** (pedido del usuario: "mucho más bonito", mirando la competencia). Tema oscuro con degradado dorado → naranja → fucsia. Solo presentación: **no cambian** precios, catálogo, inventario, carrito, formulario del pedido, cálculo del domicilio, aviso +18, WhatsApp ni Apps Script (los 4 bloques de JavaScript anteriores quedan idénticos y todos los `id` se conservan).
- **Encabezado:** ícono de marca, menú de secciones en computador (Categorías, Catálogo, Cómo pedir, Preguntas) y se compacta al bajar.
- **Portada en dos columnas:** título grande con "2026" en degradado, botones más visibles (WhatsApp con su ícono) y tarjeta de **combo destacado** (Combo Familiar, `img/COMBO-N02.jpg`) con su precio leído del catálogo (`data-promo="combo-familiar"`, el mismo de las promociones). Chispas animadas solo con CSS, apagadas si el cliente pidió menos animación.
- **"Cómo comprar"** con íconos (mismo texto).
- **Sección nueva "Compra por categoría":** 8 botones con foto (Combos, Tortas, Volcanes y fuentes, Golpes, Bengalas y humo, Varas y lanzadores, Luces y chispas, Giratorios y piso). Usan el mismo selector de categorías (`#categorySelect`), así que el filtro, los chips y el conteo siguen igual. En celular se deslizan de lado.
- **Tarjetas de producto:** cuerpo oscuro, foto sobre blanco, precios en dorado, botón "Agregar" en degradado, etiquetas de estado legibles.
- **Secciones nuevas al final:** "Cómo pedir" (3 pasos), franja "¿No ves lo que buscas?" con WhatsApp y **Preguntas frecuentes** (6, con `<details>`, sin JavaScript). Solo dicen lo que ya decía la página (domicilio, $1.500/km negociable, anticipo del domicilio, Bancolombia o Nequi, ahorro de combos, +18 y Ley 2224 de 2022).
- **Pie en columnas** con los mismos datos.
- El **formulario del pedido sigue claro** (fondo blanco) para leer y llenar mejor.
- Código: bloque CSS "CAPA VISUAL v16.0" al final del `<style>` y `<script>` "VISUAL v16.0" al final del `<body>`. Para revertir: volver a v15.14 en git.
- Probado en Chrome sin interfaz (celular 390 px y computador 1366 px), con Apps Script y WhatsApp interceptados: filtros por categoría, combo destacado, agregar al pedido, abrir el formulario, registrar (1 envío) y armar el mensaje de WhatsApp; sin errores de JavaScript. **Sin probar:** en teléfonos reales y con el Apps Script en vivo.

## v15.14 — 2026-12-31
- **3 fotos nuevas** enviadas por el usuario, sin fondo, a 1200×900 sobre blanco:
  - **Super Rayo (POL-075)**: caja x6 y un rayo suelto. Los otros dos rayos de la foto original venían cortados y se quitaron.
  - **Fuente Pavo Real (POL-074)**: la original medía 514×508, se amplió 4 veces con el modelo EDSR.
  - **Bengala Portuaria (POL-071)**: reemplaza la ilustración.
- **Super Rayo y Fuente Pavo Real con ficha propia** (PROD-055 en Golpes & Estallidos, PROD-054 en Volcanes & Fuentes). Antes salían en "Nuevos" sin foto. Precios = PVP: Super Rayo caja x6 $35.000 y unidad $7.000; Pavo Real $80.000.
- **Combos:** Chispa y Familiar todavía usaban las fotos anteriores a v15.11; las 4 imágenes se rehicieron con las fotos actuales y el producto entero, sin recortar. Mini bazuka sigue con ilustración.
- **Estilo (bloque "CAPA VISUAL v15.14" del CSS):** encabezado arriba de la portada, portada con dos botones, franja "cómo comprar", promociones en blanco, tarjetas limpias con la foto integrada, etiquetas de estado más legibles, precio sin repetir, ícono real de WhatsApp y sin emojis en títulos y botones.
- Los productos sin foto muestran su nombre y "Foto próximamente" en vez del código.
- Las fotos del catálogo llevan `?v=15.14` (constante `IMG_V`): al reemplazar una foto con el mismo nombre, subir ese número para que nadie vea la copia vieja.
- No cambian precios, inventario, carrito, domicilio, aviso +18 ni Apps Script. Siguen sin foto: Mini bazuka, Mata burro, Mini soplona, Mascleta y Mariposa.

## v15.13 — 2026-12-30
- **5 fotos reales** con fondo blanco, sacadas del Word enviado por el usuario, a 1200×900:
  - **Torta 25 Luces (POL-046)**: caja "La Amazonía". No tenía foto.
  - **Torta 36 Luces (POL-062)**: caja "El Peñol". No tenía foto.
  - **Torta 49 Luces (POL-065)**: caja "Filandia". No tenía foto.
  - **Bengala de Humo Grande (POL-069)**: rosada y azul (antes solo azul).
  - **Bengala de Humo Pequeña (POL-070)**: roja, en lugar de la ilustración.
- **La Torta 36 ahora se llama "Torta 36 Luces El Peñol"** en la web. En PVP sigue como "Torta 36 luces" (no cambiar esa fila). El nombre debe empezar por "Torta 36 Luces" para que el pedido web se empareje en Ventas.
- **Combos:** imágenes de Combo Fiesta (Torta 25) y Combo Premium (Torta 36 El Peñol) rehechas con las fotos reales de las tortas; sus otros productos usan las fotos de v15.11. Mini bazuka sigue con ilustración.
- **Promociones:** la tarjeta "Torta 100 tiros" muestra las tortas de 25, 36 y 49, y la de bengalas de humo muestra las dos bengalas.
- No cambian precios, estados, carrito ni Apps Script. Siguen sin foto: Mini bazuka, Mata burro y Mini soplona; con ilustración: Bengala Portuaria.

## v15.12 — 2026-12-29
- **Soplona 30 Tiros disponible en la web** aunque el Inventario del sheet la marque agotada (pedido del usuario: 100 unidades solo para la web). El inventario, las compras y las ventas no se tocan.
- Campo nuevo `"stock_web": 100` en el catálogo: mientras sea mayor que 0, la web ignora el estado del Inventario para ese producto. No se descuenta con los pedidos ni muestra la cantidad al cliente. Para volver al inventario real, borrar el campo. La columna D de PVP sigue mandando.

## v15.11 — 2026-12-29
- **14 fotos nuevas con fondo blanco**, sacadas del PDF enviado por el usuario, todas a 1200×900 (4:3, la proporción de la tarjeta) para que no se recorte el producto:
  - Reemplazan la foto anterior: Volcán Pequeño (POL-001), Cuco Pequeño (POL-007), Cuco Grande (POL-008), Fuente Triangular (POL-009), Chispita Mariposa (POL-010), Rosita (POL-014), Barrilito (POL-017), Fosforito (POL-033), Martillo (POL-037), Metralleta (POL-040), Torta 100 (POL-049) y Bazuka Grande (POL-072).
  - **Cohete Silbador (POL-067)**: no tenía foto.
  - **Bengala de Humo Grande (POL-069)**: foto real en lugar de la ilustración. La foto es de la azul.
- Siguen con ilustración: Bengala de Humo Pequeña (POL-070) y Portuaria (POL-071).
- No cambian precios, productos ni estados. Las fotos anteriores quedan en el historial de git (v15.10).

## v15.10 — 2026-12-27
- **Bengalas de humo con su color:** Grande "Colores disponibles: azul y rosado." y Pequeña "Color disponible: rojo." (confirmado por el usuario). El texto está en el campo `detalle` del catálogo: hay que cambiarlo a mano cuando se venda un color o llegue otro.

## v15.9 — 2026-12-27
- **Bengalas de Humo (Grande y Pequeña):** la nota bajo el nombre dice "Ideal para revelación de sexo y eventos deportivos. Colores surtidos: pregunta cuáles hay disponibles." (antes: "el color no se escoge").
- El buscador también busca en esa nota: "revelación" o "deportivos" muestra las bengalas de humo.

## v15.8 — 2026-12-27
- **Mariposa y Helicóptero vuelven a mostrarse, como "Agotado"** (antes se ocultaban), para que el cliente sepa que se vendieron. **Fuente Triangular** también queda fija como "Agotado" porque no viene más.
- Campo nuevo `"agotado_fijo": true` (reemplaza a `"retirado"`): el producto sale Agotado aunque PVP o el Inventario digan otra cosa, y no se puede agregar al pedido. Para volver a venderlo, borrar ese campo y poner `"stock": "Disponible"`.

## v15.7 — 2026-12-27
- **Producto nuevo: Torta 30 Luces**, unidad **$72.000** (POL-073), en Tortas & Espectáculos Aéreos, etiqueta "Nuevo 2026" (compra #11). Precio = PVP (A = "Torta 30 luces", B vacío). Foto `img/POL-073.jpg` = "Urano 30 tiros", recortada de la foto propia del catálogo anterior (`_archivo/img/POL-048.jpg`).
- **Retirados de la web: Mariposa y Helicóptero** (ya no hay). La Chispita Mariposa es otro producto y sigue. Las filas de PVP no se tocan porque el control de ventas las usa.
- Campo nuevo `"retirado": true` en el catálogo: oculta el producto aunque siga en PVP. Para volver a venderlo, borrar ese campo.
- Incluye v15.4 (Bengalas & Humo), v15.5 (Fuente Triangular) y v15.6 (Bazuka Grande), que no se habían publicado.

## v15.6 — 2026-12-27
- **Producto nuevo: Bazuka Grande 888 Tiros**, unidad **$190.000** (POL-072), en Varas & Lanzadores, etiqueta "Nuevo 2026" (compra #10 del 27-dic). Precio = PVP (A = "Bazuka grande 888 tiros", B = "Unidad").
- Foto `img/POL-072.jpg` ("Gatling Barrage"), enviada por el usuario; se dejó un solo tubo porque el precio es por unidad (la original mostraba 3).
- La Torta 49 Luces (misma compra) ya estaba en la web a $110.000; no cambia.
- Incluye v15.4 (Bengalas & Humo) y v15.5 (Fuente Triangular), que no se habían publicado.

## v15.5 — 2026-12-27
- **Producto nuevo: Fuente Triangular**, unidad **$75.000** (POL-009), en Volcanes & Fuentes, etiqueta "Nuevo 2026" (compra #8 del 23-dic). Precio = PVP (A = "Fuente Triangular", B = "Unidad"); si se cambia ese texto, la web la oculta de su categoría y la muestra en "Nuevos" sin foto.
- Foto: `img/POL-009.jpg`, recuperada de `_archivo/img` (en el catálogo anterior POL-009 era "Fuente Festival / Triangular").
- **Precios de respaldo de las bengalas igualados a PVP de hoy**: humo grande $22.000→$45.000, humo pequeña $15.000→$30.000, portuaria $38.000→$50.000.
- Incluye la v15.4 (Bengalas & Humo), que no se había publicado.

## v15.4 — 2026-12-20
- **Productos nuevos: Bengalas & Humo** (categoría nueva, etiqueta "Nuevo 2026"; compra #7 a Ricardo Osorio del 19-dic):
  - Bengala de Humo Grande, unidad **$22.000** (POL-069). Colores surtidos.
  - Bengala de Humo Pequeña, unidad **$15.000** (POL-070). Colores surtidos.
  - Bengala Portuaria, unidad **$38.000** (POL-071).
  - Precios = PVP filas 44-46 (A = "Bengala de humo grande" / "Bengala de humo pequeña" / "Bengala portuaria", B = "Unidad"). Si se cambia el texto de A o B en PVP, la web deja de encontrarlas y las oculta.
  - Sin foto real: `img/POL-069.jpg`, `POL-070.jpg` y `POL-071.jpg` son **ilustraciones** (llevan el texto "Imagen ilustrativa"). Se reemplazan subiendo la foto con el mismo nombre.
  - Nota corta bajo el nombre ("Colores surtidos (el color no se escoge)" / uso al aire libre), campo nuevo `detalle` del catálogo.
- **Chip "💨 Bengalas & Humo"** en los filtros y enlace directo `?categoria=bengalas`.
- **5.ª tarjeta de promoción "Bengalas de humo de colores"** con precio "Desde" calculado (la bengala disponible más barata). En computador van 5 en fila; tablet 3 o 2; celular deslizable como antes.
- **Consejos de seguridad: 6 reglas** (se agregó: bengalas de humo y portuarias solo al aire libre, brazo estirado, lejos de la cara, nunca dentro de la casa o el carro).
- **Precios embebidos (respaldo) igualados a PVP del 20-dic.** Solo afectaba a quien abría la web cuando el Apps Script no respondía:
  - Combos: Chispa $56.000→$61.000, Familiar $110.000→$118.000, Fiesta $200.000→$215.000, Premium $470.000→$478.000.
  - Barrilito unidad $8.000→$10.000, Fosforito paquete x50 $25.000→$30.000, Metralleta unidad $1.600→$2.000.
  - Con esto la franja dorada dice "Ahorra hasta un 8%" (antes 13%, calculado con precios viejos).
- Probado con respuesta simulada del Apps Script con las filas reales de PVP: 42 precios empatados, 0 ocultos, 0 "Nuevos"; y sin Apps Script (respaldo): mismos precios.
- Sin cambios en carrito, domicilio, aviso +18, registro de pedidos ni Apps Script.

## v15.3 — 2026-12-10
- **Contador de temporada** bajo el encabezado: "Faltan X días para Navidad" con días, horas, minutos y segundos, y debajo cuántos días faltan para Año Nuevo. Hora de Colombia para todos los visitantes. Navidad = medianoche del 24; Año Nuevo = medianoche del 31. El día de la fiesta dice "¡Hoy es la noche!"; el 1 de enero muestra "¡Feliz Año Nuevo!"; se muestra del 1 de noviembre al 1 de enero y fuera de eso se oculta solo (sirve también para 2027 sin tocar nada).
- **"¡Últimas unidades!" y "Agotado" según el inventario real** (pestaña Inventario del sheet, columna Estado). Requiere el Apps Script de la web **v4.2** (`Codigo_web_v4.2.gs`, no va en el repo). Con la v4.1 la web sigue funcionando igual que antes, sin avisos de inventario.
  - "Quedan pocos" en Inventario → etiqueta **¡Últimas unidades!** (late suave; sin animación si el cliente pidió menos movimiento). El límite es la columna "Avisar si quedan ≤ (paq.)" del Inventario (5 paquetes por defecto, editable por producto).
  - "AGOTADO" → etiqueta **Agotado**, botón desactivado, no se puede agregar y se quita del carrito guardado. La promo de la franja oculta su precio.
  - Combos: 0 armables = Agotado; 1 o 2 = ¡Últimas unidades! (cálculo del bloque "COMBOS: CUÁNTOS SE PUEDEN ARMAR").
  - "Sin compras registradas" no se publica (no se oculta un producto por falta de un dato).
  - Si la columna D (Estado) de PVP tiene algo escrito a mano, eso manda sobre el inventario.
  - La web nunca recibe cantidades, solo el estado.
- Sin cambios en precios, carrito, domicilio, aviso de mayores de 18 ni registro de pedidos.

## v15.2 — 2026-12-09
- **Vista previa al compartir el enlace** (WhatsApp, Facebook): ahora sale la foto del Combo Familiar, título y descripción. Antes no había imagen (`og:image`).
- **Datos del negocio para Google** (schema.org `Store`): nombre, teléfono y zona de cobertura (Barranquilla y Soledad). No incluye dirección ni coordenadas.
- **SEO técnico:** `canonical`, `robots.txt` (excluye `_archivo/`) y `sitemap.xml`.
- **Página 404** propia (`404.html`) con botón al catálogo y a WhatsApp, en vez del error genérico de GitHub.
- **Búsqueda sin tildes:** "volcan" encuentra "Volcán", "pequeno" encuentra "Pequeño". También busca dentro del contenido de los combos ("traqui" muestra los combos que lo incluyen).
- **Enlaces directos por categoría o búsqueda** para publicaciones y estados: `?categoria=combos`, `?categoria=tortas`, `?buscar=volcan`. Se combinan con el vendedor: `?categoria=combos&v=natasha`.
- **Vendedor por primer nombre:** `?v=natasha` ahora selecciona "Natasha Gambin" (antes quedaba como "Otro").
- **Video de portada liviano:** no se descarga si el cliente tiene "ahorro de datos" o pidió menos animación; queda la imagen de portada. Se agregó `img/hero-poster.jpg` (52 KB), que faltaba (daba error 404). Se puede reemplazar por otra foto con el mismo nombre.
- **Accesibilidad:** la foto de cada producto se abre con teclado (Enter), el visor de fotos tiene botón "Cerrar" etiquetado y devuelve el foco; Escape cierra también la ventana del pedido; buscador y botones +/- con etiqueta para lectores de pantalla; el nombre del producto es un encabezado.
- Seguridad: nombre, categoría y presentación del producto se escapan antes de mostrarse (llegan del sheet en vivo).
- Sin cambios en precios, carrito, cálculo de domicilio, registro de pedidos ni Apps Script.

## v15.1 — 2026-12-09
- **Aviso de solo mayores de edad.** Ventana al entrar ("¿Eres mayor de 18 años?"); se recuerda 30 días en el navegador. Con "No" no deja ver el catálogo. Franja fija "Solo mayores de 18 años" bajo el banner, texto en el pie de página y casilla obligatoria "Confirmo que soy mayor de 18 años" antes de enviar el pedido (va también en el mensaje de WhatsApp y en el registro `mayor_edad`). Referencia: Ley 2224 de 2022, art. 8 (prohibición de manipulación por menores y personas en estado de embriaguez).
- **Imágenes de combos rehechas** (COMBO-N01..N04) con fotos reales de cada producto y el contenido exacto de la pestaña PVP. Antes listaban productos que el combo no trae (p. ej. Fosforito, Barrilito, Helicóptero) y precios viejos. Ya no llevan precio dentro de la imagen. Torta 25, Torta 36 y Mini bazuka salen con ilustración porque aún no tienen foto.
- **Combos: valor por separado y ahorro calculados** con los precios actuales de sus productos (antes eran cifras fijas y estaban desactualizadas: Chispa decía $61.000, real $64.000). El contenido del combo se toma también de PVP (columna B) cuando llega el precio en vivo. La franja "Ahorra hasta un X%" se calcula sola.
- **Precios embebidos al día con PVP:** Chispita Mariposa x12 $19.000→$22.000 y unidad $2.000→$2.500 (los otros 33 precios ya coincidían).
- **Vendedores del pedido:** Renny Gambin (por defecto), Natasha Gambin, Katiuska, IronHeart, Otro. Se retiró Natalia Luran (un enlace con `?vendedor=Natalia` sigue funcionando como "Otro").
- **WhatsApp:** se abre en el mismo clic de "Registrar y Pedir"; antes se esperaba ~1 s y Safari/iPhone podía bloquear la ventana. El registro en el sheet sigue enviándose en segundo plano.
- Fotos POL-001 (3,4 MB) y POL-019 (536 KB) reducidas a 116 KB y 100 KB, sin cambiar su aspecto.
- Seguridad: el texto de combos que llega del sheet se escapa antes de mostrarse.
- **Producto nuevo: Cohete Silbador** (Varas & Lanzadores, etiqueta "Nuevo 2026"): caja x12 paquetes $70.000 (POL-067C) y paquete x12 $7.000 (POL-067). Sin foto todavía (sale la ilustración genérica). En PVP debe ir como A="Cohete silbador", B="Caja x 12 paquetes" / "Paquete x 12".
- **Producto nuevo: Mini Soplona** (Varas & Lanzadores, "Nuevo 2026"): paquete x12 $70.000 (POL-068C) y unidad $7.000 (POL-068). Sin foto todavía. En PVP: A="Mini soplona", B="X 12" / "Unidad".
- **Franja de promociones (PR #5):**
  - **Franja «Promociones de temporada»** entre el encabezado y el buscador: 4 tarjetas (Combo Familiar, Torta 100 tiros, Domicilio Barranquilla y Soledad, Celebra seguro). En computador van en una fila; en celular se deslizan de lado, una tarjeta a la vez.
  - Los precios de las promos **no están escritos a mano**: se leen del catálogo (respaldo o PVP en vivo) y se actualizan cuando llegan los precios en vivo. Si el producto no existe o está agotado, la tarjeta oculta el precio.
  - Combo y Torta filtran el catálogo y bajan hasta los filtros (sin quedar tapados por el encabezado fijo); Domicilio abre WhatsApp; Celebra seguro despliega 5 consejos.
  - No cambia precios, carrito, cálculo de domicilio, Apps Script ni pedidos. Todo lo nuevo está marcado «v15.1» (bloque CSS, `<section class="promo-strip">` y un `<script>` aparte al final) para quitarlo fácil.

## v15.0 — 2026-12-05
- **Mejora visual (solo CSS).** Sin cambios en precios, catálogo, carrito, combos, Apps Script ni WhatsApp: todo lo que va después de `</style>` en `index.html` quedó idéntico a v14.2.
- Tipografía: Montserrat (títulos) + Inter (texto) desde Google Fonts, con respaldo a la fuente del sistema si no cargan.
- Tarjetas: fondo blanco, esquinas más redondeadas, sombra suave, zoom de la foto al pasar el mouse, botón "Agregar" dorado con texto oscuro (antes blanco sobre dorado, poco legible), selector de cantidad unificado.
- Precios en verde más oscuro (#15803d) para mejor contraste sobre blanco.
- Buscador con ícono de lupa, chips de categoría con estado activo negro/dorado, campos con foco dorado.
- Hero con título más grande y entrada animada; franja dorada con brillo; header con efecto vidrio.
- Móvil: header fijo compacto (antes ocupaba ~40% de la pantalla), chips en una sola fila deslizable, barra del carrito en una línea, fotos más bajas.
- Modal del pedido: entrada animada, campos más claros, ítems del carrito legibles en móvil. Corregido desbordamiento horizontal del formulario en celulares (el selector de sector se salía del recuadro).
- Accesibilidad: respeta "reducir movimiento" del sistema; contorno visible al navegar con teclado.
- Reversible: borrar el bloque "CAPA VISUAL v15.0" al final del `<style>` y las 3 líneas de Google Fonts del `<head>`.

## v14.2 — 2026-12-05
- **Orden del repositorio** (sin cambios en `index.html` ni en precios).
- Movidos a `_archivo/` los archivos que la web ya no usa: `catalogo_2026.js` (catálogo viejo, index.html no lo carga) y 32 archivos de `img/` sin referencia (COMBO-01..08, combo_1..4.png, 18 fotos POL-xxx de referencias retiradas, LEEME.txt, desktop.ini).
- `_archivo/` no se publica en GitHub Pages (Jekyll omite carpetas que empiezan con "_").
- Agregado `.gitignore` para `desktop.ini` (archivo de sistema de Windows/Google Drive).
- CHANGELOG reordenado: la entrada v14.1 estaba al final; ahora va en orden cronológico inverso.

## v14.1 — 2026-12-05
- Coordenadas de despacho actualizadas a Zona Franca de Barranquilla (nunca visible al cliente).
- Tarifa de domicilio ajustada a $1.500/km (era $3.000/km).
- Aviso: "Las entregas se realizan en el orden en que los pedidos son recibidos".
- Soporte para precios de combos dinámicos desde la pestaña PVP (separador "COMBOS").
- Función `aplicarCombos()` actualiza precios y ahorro de combos desde el Apps Script.

## v14.0 — 2026-12-05
- **Precios = pestaña PVP** del sheet "Compras Pólvora 2026" (única fuente). 20 productos / 35 presentaciones + 4 combos.
- Corregidos: 4 Golpes caja x20 $50.000→$45.000 · Barrilito caja x5→x6, unidad $10.000→$8.000 · Fosforito paq x50 $30.000→$25.000 · Helicóptero x6 $30.000→$25.000 · Mariposa: x12 $40.000 y unidad $5.000 (antes unidad $40.000).
- Nuevos: Mata Burro (x20 $45.000 / uni $3.000), Martillo (x50 $50.000 / uni $1.500), Torta 49 Luces $110.000, Torta 100 Luces $330.000, Metralleta unidad $1.600, Helicóptero unidad $5.000.
- Carga en vivo: solo acepta respuestas del Apps Script v4.0 (fuente "PVP"). Se ignora el catálogo viejo de 54 referencias, que estaba sobrescribiendo precios con valores desactualizados.
- Con el script v4: si una fila sale de PVP se oculta en la web; si se agrega una fila nueva en PVP aparece en la categoría "Nuevos".
- Carrito: se limpian del localStorage códigos que ya no existen (evita errores con carritos viejos).
- Seguridad: se retiró `costo_base` del HTML público.
- `catalogo_2026.js` no lo usa index.html; se deja sin cambios.

## v8.0 — 2026-11-24
- **Popup de detalle de producto:** clic en la foto de cualquier producto abre un popup con:
  - Foto ampliada del producto
  - Nombre, categoría y código
  - Descripción de qué hace el producto
- **Descripciones de todos los productos:** 42 descripciones agregadas (34 familias + 8 combos)
  - Cada producto tiene una descripción breve de qué es, qué efecto produce y para qué sirve
  - Basadas en investigación de pirotecnia colombiana y nombres/categorías del catálogo
- **Popup fácil de cerrar:** botón X, clic fuera del popup, o tecla Escape
- **Diseño del popup:** sigue esquema negro/dorado/blanco del sitio
- Cursor pointer en las fotos de productos (indica que son clickeables)
- CSS animado: fadeIn del overlay + slideUp del popup

## v7.0 — 2026-11-24
- **Rediseño de colores:** esquema blanco/negro/dorado aplicado en toda la página
- Header negro sólido con borde dorado
- Barra de carrito (cart bar) negra con texto dorado
- Botones principales: fondo negro, texto y bordes dorados
- Botón WhatsApp: fondo dorado, texto negro (invertido para destaque)
- Aviso de domicilio: fondo negro con borde y texto dorado
- Modal de pedido: borde dorado con sombra pronunciada
- Cards: bordes grises que cambian a dorado en hover con elevación
- Chips de categoría: fondo negro y dorado al seleccionar
- Fallback SVG: fondo negro con texto dorado (antes era blanco/crema)
- Inputs con focus dorado
- Transiciones y sombras refinadas para look premium
- **Entregable:** carpeta lista para GitHub Pages (no zip)
- **Sin cambios funcionales:** lógica de precios, carrito, WhatsApp, GPS intacta

## v6.1 — 2026-11-24
- **Nueva imagen:** POL-054.jpg (Bengala Harry / Bengala de Fuego) — encontrada en carpeta "Sin editar"
- **Auditoría completa de carpeta "Sin editar":** ~70 fotos revisadas visualmente una por una
- **Total imágenes:** 37 archivos (29 familias + 8 combos)
- **7 familias sin foto real** (usan SVG fallback): POL-019, POL-046, POL-050, POL-051, POL-053, POL-055, POL-056

## v6.0 — 2026-11-24
- Verificación y corrección de TODOS los precios (56 SKUs + 8 combos) contra lista oficial 2026
- Corrección de precios en precios_2026.js: POL-005/006, POL-011, POL-013, POL-015/016, POL-018, POL-021/022, POL-026, POL-028, POL-030/031, POL-034, POL-036, POL-039, POL-042, POL-052, COMBO-01 a COMBO-08
- Corrección de nombres de productos en catalogo_2026.js para coincidir con nombres oficiales
- Verificación cruzada: Google Sheet ↔ precios_2026.js ↔ catalogo_2026.js (3 fuentes, 100% consistentes)
- 37 imágenes de producto (29 familias + 8 combos)

## v5.0 — 2026-11-24
- Integración precios en vivo desde Google Sheets (fetch gviz CSV)
- Fallback estático si Google Sheets no responde (timeout 5s)
- Sistema de pedidos vía WhatsApp + Google Apps Script
- Catálogo agrupado por familias con presentaciones
- SVG fallback para imágenes faltantes
- 36 imágenes de producto

## v4.0 — 2026-11-23
- Optimización de fotos (800px, quality 80, strip metadata)
- Primera integración de imágenes reales de productos

## v3.x — 2026-11-23
- Estructura base del catálogo
- Sistema de combos
- Diseño responsive

## v2.0 — 2026-11-23
- Versión inicial del catálogo web
