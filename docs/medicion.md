# Medición con el Pixel de Meta

Pixel ID: `2427352251405842`. Código: `lib/medicion.ts` (lógica y pruebas en `lib/medicion.test.ts`) y `components/medicion/`.

**Estado actual: apagado.** No se muestra ningún aviso y no se carga nada de Meta. Para activarlo para visitantes reales hace falta la aprobación explícita del consentimiento (ver "Cómo se activa").

## Qué hace cada pieza

| Situación | Qué ocurre |
| --- | --- |
| Medición apagada | No existe el aviso, ni el enlace de preferencias, ni `window.fbq`. El texto de `/privacidad` es el aprobado. |
| Visitante sin decidir | Se ve el aviso. No se crea `window.fbq`, no se descarga nada de Meta, no se guardan cookies de Meta y los clics no se miden. Cerrar el aviso o seguir navegando **no** cuenta como aceptar. |
| Rechaza | Se guarda la elección en el navegador (`localStorage`, clave `automek.consentimiento`). No se carga nada. |
| Acepta | Se descarga la biblioteca de Meta (una vez), se inicializa y se envía el `PageView` de la página actual. Los clics anteriores a aceptar no se envían. |
| Retira el permiso («Preferencias de seguimiento» al pie y en `/privacidad`) | Se avisa a Meta (`consent revoke`), se borran las cookies `_fbp` y `_fbc` de este sitio, se guarda el rechazo y se recarga la página para quitar el código de Meta. Meta conserva lo que ya hubiera recibido. |
| Cambia la elección en otra pestaña | Esta pestaña lo respeta (evento `storage`). |
| Cambia `VERSION_CONSENTIMIENTO` | Las aceptaciones guardadas de la versión anterior no valen: se vuelve a preguntar. |

## Eventos

Una persona que aceptó genera solo estos eventos. Nunca se envían nombre, teléfono, texto del mensaje, número de AUTOMEK ni enlaces de WhatsApp.

| Evento | Cuándo se dispara | Parámetros |
| --- | --- | --- |
| `PageView` | Una vez al cargar una página con el permiso ya dado, una vez al aceptar, y una vez por cada cambio de página (`/` ↔ `/privacidad`, atrás y adelante). Moverse entre secciones, abrir pestañas del recorrido o cambiar el ancla **no** cuenta. | Ninguno propio |
| `Contact` | Una vez por clic en un botón de WhatsApp (los 8 botones `data-whatsapp`). | `content_name`: `header`, `hero`, `recorrido`, `precio`, `barra`, `final`, `preguntas` o `footer`. `content_category`: `demo` (pedir una demostración) o `consulta` (`preguntas` y `footer`). |

Cómo se evita contar de más: un solo escucha de clics para toda la página; el mismo botón tocado dos veces en menos de 1,5 s cuenta una vez; la rueda del mouse cuenta (abre el enlace) y el botón derecho no; los enlaces que no son de WhatsApp no cuentan. `Contact` mide el **clic**, no que la persona haya enviado el mensaje: por eso no se usa `Lead`.

Configuración enviada a Meta antes de inicializar: `autoConfig` desactivado (sin eventos automáticos de botones, formularios ni metadatos) y `disablePushState` activado (sin `PageView` automático al navegar). Sin eventos de conversión de compra: no existen en este sitio.

## Qué sí recibe Meta (inevitable)

Aunque el sitio no envíe datos personales, el navegador le entrega a Meta la dirección IP, datos del navegador, la dirección de la página, de dónde llegó la persona (referencia) y las cookies `_fbp`/`_fbc`. Meta puede relacionarlo con una cuenta suya. Por eso existe el aviso y se informa en `/privacidad`.

Se envía la dirección de la página **ya limpiada**: se eliminan todos los parámetros salvo los de campaña (`utm_*`, `fbclid`) y las anclas que no sean el nombre simple de una sección. Solo se miden `/` y `/privacidad`: una dirección inexistente (que podría contener cualquier texto) no se mide.

## Cómo se activa (cuando se apruebe)

Variables de compilación (`.env.example`):

- `NEXT_PUBLIC_META_PIXEL_ID`: el ID.
- `NEXT_PUBLIC_META_PIXEL_ENABLED`: `false` (apagado), `revision` o `true`.
- `NEXT_PUBLIC_META_CONSENT_APROBADO`: debe ser igual a `VERSION_CONSENTIMIENTO` para que `true` tenga efecto. Sin eso, `true` no activa nada.

Modo `revision`: muestra el aviso y el texto propuesto de privacidad, y los eventos quedan en una cola local; **nunca** descarga la biblioteca de Meta. Se compila con `npm run build:revision` (deja `out-revision/` y vuelve a compilar `out/` apagado) y se mira con `npm run preview:revision` (http://localhost:4201).

Capas de seguridad para que no se active por accidente: el valor por defecto es apagado; `true` exige la aprobación de la versión; la biblioteca solo se carga en `automek.web.app` (no en local, ni en `automek.firebaseapp.com`, ni en copias); y solo con consentimiento.

## Pendientes antes de activarlo

1. Aprobar el texto del aviso y el texto propuesto de «Medición y cookies» de `/privacidad` (hoy son una propuesta, sin validación legal). Ver también los pendientes legales de la política (inscripción de base ante la AAIP, consentimiento, domicilio, derechos).
2. En Meta (Events Manager): desactivar la coincidencia avanzada automática, confirmar el dominio `automek.web.app` y probar con «Eventos de prueba». Esta verificación con Meta real no se hizo: las pruebas locales usaron un Meta simulado.
3. Decidir si se quiere medir a quienes llegan sin aceptar (hoy no se mide a nadie sin aceptar).
4. Recién entonces compilar con `true` y la versión aprobada y publicar, con autorización.
