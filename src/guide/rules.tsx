// Guía: "Reglas" = las decisiones del sistema en un solo lugar. Toda app nueva las sigue.

const RULES: { title: string; items: string[] }[] = [
  {
    title: "Colores",
    items: [
      "Sólo colores del sistema: un token o un paso de la escala (stone para los grises). Nunca un color a mano ni uno intermedio.",
      "Cada app tiene un solo color de acento. outfit-tracker usa neutro (negro en claro, blanco en oscuro). El rojo es sólo para borrar y errores.",
      "Divisores y bordes adentro de las cajas: stone-200 en claro y stone-800 en oscuro (border). Lo que va apoyado en la página (campos, botones con borde, chips, el selector de tema) lleva el borde input: stone-300 en claro, porque el stone-200 es el mismo gris que la página y no se vería; en oscuro, stone-800 igual que el resto. Así todo borde se ve igual en claro y en oscuro.",
      "Un solo negro transparente: overlay, el fondo detrás de las hojas.",
      "Al pasar el mouse, todo se pone un tono MÁS CLARO de lo que es, nunca más oscuro (en claro y en oscuro): lo gris pasa a blanco; en oscuro, la caja pasa a stone-800 y lo gris a stone-700. El color de la app y el rojo pasan a su tono más claro (brand-hover, destructive-hover). Única excepción: lo blanco en modo claro, que no puede aclararse, va a stone-100. Los textos e íconos grises no siguen esta regla: al pasar el mouse van siempre hacia más contraste (negro en claro, blanco en oscuro).",
      "El color blanco (puntitos, círculos de color) lleva siempre un borde gris de 1px. En oscuro, también el negro.",
      "Los logos de los sitios (en las fichas de un link) van con el paso de la escala más parecido al color del logo: Twitter sky-500, YouTube red-600. Son datos, como los colores de las prendas.",
    ],
  },
  {
    title: "Modo oscuro",
    items: [
      "Mamushka: cada capa que va encima es un paso más clara. Página 950, tarjeta 900, adentro 800 (inset, tile), encima 700 (raised), encima 600 (raised-2).",
      "Nunca poner algo más oscuro encima de algo más claro.",
      "Si un fondo de adentro coincide con el color del divisor y no se ve, se usa el color de la tarjeta.",
      "Lo elegido (fichas, círculos de color) se marca con borde blanco en oscuro y con el color de la app en claro.",
    ],
  },
  {
    title: "Fleje",
    items: [
      "Toda app arranca con el fleje: nombre, nombre en japonés (color de la app), un número general de puntitos y su etiqueta en mayúsculas, alineados con el nombre (número arriba, etiqueta abajo).",
      "En el celular, nombre y japonés van a la izquierda; números y etiquetas a la derecha.",
      "Margen de página igual en todas las apps: 20px arriba y 16px a los costados, así el fleje queda siempre en el mismo lugar.",
      "Al final de cada pantalla, lo último queda a 8px de la barra de abajo, la misma separación que entre cajas (screen-end); con botón flotante, a 8px del botón (screen-end-float encima de la barra, screen-end-button si no hay barra). Si la pantalla tiene una caja principal (ej: registrar el outfit, la racha de no-coke), esa caja ocupa el alto que sobra.",
      "Abajo, lo que va pegado al borde (la barra, las hojas, el aviso) deja 16px más el lugar de la rayita de inicio del celular (screen-bottom). Así la app instalada se dibuja hasta el borde y la rayita queda sobre el color de la página.",
      "Las barras del celular no tienen un color fijo: la de arriba (la hora) toma el color de la página según el tema; la de abajo, en Android, va en claro u oscuro según el teléfono. Por eso el manifest de la app instalable no lleva theme_color.",
      "Ícono de la app instalada: el emoji de la app (o un PNG con fondo transparente) en el medio, sobre el gris claro de la página, ocupando la mitad del ícono, sin círculo blanco. Así la pantalla que pone Android al abrir es igual en todas: el emoji solo sobre el gris, del mismo tamaño y en el mismo lugar. Se dibuja con npm run icons (512, que en el manifest va como maskable, y 192).",
      "Debajo del fleje va una línea de puntos redondos de 2px que lo separa del resto de la app: stone-800 en oscuro (como los divisores) y stone-300 en claro, porque va sobre el fondo de la página.",
      "El nombre y el japonés nunca se cortan. La fecha y hora va en una línea de 25px si hay lugar, y en dos renglones de 20px (fecha arriba, hora abajo) si el fleje es angosto, con la etiqueta a la altura del japonés. El número general puede ser la fecha y hora en vivo (17/11 — 14:32:07): el día y la hora en el color del texto; la barra, el mes, el guion y los \":\" en stone-600 en oscuro y stone-500 en claro.",
      "Cada sección lleva su título con un dato a la derecha: etiqueta en mayúsculas y número de puntitos (un ícono, como el clima, va del tamaño del número). Cada sección con un dato distinto; si no hay uno útil, va sin dato.",
    ],
  },
  {
    title: "Cajas",
    items: [
      "El color depende de dónde está la caja: sobre la página, blanca; adentro de otra caja, gris. El relleno se elige de las tres medidas del DS según lo que le quede mejor a la caja: L 20px (p-box-l), M 16px (p-box-m) o S 12px (p-box-s). Nunca otro número.",
      "Redondeos sólo del DS: cajas (box-s 12, box-m y box-l 16), píldoras (full) y barras de gráficos (bar, 4px). También los controles: campos, botones, menús y carteles usan esos mismos. Ancho del contenido angosto: narrow (320px). La línea de puntos es la pieza DotsLine, del color dots.",
      "Espacios (márgenes, separaciones, rellenos) sólo de la escala: 4 · 8 · 12 · 16 · 20 · 24px (box-2xs · box-xs · box-s · box-m · box-l · box-xl), siempre con su nombre (gap-box-xs, no gap-2). Para lo muy fino (grillas de puntitos, separaciones entre pedazos de una barra, el borde de adentro de un control), 2px (box-3xs). Sólo para el relleno a los costados de las etiquetas (Badge), 10px (box-xs-plus). Entre bloques grandes, 40px (section). Al final de cada pantalla, lo justo para que lo último quede a 8px de la barra de abajo (screen-end).",
      "Las cajas no tienen borde: se separan sólo por el color de fondo.",
      "8px de separación entre cajas.",
      "Nada de adornos: ni barras de color al costado ni títulos en mayúsculas.",
    ],
  },
  {
    title: "Texto",
    items: [
      "Letra Geist. La letra de puntitos (Doto) es sólo para números: el del fleje y el dato de cada sección.",
      "Tamaños de letra sólo de la escala: 11, 13, 15, 18, 20, 26, 30, 36 y 48px (y los títulos grandes). 30 es el emoji de las filas del inicio. El texto base es de 15px, el chico de 13px y los montos importantes de 26px. 11 es sólo para piezas chicas (la nota de un paso, las fichas chicas, la tabla del historial); 36 y 48 para números grandes (la placa, el tempo, el reloj). En las apps nunca se escribe un tamaño a mano: siempre la clase del DS. Si algo tiene que ser más grande, se sube un paso entero, nunca 1px.",
      "Negro = el color del texto del DS (foreground): stone-900 en claro y casi blanco en oscuro. Nunca #000000.",
      "El título de las cajas (Deuda total, Total del mes, Gastos fijos) va en negro, en 15px y medium (500); el monto abajo, en 26px.",
      "Labels de los inputs: gris, del mismo tamaño que el input (15px) y a 4px arriba.",
      "Dos etiquetas chicas: en mayúsculas (LOOP) y simple (outfit). Cada app usa una.",
      "Inputs con letra de 15px siempre. Cada app lleva maximum-scale=1 en index.html para que el iPhone no haga zoom.",
    ],
  },
  {
    title: "Controles",
    items: [
      "Botones de 40px de alto con letra de 15px. Uno solo con el color de la app por pantalla.",
      "Al apretar un botón no se mueve: sólo cambia el color.",
      "Todos los botones van en el tamaño normal. El chico sólo cuando el lugar lo pide (un botoncito de ícono). No hay botón grande.",
      "Botón de solo texto (Link): siempre subrayado, del color de la app y en el tamaño normal (15px).",
      "Cancelar tiene dos opciones: con borde rojo o suave (gris con texto rojo). Deshabilitados: todos los botones llenos (principal, gris, blanco y rojos) quedan iguales, fondo gris y texto gris.",
      "Agregar algo nuevo = botón punteado con texto gris.",
      "Botón flotante para agregar (ej: + Agregar gasto): abajo al centro, con ícono y texto, sin sombra. Si la app tiene barra de abajo, va encima de la barra con 16px de aire, a la altura del aviso.",
      "Generar con IA: el botón chico gris con el destello del color de la app, a la derecha del nombre del campo que completa.",
      "Dos campos de texto, los dos con letra de 15px: con caja (Input), en los formularios con varios campos; de línea (LineInput), cuando cada paso de una hoja pide un solo dato (link, título, descripción). El de línea lleva el nombre abajo y cuenta las letras si tiene límite.",
      "Elegir entre 2 o 3 opciones = píldora (puede llevar íconos, con texto o sólo el ícono, ej: grilla o lista). En un formulario, la píldora ocupa todo el ancho (fill). Más de 3 = tab de ancho completo, pegado arriba de la caja; si cada pestaña tiene un total, va en un segundo renglón chico.",
      "Pestaña elegida: texto del color de la app y una raya de 3px abajo, más gruesa que la línea divisoria de 1px. Sin relleno. Todas las pestañas miden lo mismo en todas las apps.",
      "Botón de volver: el chico redondo con borde (28px). Flechas para cambiar de mes o período: las chicas redondas rellenas de blanco (variante card; en modo oscuro, del color de las cajas), así se distinguen del volver. El mes en 15px y el año en gris.",
      "Elegir varias opciones = casillas (Checkbox) con su texto, cada una en su caja S, una abajo de la otra con 8px entre cajas. Toda la caja se puede tocar.",
      "Filas que se abren (para mostrar, ej: los gastos por mes): el mismo estilo que la lista que se edita. Una línea entre fila y fila; lo de adentro aparece abajo, 16px más a la derecha por cada nivel, y el tercer nivel en gris. Los montos van todos en una misma columna. Sin cajitas una dentro de otra.",
      "Lista que se edita (para administrar una lista, ej: categorías): lápiz para cambiar el nombre ahí mismo y tacho para borrar, con confirmación. Las de adentro van a la altura del nombre, en gris. Acá agregar es la última fila con texto del color de la app (+ Agregar nueva…), no el botón punteado.",
      "Lista que se edita en una hoja (ej: Mis gastos fijos): los cambios se juntan y recién se guardan con Confirmar. Cancelar (rojo suave), la cruz o tocar afuera, si hay cambios sin guardar, preguntan si estás seguro (Seguir editando / Salir sin guardar). Ahí borrar no pide confirmación, porque nada se guarda hasta Confirmar.",
      "Campo con emoji: el emoji va a la izquierda en un botón redondo con borde, del mismo alto que el campo.",
      "Lista de un desplegable: se abre debajo del campo, del mismo ancho, y muestra hasta 6 opciones; si hay más, se desplazan por dentro.",
      "Campo con sugerencias (predictivo): sin ningún ícono. Lo ya cargado que contiene lo escrito (hasta 6) aparece en la misma lista de los desplegables.",
      "Chips con cruz: al pasar el mouse sólo se pinta el fondo de gris. La cruz es del color del texto.",
      "El título de cada sección (debajo de la línea de puntos) queda siempre a la misma altura, tenga número a la derecha o no.",
      "El puntito es siempre de 4px. En la barra de abajo va sobre el borde inferior, cortado a la mitad, y los íconos van centrados.",
      "Barra de abajo: blanca cuando no hay nada detrás (la página entra entera o llegaste al final). Mientras pasa contenido por detrás, de vidrio: negro al 3% con desenfoque de 20px. El blanco aparece de a poco en los últimos 80px de la página, sin saltos. Lo decide sola.",
    ],
  },
  {
    title: "Ventanas",
    items: [
      "Todas las ventanas salen desde abajo (no hay ventana centrada ni panel lateral).",
      "Hoja con pestañas: mide siempre lo mismo, el alto lo pone la pestaña principal (ej: Info). En las otras, si el contenido no entra se desplaza por dentro y los botones quedan pegados abajo. Lo que cambia mientras se mira (ej: lo que se escucha al dictar) no se desplaza: se achica lo que se puede achicar, como el micrófono.",
      "Zona que se desplaza con un botón pegado abajo: un degradé de 64px (de transparente al color de la caja) avisa que hay más para ver; aparece sólo si quedan más de 20px y se desvanece al llegar al final.",
      "El ⋮ de una fila abre el menú desplegable del DS, al lado del botón (Eliminar va en rojo). Las opciones más grandes, como configurar un grupo, abren una hoja desde abajo con sus botones.",
      "Flotan con 16px de aire a los costados y abajo, ocupando el ancho que queda.",
      "Cargar algo de a pasos: el mismo encabezado en las hojas y en las cajas de la página (volver desde el paso 2, título de 18px y \"Paso 2/3\" a la derecha). Si un caso es más alto que el resto (ej: el aviso de link repetido), ese caso marca el alto de todos los pasos, así la hoja no salta.",
      "Aviso que se va solo: siempre abajo al centro, en todas las apps. Si la app tiene barra de abajo, va encima de la barra con 16px de aire (aboveNav).",
      "Título de 18px con peso 500, con una línea divisoria de lado a lado debajo. La cruz es un botón redondo gris sin borde.",
      "Acordeón flotante: caja con título, \"¿Qué es esto?\" (abre una hoja con la explicación) y chevron al final. Al abrirlo crece hacia arriba desde donde está, sobre la página, con el fondo desenfocado como las hojas.",
      "Al abrir la app, la pantalla de carga del sistema: el fondo de la página y, centrados a 16px, un círculo que gira, el nombre de la app (20px) y el japonés del fleje (13px, color de la app). Sin logo, en claro y en oscuro. Va en el index.html y la app la saca cuando ya tiene qué mostrar. No se muestra \"Cargando...\".",
    ],
  },
]

export function Rules() {
  return (
    <div className="grid gap-box-gap md:grid-cols-2">
      {RULES.map((g) => (
        <div key={g.title} className="rounded-box-l bg-card p-box-l">
          <p className="mb-3 text-lg font-medium">{g.title}</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {g.items.map((t) => (
              <li key={t} className="flex gap-2">
                <span className="dot mt-[7px] shrink-0 bg-foreground" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
