import { cn } from "@/lib/utils";
import { Section, titulo2 } from "./primitives";
import styles from "./landing.module.css";

/**
 * Situaciones de todos los días, no testimonios. El color de la marca repite el de los avisos del sistema:
 * rojo para lo atrasado, ámbar para lo pendiente y celeste para lo que está listo.
 */
const SITUACIONES = [
  { frase: "¿Mi auto ya está?", detalle: "Estaba listo desde ayer y nadie le avisó al cliente.", tono: "bg-brand-400" },
  { frase: "Después te paso lo que falta", detalle: "Pasan las semanas y el saldo depende de que alguien se acuerde.", tono: "bg-amber-400" },
  { frase: "¿Cuánto me habías pasado?", detalle: "Diste un precio, no contestaron y ya no sabés si quedó pendiente.", tono: "bg-amber-400" },
  { frase: "Ese auto está parado hace días", detalle: "La orden se atrasó y te enterás cuando el dueño reclama.", tono: "bg-red-400" },
  { frase: "Fui a buscar el filtro y no había", detalle: "El repuesto se terminó justo con el auto en el elevador.", tono: "bg-amber-400" },
  { frase: "Trabajamos todo el día, ¿y la plata?", detalle: "Señas, pagos parciales y gastos mezclados sin una cuenta clara.", tono: "bg-red-400" },
];

export function Problems() {
  return (
    <Section id="problemas">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className={cn(titulo2, "text-white")}>Arreglar el auto es una cosa. Acordarte de todo lo demás, otra</h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-carbon-200 sm:text-lg">
            Cuando el taller se lleva entre el cuaderno, el WhatsApp y la memoria, estas frases se repiten.
          </p>
        </div>

        <ul className="border-t border-carbon-600/70">
          {SITUACIONES.map((s) => (
            <li key={s.frase} className={cn("grid grid-cols-[auto_1fr] gap-x-4 border-b border-carbon-600/70 py-3.5 sm:gap-x-6 sm:py-6", styles.reveal)}>
              <span aria-hidden="true" className={cn("mt-2.5 h-2 w-2 rounded-full sm:mt-3", s.tono)} />
              <div>
                <h3 className="titular text-[1.15rem] leading-snug text-white sm:text-[1.65rem]">“{s.frase}”</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-carbon-300 sm:text-base">{s.detalle}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
