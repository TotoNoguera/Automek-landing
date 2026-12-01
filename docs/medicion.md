# Medición con el Pixel de Meta

Pixel ID: `2427352251405842`. Código: `lib/medicion.ts` (lógica y pruebas en `lib/medicion.test.ts`) y `components/medicion/`.

**Finalidad:** medir y mejorar las futuras campañas de publicidad de AUTOMEK en Facebook e Instagram. No se usa para otra cosa.

**Estado actual: apagado.** No se muestra ningún aviso y no se carga nada de Meta. Para activarlo para visitantes reales hace falta la aprobación explícita del consentimiento (ver "Cómo se activa").

## Qué hace cada pieza

| Situación | Qué ocurre |
| --- | --- |
| Medición apagada | No existe el aviso, ni el enlace «Cookies y publicidad», ni `window.fbq`. El texto de `/privacidad` es el aprobado, sin cambios. |
| Visitante sin decidir | Se ve el aviso. No se crea `window.fbq`, no se descarga nada de Meta, no se guardan cookies de Meta y los clics no se miden. Cerrar el aviso o seguir navegando **no** cuenta como aceptar. |
| Rechaza | Se guarda la elección en el navegador (`localStorage`, clave `automek.consentimiento`). El Pixel no se activa y no se envían datos mediante esa herramienta. |
| Acepta | Se descarga la biblioteca de Meta (una vez), se inicializa y se envía el `PageView` de la página actual. Los clics anteriores a aceptar no se envían. |
| Retira el permiso («Cookies y publicidad» al pie y en `/privacidad`; botón «Retirar permiso») | Se avisa a Meta (`consent revoke`), se borran las cookies `_fbp` y `_fbc` de este sitio, se guarda el rechazo y se recarga la página para quitar el código de Meta. Meta conserva lo que ya hubiera recibido. |
| Cambia la elección en otra pestaña | Esta pestaña lo respeta (evento `storage`). |
| Cambia `VERSION_CONSENTIMIENTO` | Las aceptaciones guardadas de la versión anterior no valen: se vuelve a preguntar. Versión actual: `2026-12-01-b`. |

Rechazar el Pixel **no** cambia lo que ocurre si la persona toca un botón de WhatsApp: esa conversación se hace en WhatsApp, que también pertenece a Meta. Por eso el aviso y la política no dicen que no se envíe "ningún dato" a Meta, sino que no se envían datos *mediante el Pixel*.

## Eventos

Una persona que aceptó genera solo estos eventos. Nunca se envían nombre, teléfono, texto del mensaje, número de AUTOMEK ni enlaces de WhatsApp.

| Evento | Cuándo se dispara | Parámetros |
| --- | --- | --- |
| `PageView` | Una vez al cargar una página con el permiso ya dado, una vez al aceptar, y una vez por cada cambio de página (`/` ↔ `/privacidad`, atrás y adelante). Moverse entre secciones, abrir pestañas del recorrido o cambiar el ancla **no** cuenta. | Ninguno propio |
| `Contact` | Una vez por clic en un botón de WhatsApp (los 8 botones `data-whatsapp`). | `content_name`: `header`, `hero`, `recorrido`, `precio`, `barra`, `final`, `preguntas` o `footer`. `content_category`: `demo` (pedir una demostración) o `consulta` (`preguntas` y `footer`). |

Cómo se evita contar de más: un solo escucha de clics para toda la página; el mismo botón tocado dos veces en menos de 1,5 s cuenta una vez; la rueda del mouse cuenta (abre el enlace) y el botón derecho no; los enlaces que no son de WhatsApp no cuentan. `Contact` mide el **clic**, no que la persona haya enviado el mensaje: por eso no se usa `Lead`.

Configuración enviada a Meta antes de inicializar: `autoConfig` desactivado (sin eventos automáticos de botones, formularios ni metadatos) y `disablePushState` activado (sin `PageView` automático al navegar). Sin eventos de conversión de compra: no existen en este sitio.

### Los valores son siempre controlados

- Los nombres de evento son una lista fija (`PageView`, `Contact`). Los parámetros de `Contact` son exactamente `content_name` y `content_category`.
- `content_name` solo puede ser uno de los 8 botones de la landing. Si el valor del atributo `data-whatsapp` fuera alterado en el navegador (por ejemplo por una extensión), el clic se ignora: no se envía nada.
- `content_category` se calcula a partir del botón, nunca se lee de la página.
- Ningún evento incluye texto escrito por una persona. El sitio no tiene formularios.
- `validarOrden` (en `lib/medicion.ts`) revisa cada orden contra esta lista; las pruebas la aplican a todo lo enviado.

## Dirección de la página y de dónde llegó la persona

Meta recibe por su cuenta la dirección de la página (`dl`) y el sitio de origen (`rl`, `document.referrer`). Se controlan así:

- **Dirección de la página** (`direccionLimpia`): antes de medir se reescribe con `history.replaceState`, antes del `PageView`, y solo conserva:
  - las siete claves de la lista cerrada `PARAMETROS_PERMITIDOS` (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `utm_id`, `fbclid`), una vez cada una y **solo si su valor es simple**: `utm_*` de hasta 60 caracteres con letras, números, `_`, `.` y `-`; `fbclid` de 8 a 255 caracteres con letras, números, `_` y `-`. Se descarta todo valor con `@`, espacios, signos, más de 60 caracteres o una corrida de 7 a 15 dígitos (el largo de un teléfono; los guiones o puntos entre dígitos se ignoran, así que `221-555-0000` cuenta como teléfono). Los identificadores de anuncios de Meta (16 dígitos o más) se conservan; uno más corto se descarta antes que arriesgar un teléfono;
  - las anclas de la lista cerrada `ANCLAS_PERMITIDAS` (las secciones reales de la página). Cualquier otra se elimina.
  - Consecuencia: los valores de `utm_*` de los anuncios deben ser simples (sin espacios ni acentos, por ejemplo `lanzamiento_nov-2026`). Un valor con espacios se descarta, y una fecha completa como `2026-11-18` también (se parece a un teléfono): usar mes y año, por ejemplo `nov-2026`. Ningún filtro puede garantizar que un valor "simple" no sea un nombre escrito sin espacios: los anuncios los arma AUTOMEK, y no deben incluir datos de personas.
- **De dónde llegó:** se reemplaza `document.referrer` por **solo el sitio de origen** (`referenteLimpio`): sin ruta ni parámetros. Esto cubre el caso en que la persona entra a una página nuestra con datos en la dirección (`/?email=...`), pasa a otra página del sitio y acepta: sin esta corrección Meta habría recibido esos datos como origen (se reprodujo con la versión anterior y quedó corregido).
- Solo se miden `/` y `/privacidad`. Una dirección inexistente (que podría contener cualquier texto) no se mide.

## Qué sí recibe Meta (inevitable)

Aunque el sitio no envíe datos personales, el navegador le entrega a Meta la dirección IP, datos del navegador y del dispositivo, la hora, y las cookies `_fbp`/`_fbc`. Meta puede relacionarlo con una cuenta suya. Esta lista sale de la documentación de Meta: no se inspeccionó la biblioteca real. Por eso existe el aviso y se informa en `/privacidad`.

## Accesibilidad del aviso

- Es una región con nombre (`aria-label="Cookies y publicidad"`), **no bloquea** la página y no tiene opciones premarcadas. Aceptar y rechazar tienen el mismo tamaño, color y peso.
- Está primero en el orden del teclado y de los lectores de pantalla (aunque se dibuja fijo al pie). Al cargar la página no le quita el foco a nadie.
- Al reabrirlo desde «Cookies y publicidad», el foco pasa al aviso; **Escape** o la «X» lo cierran sin cambiar la elección y el foco vuelve al botón que lo abrió.
- Reserva su alto al final de la página (variable `--aviso-alto`): no tapa el último contenido ni enlaces, por ejemplo «Volver al inicio» en `/privacidad`. «Más información» lleva directo a la sección (`/privacidad#cookies-y-publicidad`).
- Mientras está abierto, la barra de contacto del celular le deja el lugar y vuelve el botón «Pedir demo» de arriba.

## Cómo se activa (cuando se apruebe)

Variables de compilación (`.env.example`):

- `NEXT_PUBLIC_META_PIXEL_ID`: el ID.
- `NEXT_PUBLIC_META_PIXEL_ENABLED`: `false` (apagado), `revision` o `true`.
- `NEXT_PUBLIC_META_CONSENT_APROBADO`: debe ser igual a `VERSION_CONSENTIMIENTO` (hoy `2026-12-01-b`) para que `true` tenga efecto. Sin eso, `true` no activa nada.

Modo `revision`: muestra el aviso y el texto propuesto de privacidad, y los eventos quedan en una cola local; **nunca** descarga la biblioteca de Meta. Se compila con `npm run build:revision` (deja `out-revision/` y vuelve a compilar `out/` apagado) y se mira con `npm run preview:revision` (http://localhost:4201).

Capas de seguridad para que no se active por accidente: el valor por defecto es apagado; `true` exige la aprobación de la versión; la biblioteca solo se carga en `automek.web.app` (no en local, ni en `automek.firebaseapp.com`, ni en copias); y solo con consentimiento.

## Pruebas

- `npm test`: `lib/medicion.test.ts` cubre la activación, el consentimiento, la limpieza de direcciones (claves, valores y anclas) y de referentes, la lista de valores permitidos y los botones alterados.
- Navegador con **Meta simulado** (sin tráfico a Internet): consentimiento, rechazo, retiro, clics de los 8 botones, doble clic, rueda del mouse, navegación interna, otras pestañas, versión vieja, dirección con datos, referente con datos, botón alterado, foco y teclado, enlace tapado, y el aviso en nueve tamaños de pantalla. Los guiones de prueba están fuera del repositorio.
- **No** se probó con Meta real ni con «Eventos de prueba».

## Pendientes antes de activarlo

1. Aprobar el texto del aviso y el de «Medición y cookies» de `/privacidad` (hoy son una propuesta, sin validación legal). Ver también los pendientes legales de la política (inscripción de base ante la AAIP, consentimiento, domicilio, derechos, transferencia internacional, relación con las condiciones de Meta).
2. En Meta (Events Manager): desactivar la coincidencia avanzada automática, confirmar el dominio `automek.web.app` y probar con «Eventos de prueba».
3. Decidir si se quiere medir a quienes llegan sin aceptar (hoy no se mide a nadie sin aceptar).
4. Recién entonces compilar con `true` y la versión aprobada y publicar, con autorización.
