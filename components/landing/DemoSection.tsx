import { Demo } from "./Demo";
import { Section, SectionHeading, WhatsAppCta } from "./primitives";

const ADEMAS = [
  "Presupuestos para imprimir o guardar en PDF",
  "Búsqueda por cliente o patente",
  "Cuenta corriente",
  "Costos y objetivos",
  "Resultados del taller",
  "Registro de actividad",
];

export function DemoSection() {
  return (
    <Section id="demo" className="border-t border-carbon-700/70">
      <SectionHeading eyebrow="Cómo funciona" title="Seguí un auto, desde el turno hasta el cobro">
        Pantallas reales de AUTOMEK. Los nombres, patentes e importes son de ejemplo.
      </SectionHeading>

      <Demo />

      <div className="mt-14 border-t border-carbon-700 pt-8">
        <h3 className="text-[13px] font-semibold uppercase tracking-wide text-carbon-300">Además</h3>
        <ul className="mt-4 grid gap-x-8 gap-y-2.5 text-[15px] text-carbon-100 sm:grid-cols-2 lg:grid-cols-3">
          {ADEMAS.map((a) => (
            <li key={a} className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
              {a}
            </li>
          ))}
        </ul>
      </div>

      <div id="demo-cta" className="mt-12 flex flex-col gap-5 rounded-2xl border border-brand-500/30 bg-brand-500/[0.08] p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
        <p className="text-balance text-xl font-bold text-white sm:text-2xl">Contá un caso de tu taller y miralo en el sistema</p>
        <WhatsAppCta context="recorrido" className="w-full shrink-0 md:w-auto" />
      </div>
    </Section>
  );
}
