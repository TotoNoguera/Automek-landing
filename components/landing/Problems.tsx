import { Section, SectionHeading } from "./primitives";
import styles from "./landing.module.css";

/** Recorrido ilustrativo de un día. No es el testimonio de un taller. El dolor se ve también en celular. */
const MOMENTOS = [
  {
    hora: "8:15",
    escena: "“¿Quién venía hoy?”",
    dolor: "Los turnos anotados entre mensajes y papeles.",
    respuesta: "Abrís la agenda y ves los turnos del día y su estado.",
  },
  {
    hora: "10:40",
    escena: "“¿Mi auto ya está?”",
    dolor: "El cliente pregunta y vos salís a averiguar.",
    respuesta: "Consultás el estado de la orden. Cuando está lista, el aviso queda redactado para que lo envíes.",
  },
  {
    hora: "11:30",
    escena: "“¿Cuánto le habías pasado?”",
    dolor: "Un precio dicho de palabra y otro en un papel.",
    respuesta: "El presupuesto queda guardado con el auto y su estado.",
  },
  {
    hora: "12:30",
    escena: "“¿Qué le hicimos la otra vez?”",
    dolor: "La respuesta está en un cuaderno, o en la memoria.",
    respuesta: "Abrís el historial del vehículo y ves lo que cargaste.",
  },
  {
    hora: "16:00",
    escena: "“Fui a buscar el filtro y no había”",
    dolor: "Te enterás cuando ya lo necesitás.",
    respuesta: "Cargás un mínimo y el inicio te muestra qué repuestos llegaron a ese nivel.",
  },
  {
    hora: "18:30",
    escena: "“Trabajamos todo el día, ¿y la plata?”",
    dolor: "Señas, pagos parciales y gastos mezclados.",
    respuesta: "En Caja ves ingresos, egresos y resultado; en Deudas, lo que falta cobrar.",
  },
];

export function Problems() {
  return (
    <Section id="problemas">
      <SectionHeading eyebrow="Un día en tu taller" title="El problema no es arreglar autos. Es acordarte de todo lo demás" />
      <ol className="mt-10 grid gap-x-14 sm:mt-14 lg:grid-cols-2">
        {MOMENTOS.map((m) => (
          <li key={m.hora} className={`relative border-l border-carbon-600 pb-6 pl-5 last:pb-0 sm:pb-8 sm:pl-6 ${styles.reveal}`}>
            <span aria-hidden="true" className="absolute -left-[5px] top-1.5 h-[9px] w-[9px] rounded-full bg-brand-400 ring-4 ring-carbon-950" />
            <p className="text-sm font-bold tabular-nums text-brand-400">{m.hora}</p>
            <h3 className="mt-1 text-balance text-[1.3rem] font-bold leading-snug tracking-tight text-white">{m.escena}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-carbon-300">{m.dolor}</p>
            <p className="mt-2 rounded-xl border border-carbon-700 bg-carbon-900 px-3.5 py-2.5 text-[15px] leading-snug text-carbon-100 sm:px-4 sm:py-3 sm:leading-relaxed">
              <span className="font-semibold text-brand-400">Con AUTOMEK: </span>
              {m.respuesta}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
