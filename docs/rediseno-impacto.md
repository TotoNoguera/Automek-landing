# Rediseño de impacto (iteración 2): «el tablero»

Rama: `rediseno-impacto` (desde `351fd6b`, la iteración 1). Nada de esto está publicado. Lo publicado sigue siendo `a8cfb2e`.

## Por qué se rehízo

La iteración 1 ordenaba bien el contenido pero repetía una sola composición: título, subtítulo y lista o filas, con fondos que alternaban
entre oscuro y claro. El producto aparecía como recortes chicos en marcos planos. Cambiaban el color y el espaciado, no la composición.

## Dirección: el tablero

El lenguaje es el del tablero de un auto. El dueño necesita un tablero para su taller.

- **Arco de instrumentos** con su aguja (SVG, `visual/Medidor.tsx`): en el hero y en el cierre.
- **Luces de tablero** (`visual/Chip.tsx`): las alertas y estados reales del sistema flotando sobre las pantallas. Sus textos salen de las capturas.
- **Producto como objeto** (`visual/Telefono.tsx`): un celular con la pantalla real completa, ampliable, con anotaciones numeradas donde hace falta.
- **El escritorio del taller** (`visual/Notas.tsx`): chat de WhatsApp, cuaderno, post-it, calculadora, ticket y calendario. Son ilustraciones; no hay nombres,
  patentes ni importes reales.
- **Bloques de color pleno por eje** (Plata en azul, Tiempo en ámbar, Tranquilidad en verde), como recurso tomado de Che Contame.
- **Interfaz tangible**, como recurso tomado de Boxer Taller: tarjetas de estado superpuestas y chip de patente.

## Una composición distinta por sección

| Sección | Composición |
| --- | --- |
| Hero | Celular real dentro del arco de instrumentos, con tres alertas del sistema flotando. En escritorio, la pantalla completa detrás del celular. |
| Problema | El escritorio del taller: seis objetos en una cuadrícula irregular con rotaciones. Para lectores de pantalla, las cinco frases en texto. |
| Transformación | Comparador que se arrastra (mouse, dedo o flechas): el escritorio de un lado y el tablero del otro. Debajo, un bloque por eje. |
| Producto | Pestañas sobre un panel de color pleno por eje: el celular sobresale con la pantalla real y dos luces del sistema. |
| Plata | Dos celulares en un bloque azul; la Caja lleva tres anotaciones numeradas con su leyenda. |
| Qué incluye | Cuadrícula asimétrica de bloques de distinto tamaño y color, con la pantalla real asomando en cada uno. |
| Cómo empezar | Un camino con señales: cada paso es una señal sobre la ruta. |
| Precio | Un presupuesto de taller con borde dentado y sello «Capacitación y soporte incluidos». |
| Cierre | Fondo de marca con el arco de instrumentos y «Todo en orden». |

## Pantallas nuevas

Se capturaron pantallas **completas** de celular (390 × 844, 2x) del sistema real con datos ficticios y fecha fija (18/11/2026), para mostrarlas dentro del marco de teléfono:
`public/landing/tel-*.webp`. El sistema operativo no se tocó: las capturas salen de una copia aislada del commit publicado del sistema.

## Qué no se tocó

Pixel, consentimiento, eventos, parámetros de campaña, política de privacidad, layout raíz, estilos globales, `lib/medicion*`, `components/medicion/*`,
Firebase y variables de entorno. Se conservan los 8 contextos de WhatsApp, las anclas que reconoce la medición y los ids de las secciones.

## Rendimiento

La página es más rica y pesa más de renderizar (más elementos y más CSS). Medidas para compensarlo:
la captura de escritorio del hero no se descarga en celular, el celular del hero pesa 34 KB, se quitaron los desenfoques grandes y las sombras costosas,
y las secciones de abajo usan `content-visibility: auto` para no maquetarse ni pintarse hasta que se acercan.
