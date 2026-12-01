import { cn } from "@/lib/utils";
import { Etiqueta, Section, titulo2, type Eje } from "./primitives";
import styles from "./landing.module.css";

/** Frases en primera persona: lo que piensa un dueño de taller. Son situaciones de todos los días, no testimonios. */
const PENSAMIENTOS: Array<{ eje: Eje; texto: string }> = [
  { eje: "plata", texto: "¿Cuánto quedó este mes? No sé." },
  { eje: "plata", texto: "Me deben plata, pero no sé quién ni cuánto." },
  { eje: "tiempo", texto: "Estaba en algún mensaje. O en un papel." },
  { eje: "tranquilidad", texto: "¿Qué auto tenía pendiente? Se me quedó en la cabeza." },
  { eje: "tiempo", texto: "Me paso el día acomodando cosas en vez de trabajar." },
];

export function Problems() {
  return (
    <Section id="problemas" tono="claro">
      <div className="grid gap-9 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className={cn(titulo2, "text-carbon-950")}>No es falta de ganas. Es que el taller entero depende de tu memoria.</h2>
          <p className="mt-4 text-pretty text-[17px] leading-relaxed text-slate-600 sm:text-lg">
            Si alguna de estas frases es tuya, esto es para vos.
          </p>
        </div>

        <div>
          <ul className="border-t border-carbon-950/15">
            {PENSAMIENTOS.map((p) => (
              <li key={p.texto} className={cn("border-b border-carbon-950/15 py-5 sm:py-7", styles.reveal)}>
                <Etiqueta eje={p.eje} tono="claro" />
                <p className="titular mt-2 text-[1.4rem] leading-[1.2] text-carbon-950 sm:text-[1.9rem]">“{p.texto}”</p>
              </li>
            ))}
          </ul>
          <p className="mt-7 max-w-md text-pretty text-lg leading-snug text-slate-700 sm:text-xl">
            El taller funciona, pero porque <strong className="font-bold text-carbon-950">vos te acordás de todo</strong>. Y eso cansa.
          </p>
        </div>
      </div>
    </Section>
  );
}
