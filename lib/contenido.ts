/**
 * DATOS PENDIENTES DE CONFIRMAR (P1 a P9).
 *
 * Regla: lo que está vacío NO se muestra. No completar nada que el titular no haya confirmado por escrito.
 * Cuando un dato se confirma, se escribe acá y la página lo muestra sola (hay que volver a compilar).
 * Los comentarios de este archivo no llegan al sitio publicado.
 */

export type Pregunta = { q: string; a: string };
export type Condicion = { nombre: string; detalle: string };
export type Video = { titulo: string; descripcion: string; src: string; poster: string; subtitulos: string };
export type Testimonio = {
  texto: string;
  nombre: string;
  taller: string;
  localidad: string;
  usaDesde: string;
  /** Solo true con permiso escrito para texto, nombre y marca */
  permisoEscrito: boolean;
};

type Pendientes = {
  /** P2: costo, duración, modalidad y quién hace la demo */
  demo: string | null;
  /** P3: confirma que desarrolla AUTOMEK y quiere presentarse en primera persona */
  primeraPersona: boolean;
  /** P3: ruta en /public de una foto real, con autorización expresa */
  foto: string | null;
  /** P6: qué incluye la implementación, carga de datos y plazo */
  implementacion: string | null;
  /** P7: modalidad de capacitación */
  capacitacion: string | null;
  /** P7: canal, horario y tiempo de respuesta */
  soporte: string | null;
  /** P8 y P9: usuarios, permanencia, baja, cambios del abono, medios de pago y datos al irse */
  condiciones: Condicion[];
  /** P2, P6, P7, P8 y P9: preguntas que se agregan solo cuando tienen respuesta */
  preguntas: Pregunta[];
  /** P5: grabaciones reales del sistema (no simulaciones) */
  videos: Video[];
  /** P5: solo clientes reales con permiso escrito */
  testimonios: Testimonio[];
};

export const PENDIENTES: Pendientes = {
  demo: null,
  primeraPersona: false,
  foto: null,
  implementacion: null,
  capacitacion: null,
  soporte: null,
  condiciones: [],
  preguntas: [],
  videos: [],
  testimonios: [],
};

const lleno = (texto: string) => texto.trim().length > 0;

export const preguntasConRespuesta = (lista: Pregunta[]) => lista.filter((p) => lleno(p.q) && lleno(p.a));

export const condicionesConDetalle = (lista: Condicion[]) => lista.filter((c) => lleno(c.nombre) && lleno(c.detalle));

export const videosCompletos = (lista: Video[]) =>
  lista.filter((v) => [v.titulo, v.src, v.poster, v.subtitulos].every(lleno));

export const testimoniosPublicables = (lista: Testimonio[]) =>
  lista.filter((t) => t.permisoEscrito === true && [t.texto, t.nombre, t.taller].every(lleno));
