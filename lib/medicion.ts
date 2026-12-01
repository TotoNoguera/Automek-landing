import { WHATSAPP_MESSAGES } from "./landing";

/**
 * Medición publicitaria con el Pixel de Meta: configuración, consentimiento y eventos.
 * Lógica pura (sin React) para poder probarla. Los eventos están documentados en docs/medicion.md.
 */

/** Cambiar el texto del aviso o lo que se envía obliga a cambiar la versión: se vuelve a aprobar y a preguntar. */
export const VERSION_CONSENTIMIENTO = "2026-12-01-b";

/** Nombre único del control para cambiar la elección: aviso, pie de página y política dicen lo mismo. */
export const NOMBRE_PREFERENCIAS = "Cookies y publicidad";
export const ID_SECCION_PRIVACIDAD = "cookies-y-publicidad";

/** Único dominio desde el que se puede cargar la biblioteca de Meta. En local u otras direcciones no sale nada. */
export const DOMINIO_MEDIDO = "automek.web.app";

export const URL_BIBLIOTECA = "https://connect.facebook.net/en_US/fbevents.js";

export type Modo = "apagado" | "revision" | "activo";
export type ConfigPixel = { id: string; modo: "revision" | "activo" } | null;

/**
 * - sin habilitar: apagado (no se muestra aviso ni se carga nada).
 * - "revision": se ve el aviso para evaluarlo; la biblioteca de Meta NO se carga en ningún dominio.
 * - "true": activo, solo si además la versión vigente del consentimiento figura como aprobada.
 */
export function configurarPixel(id: string | undefined, habilitado: string | undefined, aprobado: string | undefined): ConfigPixel {
  const valor = (id ?? "").trim();
  if (!/^\d{5,20}$/.test(valor)) return null;
  if (habilitado === "revision") return { id: valor, modo: "revision" };
  if (habilitado === "true" && aprobado === VERSION_CONSENTIMIENTO) return { id: valor, modo: "activo" };
  return null;
}

export const PIXEL = configurarPixel(
  process.env.NEXT_PUBLIC_META_PIXEL_ID,
  process.env.NEXT_PUBLIC_META_PIXEL_ENABLED,
  process.env.NEXT_PUBLIC_META_CONSENT_APROBADO,
);

export const MODO: Modo = PIXEL?.modo ?? "apagado";

export const puedeCargarBiblioteca = (modo: Modo, dominio: string) => modo === "activo" && dominio === DOMINIO_MEDIDO;

/* ---------- Consentimiento ---------- */

export const CLAVE_CONSENTIMIENTO = "automek.consentimiento";
export const EVENTO_PREFERENCIAS = "automek:preferencias";
export type Decision = "aceptado" | "rechazado";

/** Cualquier valor ausente, dañado o de otra versión cuenta como "todavía no decidió". */
export function leerDecision(guardado: string | null): Decision | null {
  try {
    const dato = JSON.parse(guardado ?? "null");
    if (dato?.version !== VERSION_CONSENTIMIENTO) return null;
    return dato.decision === "aceptado" || dato.decision === "rechazado" ? dato.decision : null;
  } catch {
    return null;
  }
}

export const guardarDecision = (decision: Decision, fecha = new Date()) =>
  JSON.stringify({ version: VERSION_CONSENTIMIENTO, decision, fecha: fecha.toISOString() });

/* ---------- Privacidad de las direcciones ---------- */

/** Solo se miden las páginas propias conocidas. Una dirección inexistente podría contener cualquier texto. */
export const rutaMedible = (ruta: string) => ruta === "/" || ruta === "/privacidad";

/** Únicas claves de campaña que se conservan. Cualquier otra (o escrita distinto, por ejemplo en mayúsculas) se elimina. */
export const PARAMETROS_PERMITIDOS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id", "fbclid"] as const;

/** Únicas anclas que se conservan: las secciones reales de la landing, sus vistas del sistema y la sección de cookies. */
export const ANCLAS_PERMITIDAS = [
  "#inicio", "#problemas", "#solucion", "#funcionalidades", "#control", "#uso", "#quien", "#precio", "#preguntas", "#contacto", "#pie", "#contenido",
  "#sistema-inicio", "#sistema-agenda", "#sistema-presupuestos", "#sistema-ordenes", "#sistema-clientes", "#sistema-stock", "#sistema-cta",
  "#cookies-y-publicidad",
] as const;

/** Un valor así de simple no puede contener un correo, un teléfono ni una frase. */
const FORMA_UTM = /^[A-Za-z0-9_.-]{1,60}$/;
const FORMA_FBCLID = /^[A-Za-z0-9_-]{8,255}$/;

/**
 * Un teléfono tiene entre 7 y 15 dígitos seguidos, con o sin guiones o puntos entre ellos (221-555-0000).
 * Los identificadores de anuncios de Meta tienen más (16 o más), por eso se conservan; uno más corto se descarta
 * antes que arriesgar un teléfono. Por la misma razón una fecha completa (2026-11-18) se descarta: usar mes y año.
 */
const pareceTelefono = (valor: string) =>
  (valor.replace(/(?<=\d)[-_.](?=\d)/g, "").match(/\d+/g) ?? []).some((corrida) => corrida.length >= 7 && corrida.length <= 15);

export function valorDeCampaniaValido(clave: string, valor: string): boolean {
  if (pareceTelefono(valor)) return false;
  if (clave === "fbclid") return FORMA_FBCLID.test(valor) && !/^\d+$/.test(valor);
  return FORMA_UTM.test(valor);
}

/**
 * Meta recibe la dirección de la página. Antes de medir:
 * - se conservan solo las claves de la lista de campaña, y solo si su valor es simple y no parece un dato personal
 *   (una sola vez cada clave; el resto se descarta);
 * - se conserva el ancla solo si es una de las secciones reales de la página.
 */
export function direccionLimpia(direccion: string): string {
  const url = new URL(direccion);
  const conservados = new URLSearchParams();
  for (const [clave, valor] of url.searchParams) {
    if ((PARAMETROS_PERMITIDOS as readonly string[]).includes(clave) && !conservados.has(clave) && valorDeCampaniaValido(clave, valor)) {
      conservados.append(clave, valor);
    }
  }
  url.search = conservados.toString();
  if (!(ANCLAS_PERMITIDAS as readonly string[]).includes(url.hash)) url.hash = "";
  return url.toString();
}

/* ---------- Eventos ---------- */

/** Únicos eventos que el sitio puede enviar. Nada de lo que escriba una persona entra en un evento. */
export const EVENTOS_PERMITIDOS = ["PageView", "Contact"] as const;
export const PARAMETROS_CONTACT = ["content_name", "content_category"] as const;

/** Los botones medibles son los ocho de la landing. Cualquier otro valor (por ejemplo uno alterado en el navegador) se ignora. */
export const BOTONES_MEDIBLES: readonly string[] = Object.keys(WHATSAPP_MESSAGES);

/**
 * Meta lee también de dónde llegó la persona. Cuando el origen es una página nuestra con parámetros, esa dirección
 * podría arrastrar datos. Solo se informa el sitio de origen, nunca su ruta ni sus parámetros.
 */
export function referenteLimpio(referente: string): string {
  try {
    const url = new URL(referente);
    return url.protocol === "https:" || url.protocol === "http:" ? url.origin + "/" : "";
  } catch {
    return "";
  }
}

/** Cuenta cada orden enviada a Meta contra la lista de lo permitido. Devuelve el motivo si algo no corresponde. */
export function validarOrden(orden: unknown[], id: string): string | null {
  const [accion, a, b] = orden;
  if (accion === "set") return a === "autoConfig" && b === false && orden[3] === id && orden.length === 4 ? null : "set no permitido";
  if (accion === "init") return a === id && orden.length === 2 ? null : "init con datos de más";
  if (accion === "consent") return a === "revoke" && orden.length === 2 ? null : "consent no permitido";
  if (accion === "trackSingle") return a === id && b === "PageView" && orden.length === 3 ? null : "trackSingle no permitido";
  if (accion !== "track") return "acción desconocida " + String(accion);
  if (!(EVENTOS_PERMITIDOS as readonly unknown[]).includes(a)) return "evento no permitido " + String(a);
  if (a === "PageView") return orden.length === 2 ? null : "PageView con parámetros";
  const p = b as Record<string, unknown> | undefined;
  if (!p || orden.length !== 3) return "Contact sin parámetros";
  const claves = Object.keys(p);
  if (claves.length !== PARAMETROS_CONTACT.length || !PARAMETROS_CONTACT.every((k) => claves.includes(k))) return "parámetros distintos de los permitidos";
  if (!BOTONES_MEDIBLES.includes(p.content_name as string)) return "botón desconocido";
  if (p.content_category !== tipoDeContacto(p.content_name as string)) return "categoría incorrecta";
  return null;
}

/** Botones que solo hacen una consulta; el resto piden una demostración. */
const CONSULTAS = ["preguntas", "footer"];
export const tipoDeContacto = (boton: string) => (CONSULTAS.includes(boton) ? "consulta" : "demo");

export type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
  push?: unknown;
  loaded?: boolean;
  version?: string;
  disablePushState?: boolean;
};

type VentanaConPixel = { fbq?: Fbq; _fbq?: Fbq };

/** La cola oficial de Meta: guarda las órdenes hasta que la biblioteca (si llega a cargarse) las procesa. */
export function crearCola(ventana: VentanaConPixel): Fbq {
  if (ventana.fbq) return ventana.fbq;
  const fbq: Fbq = (...args: unknown[]) => {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue!.push(args);
  };
  fbq.queue = [];
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  ventana.fbq = fbq;
  ventana._fbq ??= fbq;
  return fbq;
}

/** Dos toques seguidos sobre el mismo botón (doble clic) cuentan una vez. */
export const VENTANA_REPETICION_MS = 1500;

export function crearMedidor(fbq: Fbq, id: string) {
  // Sin PageView automático al cambiar la dirección y sin eventos automáticos de botones o metadatos
  fbq.disablePushState = true;
  fbq("set", "autoConfig", false, id);
  fbq("init", id);

  let ultimaRuta: string | null = null;
  let primeraVisita = true;
  const ultimoClic = new Map<string, number>();

  return {
    /** Un PageView por cambio de página. Moverse entre secciones de la misma página no cuenta. */
    pagina(ruta: string) {
      if (ruta === ultimaRuta) return false;
      ultimaRuta = ruta;
      // La biblioteca de Meta descarta todo "track PageView" posterior al primero de la misma carga de página
      // (comprobado con la biblioteca real). "trackSingle" sí registra la visita nueva al navegar dentro del sitio.
      if (primeraVisita) fbq("track", "PageView");
      else fbq("trackSingle", id, "PageView");
      primeraVisita = false;
      return true;
    },
    /** Un único evento por clic. No incluye teléfono, mensaje ni ningún dato de la persona. */
    contacto(boton: string, ahora: number) {
      if (!BOTONES_MEDIBLES.includes(boton)) return false;
      const anterior = ultimoClic.get(boton);
      if (anterior !== undefined && ahora - anterior < VENTANA_REPETICION_MS) return false;
      ultimoClic.set(boton, ahora);
      fbq("track", "Contact", { content_name: boton, content_category: tipoDeContacto(boton) });
      return true;
    },
  };
}

export type Medidor = ReturnType<typeof crearMedidor>;
