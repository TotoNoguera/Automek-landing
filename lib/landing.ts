/**
 * Configuración comercial de la landing. Es el único lugar donde se cambian precios, número de WhatsApp,
 * dominio y medición. Las variables NEXT_PUBLIC_* se fijan al compilar: después de cambiarlas hay que volver a desplegar.
 */

export const OFFER = {
  precioInicial: 260_000,
  abonoMensual: 154_000,
} as const;

/**
 * Comunicación estacional de fin de año. NO es una promoción: no hay descuento, beneficio extra, exclusividad ni
 * vencimiento. No mostrarla pegada a los precios ni fecharlos, para no sugerir que cambian al terminar la temporada.
 * La página es estática y no se apaga sola: para quitarla, poner activa en false y volver a desplegar.
 */
export const CAMPANIA = {
  activa: true,
  nombre: "Campaña de cierre de año",
  etiqueta: "Cierre de año 2026",
  lema: "Prepará tu taller para 2027",
};

/** $260.000 (sin centavos: son precios de lista redondos). */
export function formatPrecio(value: number): string {
  return `$${value.toLocaleString("es-AR", { maximumFractionDigits: 0 })}`;
}

const sinBarraFinal = (url: string) => url.replace(/\/+$/, "");

/**
 * Dirección pública de ESTE sitio (canonical, sitemap, imagen para compartir). Sin NEXT_PUBLIC_SITE_URL, en Vercel se usa
 * el dominio de producción del proyecto. Solo se usa en el servidor.
 */
export const SITE_URL = sinBarraFinal(
  process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
);

/** El sistema es otra aplicación, con su propia dirección. Desde acá solo se enlaza su pantalla de ingreso. */
export const LOGIN_URL = `${sinBarraFinal(process.env.NEXT_PUBLIC_APP_URL || "https://automek-one.vercel.app")}/auth/login`;

/**
 * Número en formato internacional, solo dígitos (para un celular argentino: 549 + área + número).
 * PENDIENTE: definir NEXT_PUBLIC_AUTOMEK_WHATSAPP. Sin un número válido no se muestra ningún enlace de WhatsApp.
 */
export function parseWhatsAppNumber(raw: string | undefined): string | null {
  const text = (raw ?? "").trim();
  if (!/^\+?[\d\s()-]+$/.test(text)) return null;
  const digits = text.replace(/\D/g, "");
  return /^[1-9]\d{9,14}$/.test(digits) ? digits : null;
}

export const WHATSAPP_NUMBER = parseWhatsAppNumber(process.env.NEXT_PUBLIC_AUTOMEK_WHATSAPP);

export const WHATSAPP_MESSAGES = {
  header: "Hola, vi la web de AUTOMEK y quiero solicitar una demostración para mi taller.",
  hero: "Hola, quiero solicitar una demostración de AUTOMEK para mi taller.",
  precio: `Hola, vi la propuesta de AUTOMEK (implementación + primer mes ${formatPrecio(OFFER.precioInicial)} y desde el segundo mes ${formatPrecio(OFFER.abonoMensual)} por mes). Quiero solicitar una demostración.`,
  preguntas: "Hola, tengo una consulta sobre AUTOMEK para mi taller.",
  recorrido: "Hola, vi cómo funciona AUTOMEK y quiero verlo con el trabajo de mi taller. ¿Coordinamos una demostración?",
  barra: "Hola, estoy viendo la web de AUTOMEK y quiero solicitar una demostración.",
  final: "Hola, quiero coordinar una demostración de AUTOMEK para mi taller.",
  footer: "Hola, quiero hacer una consulta sobre AUTOMEK.",
} as const;

export type WhatsAppContext = keyof typeof WHATSAPP_MESSAGES;

export function whatsAppHref(context: WhatsAppContext, number: string | null = WHATSAPP_NUMBER): string | null {
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(WHATSAPP_MESSAGES[context])}` : null;
}

/**
 * Meta Pixel: solo se carga si hay un ID numérico Y el seguimiento fue habilitado explícitamente.
 * PENDIENTE: definir ambas variables cuando se apruebe la medición.
 */
export function parsePixelId(id: string | undefined, enabled: string | undefined): string | null {
  const value = (id ?? "").trim();
  return enabled === "true" && /^\d{5,20}$/.test(value) ? value : null;
}

export const META_PIXEL_ID = parsePixelId(process.env.NEXT_PUBLIC_META_PIXEL_ID, process.env.NEXT_PUBLIC_META_PIXEL_ENABLED);

export const NAV_LINKS = [
  { href: "#problemas", label: "Problemas" },
  { href: "#demo", label: "Cómo funciona" },
  { href: "#funciones", label: "Funciones" },
  { href: "#precio", label: "Precio" },
  { href: "#preguntas", label: "Preguntas" },
] as const;
