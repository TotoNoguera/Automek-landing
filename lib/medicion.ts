/**
 * Medición publicitaria con el Pixel de Meta: configuración, consentimiento y eventos.
 * Lógica pura (sin React) para poder probarla. Los eventos están documentados en docs/medicion.md.
 */

/** Cambiar el texto del aviso o lo que se envía obliga a cambiar la versión: se vuelve a aprobar y a preguntar. */
export const VERSION_CONSENTIMIENTO = "2026-12-01";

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

const PARAMETROS_PERMITIDOS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id", "fbclid"];

/**
 * Meta recibe la dirección de la página. Antes de medir se quita todo parámetro que no sea de campaña,
 * y cualquier ancla que no sea el nombre simple de una sección.
 */
export function direccionLimpia(direccion: string): string {
  const url = new URL(direccion);
  for (const clave of [...url.searchParams.keys()]) {
    if (!PARAMETROS_PERMITIDOS.includes(clave)) url.searchParams.delete(clave);
  }
  if (url.hash && !/^#[a-z][a-z-]*$/i.test(url.hash)) url.hash = "";
  return url.toString();
}

/* ---------- Eventos ---------- */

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
  const ultimoClic = new Map<string, number>();

  return {
    /** Un PageView por cambio de página. Moverse entre secciones de la misma página no cuenta. */
    pagina(ruta: string) {
      if (ruta === ultimaRuta) return false;
      ultimaRuta = ruta;
      fbq("track", "PageView");
      return true;
    },
    /** Un único evento por clic. No incluye teléfono, mensaje ni ningún dato de la persona. */
    contacto(boton: string, ahora: number) {
      const anterior = ultimoClic.get(boton);
      if (anterior !== undefined && ahora - anterior < VENTANA_REPETICION_MS) return false;
      ultimoClic.set(boton, ahora);
      fbq("track", "Contact", { content_name: boton, content_category: tipoDeContacto(boton) });
      return true;
    },
  };
}

export type Medidor = ReturnType<typeof crearMedidor>;
