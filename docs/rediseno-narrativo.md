# Rediseño narrativo de la landing

Rama: `rediseno-narrativo` (desde `a8cfb2e`, que es lo publicado). Nada de esto está publicado.

## Concepto: de la cabeza a la pantalla

El dueño del taller ya carga todo en la memoria. La página primero hace visible ese peso y después lo pone en orden:
problema en primera persona → cambio → producto real → plata → cómo empezar → precio.

Tres ejes recorren toda la narrativa, cada uno con su color: **Plata**, **Tiempo** y **Tranquilidad**. Aparecen primero como el dolor
(«¿Cuánto quedó este mes? No sé.») y después como lo resuelto («La Caja muestra el saldo…»).

## Qué se tomó de cada referencia (sin copiar nada)

- De Che Contame: el hook de transformación, el reencuadre empático («No es falta de ganas. Es que…»), los títulos que prometen un
  resultado y el cierre repetido. **No** se usó: urgencia, cuenta regresiva, descuentos ni testimonios (no hay ninguno real).
- De Boxer Taller: títulos que son una frase con el resultado, funciones agrupadas por área con una línea de beneficio y el producto hecho
  tangible. **No** se usó: cifras de ejemplo ni funciones que AUTOMEK no tiene (por ejemplo, facturación con ARCA).

## Sistema visual

- Ritmo de fondos: oscuro (hero) → papel (problema) → oscuro (transformación) → papel (producto) → oscuro (plata) → papel (qué incluye)
  → oscuro (cómo empezar) → papel (precio) → oscuro (preguntas) → azul de marca (cierre).
- Color nuevo: `paper` (#f4f1ea). Todo lo demás es el sistema existente. Los ejes usan brand, amber y emerald; sobre papel se usan los tonos
  700/800 para cumplir el contraste.
- Tipografía: Archivo expandida para títulos e Inter para el cuerpo (ya existentes). Títulos de 1,9 rem en celular chico a 3,7 rem en escritorio.
- Espaciado: secciones de 56 px en celular y de 112 px en escritorio; textos a 17 px; botones de 52 px.
- Mobile-first: cada sección se escribió primero para 320–430 px. El producto asoma en la primera pantalla sin desplazar el botón.

## Qué no se tocó (verificado contra `a8cfb2e`)

Consentimiento, Pixel, eventos, parámetros de campaña, política de privacidad, layout raíz, estilos globales, `lib/medicion*`,
`components/medicion/*`, `docs/medicion.md`, Firebase y variables de entorno. Se conservan los 8 botones de WhatsApp (mismos nombres
de contexto) y las anclas que la medición reconoce.

## Decisiones y límites

- Los mensajes iniciales de WhatsApp del encabezado y del hero ahora dicen «Hola, quiero conocer AUTOMEK y solicitar una demostración
  para mi taller.». El número no cambió.
- Sin testimonios, nombres, fotos, estrellas ni cifras: la prueba son capturas reales, la demostración y lo que se puede verificar antes de decidir.
- Pendientes que dependen de información del titular: detalle de la demostración, de la implementación y del soporte (`lib/contenido.ts`), foto y
  primera persona. Mientras estén vacíos no se muestran.
- La imagen para compartir (`public/landing/og.jpg`) conserva el titular anterior. No se regeneró.
