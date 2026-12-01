import { CalendarDays, CircleDollarSign, Wrench } from "lucide-react";
import { Section, SectionHeading } from "./primitives";
import styles from "./landing.module.css";

/** Solo funciones presentes en la versión publicada. Antes de agregar una, verificarla en el sistema activo. */
const GRUPOS = [
  {
    icon: CalendarDays,
    titulo: "Para atender",
    texto: "Desde que el cliente pide turno.",
    items: [
      "Clientes y vehículos con su historial",
      "Agenda mensual y semanal, con señas",
      "Confirmación de turnos con mensaje listo para WhatsApp",
      "Presupuestos con impresión o PDF",
    ],
  },
  {
    icon: Wrench,
    titulo: "Para trabajar",
    texto: "Mientras el auto está en el taller.",
    items: [
      "Órdenes con diagnóstico, kilometraje y estados",
      "Stock de repuestos, compras y ajustes",
      "Registro de técnicos y especialidades",
      "Buscador de clientes, patentes y órdenes",
    ],
  },
  {
    icon: CircleDollarSign,
    titulo: "Para decidir",
    texto: "Cuando mirás los números.",
    items: [
      "Caja con cierres y resumen por fechas",
      "Deudas y cuenta corriente",
      "Resumen mensual y resultados del taller",
      "Costos, objetivos y registro de actividad",
    ],
  },
];

export function Features() {
  return (
    <Section id="funciones">
      <SectionHeading eyebrow="Funciones" title="Todo el recorrido, en un mismo sistema" />
      <div className="mt-10 grid gap-8 sm:mt-14 md:grid-cols-3 md:gap-8">
        {GRUPOS.map(({ icon: Icon, titulo, texto, items }) => (
          <div key={titulo} className={styles.reveal}>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-500/15 text-brand-400 ring-1 ring-inset ring-brand-500/30">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-white">{titulo}</h3>
                <p className="text-sm text-carbon-400">{texto}</p>
              </div>
            </div>
            <ul className="mt-5 divide-y divide-carbon-700 border-t border-carbon-700">
              {items.map((item) => (
                <li key={item} className="py-2.5 text-sm leading-snug text-carbon-200 sm:py-3 sm:text-[15px]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
