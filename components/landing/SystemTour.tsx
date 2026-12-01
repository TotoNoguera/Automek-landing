import { Explorer } from "./Explorer";
import { Section, SectionHeading, WhatsAppCta } from "./primitives";

export function SystemTour() {
  return (
    <Section id="funcionalidades">
      <SectionHeading title="Esto es lo que vas a usar todos los días">
        Pantallas reales de AUTOMEK. Los nombres, las patentes y los importes son de ejemplo.
      </SectionHeading>

      <Explorer />

      <div id="sistema-cta" className="mt-10 flex flex-col gap-5 border-y border-carbon-600/70 py-7 md:flex-row md:items-center md:justify-between lg:mt-16">
        <p className="titular text-xl text-white sm:text-2xl">¿Querés verlo con un caso de tu taller?</p>
        <WhatsAppCta context="recorrido" className="w-full shrink-0 md:w-auto" />
      </div>
    </Section>
  );
}
