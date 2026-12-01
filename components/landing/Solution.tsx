import { cn } from "@/lib/utils";
import { Etiqueta, Section, SectionHeading, type Eje } from "./primitives";
import styles from "./landing.module.css";

/** Cada fila es una pregunta de todos los días, cómo se resuelve hoy y cómo se resuelve con el sistema. Todo verificado contra el sistema real. */
const CAMBIOS: Array<{ eje: Eje; pregunta: string; antes: string; ahora: string }> = [
  { eje: "plata", pregunta: "¿Cuánto quedó?", antes: "Sumar a mano.", ahora: "La Caja muestra el saldo, lo que entró y lo que salió." },
  {
    eje: "plata",
    pregunta: "¿Quién me debe?",
    antes: "Un renglón perdido en un cuaderno.",
    ahora: "Cada orden muestra total, pagado y pendiente. Deudas los junta.",
  },
  { eje: "tiempo", pregunta: "¿Dónde estaba ese dato?", antes: "Buscar entre papeles y chats.", ahora: "Un buscador por cliente, patente u orden." },
  {
    eje: "tiempo",
    pregunta: "¿Qué se le hizo a este auto?",
    antes: "Acordarte, o ir a revisar el cuaderno.",
    ahora: "El historial del vehículo, con cada orden y su kilometraje.",
  },
  {
    eje: "tranquilidad",
    pregunta: "¿Qué tengo pendiente?",
    antes: "Todo en la memoria.",
    ahora: "El inicio marca turnos sin confirmar, órdenes demoradas y stock bajo.",
  },
];

export function Solution() {
  return (
    <Section id="solucion" tono="oscuro" className="border-y border-white/5 bg-carbon-900">
      <SectionHeading title="Lo que estaba en tu cabeza, a la vista.">
        AUTOMEK junta en un solo lugar lo que hoy está repartido entre papeles, mensajes y tu memoria.
      </SectionHeading>

      <div className="mt-10 lg:mt-14">
        {/* Encabezados de columna: solo en escritorio */}
        <div aria-hidden="true" className="hidden gap-8 border-b border-white/15 pb-3 text-[13px] font-semibold uppercase tracking-[0.12em] text-carbon-400 lg:grid lg:grid-cols-[1.05fr_1fr_1.4fr]">
          <span>La pregunta</span>
          <span>Hoy</span>
          <span className="text-brand-400">Con AUTOMEK</span>
        </div>

        <ol>
          {CAMBIOS.map((c) => (
            <li key={c.pregunta} className={cn("border-b border-white/10 py-6 lg:grid lg:grid-cols-[1.05fr_1fr_1.4fr] lg:gap-8 lg:py-8", styles.reveal)}>
              <div>
                <Etiqueta eje={c.eje} />
                <h3 className="titular mt-1.5 text-[1.35rem] leading-tight text-white sm:text-2xl">{c.pregunta}</h3>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-carbon-300 lg:mt-1 lg:text-base">
                <span className="block text-[13px] font-semibold uppercase tracking-[0.12em] text-carbon-400 lg:hidden">Hoy</span>
                {c.antes}
              </p>
              <p className="mt-3 border-l-2 border-brand-400 pl-4 text-[17px] leading-snug text-white lg:mt-1 lg:text-lg">
                <span className="mb-0.5 block text-[13px] font-semibold uppercase tracking-[0.12em] text-brand-400 lg:hidden">Con AUTOMEK</span>
                {c.ahora}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
