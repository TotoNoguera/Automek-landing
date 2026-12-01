import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "./primitives";
import styles from "./landing.module.css";

/** Cómo se conecta el trabajo dentro del sistema. Cada paso está verificado contra el sistema real. */
const PASOS = [
  { nombre: "Turno", texto: "Queda en la agenda con el cliente y el auto. Si dejan una seña, la cargás ahí y entra en Caja." },
  { nombre: "Presupuesto", texto: "Se guarda como pendiente, aprobado o rechazado, para imprimirlo o guardarlo en PDF." },
  { nombre: "Orden", texto: "El aprobado se convierte en orden. En proceso, descuenta del stock los repuestos vinculados." },
  { nombre: "Cobro", texto: "La seña ya figura descontada. Registrás el pago, entra en Caja y ves cuánto falta." },
  { nombre: "Próxima visita", texto: "En el historial del auto están sus órdenes, kilometraje, presupuestos y turnos." },
];

export function Solution() {
  return (
    <Section id="solucion" className="border-y border-carbon-700/70 bg-carbon-900">
      <SectionHeading title="Lo cargás una vez y acompaña al auto">
        AUTOMEK une cada paso del trabajo. Lo que anotás en el turno o en el presupuesto sigue estando cuando cobrás y cuando
        el auto vuelve.
      </SectionHeading>

      {/* Un mismo hilo: vertical en celular, horizontal en escritorio */}
      <ol className="mt-10 lg:mt-16 lg:grid lg:grid-cols-5">
        {PASOS.map((p, i) => (
          <li
            key={p.nombre}
            className={cn(
              "relative border-l border-brand-500/40 pb-5 pl-6 sm:pb-7 last:border-transparent last:pb-0 lg:border-l-0 lg:border-t lg:pb-0 lg:pl-0 lg:pr-6 lg:pt-7 lg:last:border-brand-500/40",
              styles.reveal
            )}
          >
            <span
              aria-hidden="true"
              className="absolute -left-[6px] top-1.5 h-[11px] w-[11px] rounded-full border-2 border-brand-400 bg-carbon-900 lg:-top-[6px] lg:left-0"
            />
            <h3 className="titular text-xl text-white">
              <span className="sr-only">Paso {i + 1}: </span>
              {p.nombre}
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-carbon-200">{p.texto}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
