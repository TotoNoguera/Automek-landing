import { PENDIENTES } from "@/lib/contenido";
import { Section, SectionHeading } from "./primitives";

/* Voz neutra mientras no se confirme la primera persona. El detalle pendiente solo aparece cuando existe. */
export function Process() {
  const pasos = [
    { titulo: "Escribís por WhatsApp", texto: "El mensaje ya está preparado y podés cambiarlo.", detalle: null },
    { titulo: "Ves AUTOMEK", texto: "Contás cómo trabajás y planteás tus dudas.", detalle: PENDIENTES.demo },
    { titulo: "Decidís", texto: "Si te sirve, se coordina la implementación.", detalle: null },
    { titulo: "Implementación", texto: "AUTOMEK queda listo para que tu taller empiece a usarlo.", detalle: PENDIENTES.implementacion },
    {
      titulo: "Capacitación y soporte",
      texto: "Los dos están incluidos.",
      detalle: [PENDIENTES.capacitacion, PENDIENTES.soporte].filter(Boolean).join(" ") || null,
    },
  ];

  return (
    <Section id="como-es" className="border-t border-carbon-700/70">
      <SectionHeading eyebrow="De la demo a tu taller" title="Primero lo ves. Después decidís" />
      <ol className="mt-10 grid gap-3 sm:mt-12 lg:grid-cols-5">
        {pasos.map((p, i) => (
          <li key={p.titulo} className="flex gap-4 rounded-2xl border border-carbon-700 bg-carbon-900 p-4 sm:p-5 lg:block">
            <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-500/15 font-bold text-brand-400">
              {i + 1}
            </span>
            <div>
              <h3 className="font-bold text-white lg:mt-4">{p.titulo}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-carbon-200">{p.texto}</p>
              {p.detalle && <p className="mt-2 text-sm leading-relaxed text-carbon-300">{p.detalle}</p>}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
