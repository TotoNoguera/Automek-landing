import { Banknote, ChevronRight, Eye, FolderOpen, Package, Wallet } from "lucide-react";
import { Section, SectionHeading } from "./primitives";

/** Funciona como índice de la demostración: cada renglón abre su parada. */
const BENEFICIOS = [
  { icono: Eye, nombre: "Control", texto: "Los pendientes importantes, en el inicio.", parada: "agenda" },
  { icono: FolderOpen, nombre: "Organización", texto: "Cada auto con su cliente, presupuestos y órdenes.", parada: "historial" },
  { icono: Banknote, nombre: "Dinero", texto: "Lo pagado y lo que falta de cada orden.", parada: "cobros" },
  { icono: Wallet, nombre: "Caja", texto: "Cuánto entró, cuánto salió y el resultado.", parada: "cobros" },
  { icono: Package, nombre: "Stock", texto: "Qué repuesto llegó a su mínimo.", parada: "stock" },
];

export function Benefits() {
  return (
    <Section id="beneficios" className="border-t border-carbon-700/70 bg-carbon-900">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <SectionHeading eyebrow="Lo que ganás" title="Menos cosas dando vueltas en tu cabeza" />
        <ul className="divide-y divide-carbon-700 border-y border-carbon-700">
          {BENEFICIOS.map(({ icono: Icono, nombre, texto, parada }) => (
            <li key={nombre}>
              <a
                href={`#demo-${parada}`}
                data-parada={parada}
                className="group flex min-h-[68px] items-center gap-4 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-500/15 text-brand-400">
                  <Icono className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="flex-1 leading-snug">
                  <span className="block font-bold text-white">{nombre}</span>
                  <span className="text-[15px] text-carbon-200">{texto}</span>
                </span>
                <ChevronRight className="h-5 w-5 shrink-0 text-carbon-400 transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
