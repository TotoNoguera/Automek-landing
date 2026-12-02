import { Explorer } from "./Explorer";
import { Section, SectionHeading, WhatsAppCta } from "./primitives";

export function SystemTour() {
  return (
    <Section id="funcionalidades" tono="claro" diferido={false}>
      <SectionHeading tono="claro" title="Mirá cómo contesta AUTOMEK.">
        Pantallas reales del sistema, con datos de ejemplo. Cada una resuelve algo que hoy hacés de memoria.
      </SectionHeading>

      <Explorer />

      <div
        id="sistema-cta"
        className="mt-12 flex flex-col gap-5 rounded-[2rem] bg-carbon-950 p-6 sm:p-8 md:flex-row md:items-center md:justify-between lg:mt-16"
      >
        <p className="titular text-balance text-[1.4rem] leading-tight text-white sm:text-2xl">¿Querés verlo con un caso de tu taller?</p>
        <WhatsAppCta context="recorrido" label="Sí, quiero verlo" className="w-full shrink-0 md:w-auto" />
      </div>
    </Section>
  );
}
