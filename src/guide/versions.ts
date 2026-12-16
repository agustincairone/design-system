// Guía: qué trajo cada versión del sistema, en simple, de la más nueva a la más vieja.
// Al publicar una versión nueva, se agrega arriba de todo.
export type Version = { v: string; date: string; items: string[] }

export const VERSIONS: Version[] = [
  { v: "v0.74.1", date: "16/12", items: ["Arreglo del desplegable (Select): al bajar por la lista con el dedo, saltaba de vuelta al principio cuando aparecía la flechita de arriba. Ahora queda donde la dejás. Con teclado anda igual que antes."] },
  { v: "v0.74.0", date: "12/12", items: ["InfoCard: count (el número entre paréntesis en gris al lado del título) e insight (lo que se lee del gráfico, en una caja gris al final).", "DotList (nuevo, de mood): lista de puntitos con el porcentaje y la cantidad; las filas se pueden abrir para ver con qué vinieron juntas.", "PagerTitle (nuevo): un título con flechas sin círculo para pasar al anterior o al siguiente (ej: el día abierto).", "OptionTile (nuevo): las fichas grandes de los pasos de una carga, en mosaico o una por fila.", "StepPanel (nuevo): los pasos de una carga en una caja de la página o en una hoja ahí mismo."] },
  { v: "v0.73.0", date: "11/12", items: ["Badge (etiquetas): 2px más de relleno arriba y abajo (4px, 24px de alto) y 2px menos a los costados (10px). Cambia en mood, pay, no-coke y gesture.", "Nuevo espacio box-xs-plus (10px), sólo para el relleno a los costados de las etiquetas."] },
  { v: "v0.72.0", date: "08/12", items: ["StatCard: el título en 15px (text-sm), como el de las cajas (cambia en no-coke y gesture).", "Loading (nuevo): mientras se trae algo adentro de una pantalla, el mismo círculo que gira de la pantalla de carga, centrado y sin texto. Reemplaza los \"Cargando...\" de pay y wine."] },
  { v: "v0.71.0", date: "07/12", items: ["Todas las piezas usan sólo los espacios y redondeos del sistema, con su nombre (gap-box-xs, rounded-box-m), nunca números sueltos. Los 6, 10 y 14px pasan al paso más cercano (8, 12 y 16); los redondeos de campos, botones, menús y carteles, a box-s (12), box-m (16), bar (4) o full. Se ve casi igual.", "Nuevo espacio box-3xs (2px), sólo para lo muy fino: grillas de puntitos, separaciones entre pedazos de una barra y el borde de adentro de un control."] },
  { v: "v0.70.1", date: "07/12", items: ["Arreglo: el paquete lleva el mismo número que la versión (antes decía siempre 0.1.0), así al publicar una app siempre baja la versión nueva del sistema y no una guardada de antes."] },
  { v: "v0.70.0", date: "07/12", items: ["InfoCard (de mood): la caja con título y una (i) que abre la explicación, sin hover; para gráficos y listas.", "Botón on-color: blanco con texto oscuro en los dos modos, para usar encima de un color fuerte (ej: Modificar en la ficha del día de mood)."] },
  { v: "v0.69.0", date: "06/12", items: ["Nuevo tamaño de letra text-7xl (72px) para el número grande de una ficha alta (ej: las rachas de mood): entre los 48 de pantalla y los 108 del número principal."] },
  { v: "v0.68.0", date: "05/12", items: ["Chips, ScoreChip y Badge con 2px más de relleno a cada costado (Chip y Badge 10px, ScoreChip 14px en los extremos): el texto ya no queda tan pegado al borde."] },
  { v: "v0.67.0", date: "05/12", items: ["mood pasa a neutro como outfit-tracker (negro en claro, blanco en oscuro), para que se destaque el color del humor."] },
  { v: "v0.66.0", date: "05/12", items: ["mood pasa al sistema: violeta (violet-500)."] },
  { v: "v0.65.0", date: "04/12", items: ["El precio se ve igual sea o no de afuera: ProductDetail ya no muestra \"sin impuestos ni envío\" (se va `price.note`; `abroad` queda como dato)."] },
  { v: "v0.64.0", date: "04/12", items: ["\"Dónde comprarlo\" vuelve a abrir Google Lens con la foto (el producto exacto), en vez de Google Shopping, que traía cualquier cosa."] },
  { v: "v0.63.0", date: "04/12", items: ["El botón de las fichas y de ProductDetail pasa a \"Dónde comprarlo\": abre Google Shopping de Argentina con el nombre (`productShopUrl`). ProductDetail ya no muestra el link guardado ni la lista de tiendas. El precio de la ficha vuelve a un tamaño más (gris) y sin la aclaración, que queda solo en ProductDetail."] },
  { v: "v0.62.0", date: "04/12", items: ["Precio de la ficha más chico y gris; si es de afuera, al lado y chiquito \"sin impuestos ni envío\" (`note` para cambiarlo). ProductDetail: solo el precio (sin fecha ni rótulo), \"Dónde comprarlo\" con las tiendas del precio (`price.sources`) y el link guardado solo si no hay tiendas, compacto y en gris."] },
  { v: "v0.61.0", date: "02/12", items: ["Fichas de producto con precio aproximado en pesos (`price`: de min a max). En ProductDetail, con la fecha en que se buscó y, si es de afuera, el aviso de que no suma impuestos ni envío."] },
  { v: "v0.60.0", date: "01/12", items: ["La categoría de las fichas lleva ✱ en vez de ✸."] },
  { v: "v0.59.0", date: "01/12", items: ["ProductDetail: la foto en un rectángulo apaisado (2:1) con multiply (el blanco de la foto se ve sobre el gris; en oscuro la caja va blanca). ProductPhoto con `multiply`."] },
  { v: "v0.58.1", date: "01/12", items: ["Las filas que te llevan a otro lado cortan el valor largo con … en vez de agrandar la hoja; las hojas con pasos nunca se ensanchan por un texto largo."] },
  {
    v: "v0.58.0",
    date: "01/12",
    items: [
      "Filas que te llevan a otro lado: ExpandRow con `onClick` (flecha ›), el valor actual a la derecha y `media` para una miniatura. Para editar algo ya cargado.",
      "Fichas de producto que se abren al tocarlas (`onOpen`), y ProductDetail: la hoja con la foto, la descripción, el link con su aviso y Buscar producto.",
    ],
  },
  {
    v: "v0.57.0",
    date: "30/11",
    items: ["Fichas de producto en gris (`inset`) con la foto en blanco en los dos modos; \"Buscar producto\" en `raised` y abrir el link en `secondary`. ProductPhoto con `surface` (inset o white)."],
  },
  {
    v: "v0.56.0",
    date: "30/11",
    items: ["Perfil con \"Eliminar cuenta\" opcional (`onDeleteAccount`) e inicio de sesión con \"Entrando...\" (`busy`), para pasar todas las apps a estas piezas."],
  },
  {
    v: "v0.55.0",
    date: "30/11",
    items: [
      "Stepper: variante `photo` para ir encima de una foto (28px, botones `raised` separados, valor opcional y un botón al final). Reemplaza al PhotoStepper; la caja para pegar la usa para el zoom.",
      "Nuevas piezas: ShareLinkCard (compartir con un link de solo lectura), ProfileCard + ProfileRow (perfil) y LoginScreen + GoogleIcon (inicio de sesión).",
    ],
  },
  {
    v: "v0.54.0",
    date: "30/11",
    items: [
      "Botón `raised`: lo que va encima de una caja gris (blanco en claro, stone-700 en oscuro), sin sombra ni borde.",
      "Fotos de producto sobre el primer gris (`inset`): si la foto no tiene fondo, se ve ese gris. Fichas en `card` (blanco en claro).",
      "Caja para pegar una imagen siempre gris, con los botones `raised`. Botones `raised` encima de la foto.",
    ],
  },
  {
    v: "v0.53.0",
    date: "30/11",
    items: ["Caja para pegar una imagen: \"Pegar otra\" y − + siempre blancos con borde finito, también en modo oscuro."],
  },
  {
    v: "v0.52.0",
    date: "30/11",
    items: ["Caja para pegar una imagen: `actions`, botones extra arriba de la foto (ej: \"Sacar fondo\" en wishlist)."],
  },
  {
    v: "v0.51.0",
    date: "30/11",
    items: ["Fotos de producto sobre blanco también en modo oscuro (ficha, caja para pegar y resumen vertical)."],
  },
  {
    v: "v0.50.0",
    date: "30/11",
    items: ["Fichas de producto: en modo oscuro \"Buscar producto\" va un gris más claro, para que se distinga de la ficha."],
  },
  {
    v: "v0.49.0",
    date: "30/11",
    items: ["Fichas de producto: \"Buscar producto\" (Google Lens) es un botón de todo el ancho abajo de la ficha, en vez del ícono encima de la foto. Sin editar ni borrar, la ficha queda solo para ver (ej: la wishlist compartida)."],
  },
  {
    v: "v0.48.0",
    date: "30/11",
    items: ["Caja para pegar una imagen: el zoom − + también en blanco, como \"Pegar otra\"."],
  },
  {
    v: "v0.47.0",
    date: "30/11",
    items: [
      "Caja para pegar una imagen: \"Pegar otra\" en blanco.",
      "Resumen vertical: la foto llena todo el ancho con fondo blanco, sin huecos a los costados.",
    ],
  },
  {
    v: "v0.46.0",
    date: "30/11",
    items: [
      "Fichas de producto con 8px de relleno, y buscar / abrir encima de la foto en gris clarito (las fotos suelen tener fondo blanco).",
      "Caja para pegar una imagen con los botones en gris clarito; en una hoja, cuadrada y marcando el alto.",
      "Resumen vertical: ocupa el alto que le deja la hoja y la foto se achica para entrar.",
    ],
  },
  {
    v: "v0.45.0",
    date: "29/11",
    items: [
      "wishlist pasa al sistema, con su rosa (pink-500).",
      "Piezas de wishlist: fichas de un producto (foto cuadrada entera con zoom, buscar en Google Lens y abrir el link) y caja para pegar una imagen, con Pegar otra y el zoom − + en una línea.",
      "Resumen antes de guardar, vertical: la imagen arriba de todo el ancho y los datos abajo.",
    ],
  },
  {
    v: "v0.44.0",
    date: "27/11",
    items: [
      "gesture pasa al sistema, con su teal. Ya no queda ninguna app afuera.",
      "Piezas de gesture: caja para subir un archivo, vista previa del archivo (o el estado vacío si no hay ninguno) y lista con ícono.",
      "El menú desplegable crece con lo que tiene adentro cuando se abre desde un botón de ícono (ej: el engranaje de gesture).",
    ],
  },
  {
    v: "v0.43.0",
    date: "27/11",
    items: ["Todas las pantallas terminan con lo último a 8px de la barra de abajo (o del botón flotante), como entre cajas."],
  },
  {
    v: "v0.42.0",
    date: "27/11",
    items: [
      "Número principal de una pantalla de 108, en puntitos (Doto): llena su caja, con el número al centro y lo de abajo pegado abajo. El número del afinador de LOOP vuelve a su tamaño.",
      "Filas que se abren adentro de una hoja: de lado a lado, como la lista que se edita (las recaídas de no-coke).",
      "Fichas de un dato: el número arriba a la izquierda y qué es abajo a la izquierda.",
      "Estado vacío con 40px de relleno, en todas las apps.",
    ],
  },
  {
    v: "v0.41.0",
    date: "26/11",
    items: [
      "Letra de 96 para el número principal de una pantalla (los días de racha de no-coke).",
      "Botón para deslizar más suave: el círculo sigue al dedo sin retraso, vuelve suave si lo soltás antes, y al llegar vibra y confirma enseguida.",
    ],
  },
  {
    v: "v0.40.0",
    date: "26/11",
    items: [
      "no-coke pasa al sistema, con su rojo (el mismo de borrar).",
      "Piezas de no-coke: número grande que gira, barra de progreso, fichas de un dato, carrusel de fichas y botón para deslizar.",
    ],
  },
  {
    v: "v0.39.0",
    date: "24/11",
    items: [
      "La hoja puede llevar un botón al lado de la cruz (el micrófono de pay). pay ya usa las hojas y el botón flotante del sistema.",
      "Hojas que miden siempre lo mismo: el caso más alto puede marcar el alto de todas (el aviso de link repetido de bookmarks), y lo que cambia mientras se mira se acomoda sin agrandar la hoja (al dictar un gasto en pay, el micrófono se achica).",
      "Final de página a 8px de la barra de abajo (screen-end-gap), para pantallas donde la caja principal ocupa el alto que sobra (registrar en outfit).",
    ],
  },
  {
    v: "v0.38.0",
    date: "23/11",
    items: ["Pantalla de carga al abrir la app, la misma en todas: un círculo que gira, el nombre de la app y su japonés, en claro y en oscuro. Reemplaza al \"Cargando...\"."],
  },
  {
    v: "v0.37.0",
    date: "23/11",
    items: ["Número que gira al aparecer (efecto tragamonedas): en un segundo frena en el monto real. Lo usan la deuda y el total del mes de pay."],
  },
  {
    v: "v0.36.0",
    date: "22/11",
    items: [
      "Lista que se edita (de bookmarks): cambiar el nombre ahí mismo, borrar, ítems de adentro y + Agregar al final.",
      "La misma lista en una hoja, con Cancelar y Confirmar (los gastos fijos de pay). Si hay cambios sin guardar, pregunta antes de salir.",
      "Filas que se abren con líneas y sangría, como la lista que se edita. Los montos quedan en una misma columna.",
    ],
  },
  {
    v: "v0.35.1",
    date: "22/11",
    items: [
      "Resumen antes de guardar en dos columnas: la imagen chica a la izquierda y todos los datos a la derecha.",
      "Los pasos de una hoja que piden un solo dato quedan centrados.",
    ],
  },
  {
    v: "v0.35.0",
    date: "22/11",
    items: [
      "Piezas de bookmarks: ficha y fila de link, campo de línea, botón de IA, botón flotante y píldora con íconos.",
      "Regla: la app instalable no lleva theme_color en el manifest.",
    ],
  },
  { v: "v0.34.0", date: "22/11", items: ["Las barras del celular toman el color de la página, en claro y en oscuro."] },
  {
    v: "v0.33.0",
    date: "21/11",
    items: [
      "El aviso va siempre abajo al centro.",
      "Hojas con pestañas que miden siempre lo mismo.",
      "Barra de abajo blanca, y de vidrio mientras pasa contenido por detrás.",
      "Campo con sugerencias. Los desplegables se abren siempre abajo y muestran hasta 6 opciones.",
    ],
  },
  {
    v: "v0.32.0",
    date: "21/11",
    items: ["Piezas de wine: buscador, estrellas, ficha alta, datos con puntaje, escala corta, hojas con pasos y filtro."],
  },
  { v: "v0.31.0", date: "20/11", items: ["La letra más chica es la de 11 (sale la de 10)."] },
  { v: "v0.30.0", date: "20/11", items: ["Letra de 11 para las fichas chicas."] },
  { v: "v0.29.0", date: "18/11", items: ["Bordes que se ven igual en claro y en oscuro."] },
  { v: "v0.28.0", date: "18/11", items: ["La guía se ordena por grupos, sin páginas de comparación."] },
  { v: "v0.27.0", date: "18/11", items: ["Chips a 4px uno del otro, letra de 30 y botón de texto rojo para cancelar."] },
  { v: "v0.26.0", date: "18/11", items: ["Letras de 36 y 48 para los números grandes de LOOP."] },
  {
    v: "v0.25.0",
    date: "18/11",
    items: [
      "Escalas de letra y de espacios completas.",
      "Al pasar el mouse, todo se aclara un tono.",
      "Filas que se abren, casillas y menú desplegable más cómodo.",
    ],
  },
  { v: "v0.24.0", date: "18/11", items: ["Texto base de 15 y títulos de hoja de 18."] },
  { v: "v0.23.0", date: "18/11", items: ["Botón blanco, para las flechas que cambian de mes."] },
  {
    v: "v0.22.0",
    date: "17/11",
    items: ["Bordes de los campos que se ven sobre el fondo claro.", "Pestañas con la rayita del color de la app.", "pay vuelve al verde."],
  },
  { v: "v0.21.0", date: "17/11", items: ["El fleje se acomoda en pantallas angostas."] },
  { v: "v0.20.0", date: "17/11", items: ["Fecha en vivo en el fleje, línea de puntitos y acordeón flotante."] },
  { v: "v0.19.0", date: "17/11", items: ["Fleje y títulos de sección.", "Página de Reglas en la guía."] },
  {
    v: "v0.18.0 a v0.18.4",
    date: "17/11",
    items: ["En oscuro, cada capa es un poco más clara que la de abajo.", "Ajustes de la hoja y de la barra de abajo en el celular."],
  },
  { v: "v0.17.0", date: "17/11", items: ["El iPhone ya no hace zoom al tocar un campo."] },
  { v: "v0.16.0", date: "17/11", items: ["Un solo negro transparente detrás de las hojas, y colores de todo bien y de atención.", "No queda ningún color a mano."] },
  { v: "v0.15.0", date: "16/11", items: ["El mismo borde para los campos y los divisores."] },
  { v: "v0.14.0 y v0.14.1", date: "16/11", items: ["outfit pasa a gris neutro.", "Al abrir una hoja, la cruz ya no queda marcada."] },
  { v: "v0.13.0 a v0.13.3", date: "16/11", items: ["Estado vacío y nombre de los campos.", "Aro blanco en oscuro para lo elegido."] },
  { v: "v0.12.0", date: "16/11", items: ["Barra de abajo."] },
  { v: "v0.11.0 a v0.11.2", date: "16/11", items: ["Hojas desde abajo y confirmación."] },
  { v: "v0.10.0", date: "16/11", items: ["Colores y tira de días (de outfit)."] },
  { v: "v0.9.0", date: "16/11", items: ["Fichas con foto."] },
  { v: "v0.8.0", date: "16/11", items: ["Botones de 40px, Cancelar suave y Agregar con borde punteado."] },
  { v: "v0.7.0", date: "16/11", items: ["Botón principal deshabilitado en gris y chip con cruz."] },
  { v: "v0.6.0", date: "16/11", items: ["Pestañas (de outfit)."] },
  { v: "v0.5.0", date: "16/11", items: ["Chips."] },
  { v: "v0.4.0", date: "16/11", items: ["Una sola píldora, en dos tamaños."] },
  { v: "v0.2.0 y v0.3.0", date: "16/11", items: ["Las piezas de outfit, para comparar con las del sistema."] },
  { v: "v0.1.0", date: "15/11", items: ["Primera versión: el sistema como paquete para las apps."] },
]
