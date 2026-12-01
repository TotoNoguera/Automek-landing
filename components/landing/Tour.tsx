import type { StaticImageData } from "next/image";
import { Check, ChevronRight } from "lucide-react";
import presupuesto from "@/public/landing/presupuesto.webp";
import presupuestoMovil from "@/public/landing/presupuesto-movil.webp";
import seguimiento from "@/public/landing/seguimiento.webp";
import seguimientoMovil from "@/public/landing/seguimiento-movil.webp";
import cobros from "@/public/landing/cobros.webp";
import cobrosMovil from "@/public/landing/cobros-movil.webp";
import caja from "@/public/landing/caja.webp";
import cajaMovil from "@/public/landing/caja-movil.webp";
import stock from "@/public/landing/stock.webp";
import stockMovil from "@/public/landing/stock-movil.webp";
import { cn } from "@/lib/utils";
import { Section, SectionHeading, WhatsAppCta } from "./primitives";
import { ZoomShot } from "./ZoomShot";
import styles from "./landing.module.css";

const RECORRIDO = ["Turno", "Presupuesto", "Orden", "Cobro", "Caja"];

const CAPITULOS: Array<{
  etiqueta: string;
  titulo: string;
  puntos: string[];
  pantalla: string;
  alt: string;
  img: StaticImageData;
  movil: StaticImageData;
}> = [
  {
    etiqueta: "Presupuestos",
    titulo: "Presupuestá una vez. Si lo aprueban, pasa a orden",
    puntos: [
      "Ítems, cantidades y precios unidos al cliente y a su auto",
      "Aprobado o rechazado queda registrado, no en la memoria",
      "Lo imprimís o lo guardás en PDF",
    ],
    pantalla: "Presupuesto",
    alt: "Presupuesto aprobado de un cliente y su vehículo, con el botón para convertirlo en orden de trabajo",
    img: presupuesto,
    movil: presupuestoMovil,
  },
  {
    etiqueta: "Seguimiento",
    titulo: "Sabé qué auto está listo sin ir a preguntar",
    puntos: [
      "Qué vehículos hay en el taller y hace cuántos días",
      "Cuáles están para entregar y con qué saldo",
      "Para avisar o cobrar, el mensaje de WhatsApp ya está escrito: vos lo enviás",
    ],
    pantalla: "Vehículos en el taller",
    alt: "Vehículos en el taller y listos para entregar, con saldo pendiente y botones para avisar y cobrar",
    img: seguimiento,
    movil: seguimientoMovil,
  },
  {
    etiqueta: "Cobros",
    titulo: "Que no se te pase ningún saldo",
    puntos: [
      "Si alguien paga una parte, el resto queda a la vista",
      "Total, pagado y pendiente de cada orden",
      "Recordatorio de pago ya redactado para enviar por WhatsApp",
    ],
    pantalla: "Deudas",
    alt: "Órdenes con saldo pendiente, con el total, lo pagado, lo que falta y la opción de recordar el pago",
    img: cobros,
    movil: cobrosMovil,
  },
  {
    etiqueta: "Caja",
    titulo: "Cerrá la Caja sabiendo cuánto entró y cuánto salió",
    puntos: [
      "Ingresos, egresos y resultado de lo que todavía no cerraste",
      "El administrador cierra cuando lo necesita y cada cierre queda en el historial con sus movimientos",
      "Resumen por semana, últimos 7 días o las fechas que elijas",
      "Cada movimiento con su categoría, y exportación a CSV",
    ],
    pantalla: "Caja",
    alt: "Caja del taller con ingresos, egresos y resultado desde el último cierre, y botones para registrar un ingreso, un gasto o cerrar la Caja",
    img: caja,
    movil: cajaMovil,
  },
  {
    etiqueta: "Stock",
    titulo: "Mirá qué repuesto está por faltar antes de necesitarlo",
    puntos: [
      "Stock actual y mínimo, con aviso de stock bajo",
      "El margen de cada repuesto a la vista",
      "Los repuestos vinculados se descuentan cuando la orden pasa a En proceso",
    ],
    pantalla: "Productos",
    alt: "Listado de repuestos con stock actual, mínimo, margen y aviso de stock bajo",
    img: stock,
    movil: stockMovil,
  },
];

export function Tour() {
  return (
    <Section id="demo" className="border-y border-carbon-700/70 bg-carbon-900">
      <SectionHeading eyebrow="Cómo funciona" title="Seguí un trabajo desde que entra hasta que lo cobrás">
        Estas son las pantallas reales de AUTOMEK. Los nombres, patentes e importes son de ejemplo.
      </SectionHeading>

      <ol aria-label="Recorrido de un trabajo" className="mt-8 flex flex-wrap items-center gap-x-1 gap-y-2">
        {RECORRIDO.map((paso, i) => (
          <li key={paso} className="flex items-center gap-1">
            <span className="rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1.5 text-sm font-semibold text-white">{paso}</span>
            {i < RECORRIDO.length - 1 && <ChevronRight className="h-4 w-4 text-carbon-500" aria-hidden="true" />}
          </li>
        ))}
      </ol>

      <div className="mt-14 space-y-20 sm:mt-20 lg:space-y-28">
        {CAPITULOS.map((c, i) => {
          const invertido = i % 2 === 1;
          return (
            <article
              key={c.etiqueta}
              className={cn(
                "grid items-center gap-7 lg:gap-14",
                invertido ? "lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]"
              )}
            >
              <div className={cn(invertido && "lg:order-2")}>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-400">{c.etiqueta}</p>
                <h3 className="mt-3 text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl">{c.titulo}</h3>
                <ul className="mt-5 space-y-3">
                  {c.puntos.map((p) => (
                    <li key={p} className="flex gap-3 leading-relaxed text-carbon-200">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={cn("min-w-0", styles.reveal, invertido && "lg:order-1")}>
                <ZoomShot title={c.pantalla} alt={c.alt} img={c.img} movil={c.movil} />
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-20 flex flex-col items-start gap-5 rounded-2xl border border-brand-500/30 bg-brand-500/[0.07] p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xl font-bold text-white sm:text-2xl">¿Querés verlo con el trabajo de tu taller?</p>
          <p className="mt-1.5 text-carbon-300">En la demostración planteás cómo trabajás hoy y lo ves en el sistema.</p>
        </div>
        <WhatsAppCta context="recorrido" label="Quiero una demostración" className="w-full shrink-0 md:w-auto" />
      </div>
    </Section>
  );
}
