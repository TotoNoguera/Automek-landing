import { CornerDownRight } from "lucide-react";
import { Section, SectionHeading } from "./primitives";
import styles from "./landing.module.css";

const PROBLEMAS = [
  {
    tema: "Administración",
    escena: "“¿Eso ya estaba presupuestado?”",
    dolor: "Un precio dicho de palabra, otro en un papel. Nadie sabe cuál se aprobó.",
    respuesta: "Cada presupuesto queda guardado con su auto y su estado.",
  },
  {
    tema: "Información dispersa",
    escena: "“Fijate en el chat, o en el cuaderno”",
    dolor: "El teléfono en un celular, el último service en una libreta, el kilometraje de memoria.",
    respuesta: "Buscás por cliente o patente y abrís el historial del vehículo.",
  },
  {
    tema: "Trabajos",
    escena: "“¿El Gol ya está para entregar?”",
    dolor: "Para saber en qué está cada auto hay que ir a preguntar, y a veces nadie avisa.",
    respuesta: "El inicio muestra qué está en el taller, qué está listo y qué se demora.",
  },
  {
    tema: "Caja",
    escena: "“Trabajamos un montón, ¿y la plata?”",
    dolor: "Señas, pagos parciales y gastos mezclados. Cuesta saber qué entró y quién debe.",
    respuesta: "La Caja registra ingresos y egresos, y las deudas quedan listadas.",
  },
];

export function Problems() {
  return (
    <Section id="problemas">
      <SectionHeading eyebrow="¿Te suena?" title="El problema no es arreglar autos. Es seguirle el rastro a todo lo demás" />
      <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-carbon-700 bg-carbon-700 sm:mt-14 md:grid-cols-2">
        {PROBLEMAS.map((p) => (
          <li key={p.tema} className="group bg-carbon-950 p-6 transition-colors hover:bg-carbon-900 sm:p-9">
            <div className={styles.reveal}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-carbon-400">{p.tema}</h3>
              <p className="mt-3 text-balance text-2xl font-bold tracking-tight text-white sm:text-[1.7rem]">{p.escena}</p>
              <p className="mt-3 leading-relaxed text-carbon-300 max-sm:hidden">{p.dolor}</p>
              <p className="mt-5 flex gap-2.5 border-t border-carbon-700 pt-4 font-medium text-carbon-100">
                <CornerDownRight className="mt-0.5 h-5 w-5 shrink-0 text-brand-400 transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
                <span>
                  <span className="text-brand-400">Con AUTOMEK: </span>
                  {p.respuesta}
                </span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
