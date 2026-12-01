import { ArrowRight, Check } from "lucide-react";
import { OFFER, formatPrecio } from "@/lib/landing";
import { Section, SectionHeading, WhatsAppCta, WhatsAppPending } from "./primitives";

const INCLUIDO = [
  { titulo: "Implementación y puesta en marcha", texto: "Dejamos AUTOMEK listo para que tu taller empiece a usarlo." },
  { titulo: "Primer mes de uso", texto: "Ya está dentro del pago inicial." },
  { titulo: "Capacitación", texto: "Para que sepas cómo trabajar con el sistema." },
  { titulo: "Soporte", texto: "Sin un cargo aparte." },
];

export function Pricing() {
  return (
    <Section id="precio" className="relative overflow-hidden border-t border-carbon-700/70 bg-carbon-900">
      <SectionHeading eyebrow="Precio" title="Sabés cuánto pagás para empezar y cuánto después" className="mx-auto text-center">
        En pesos y con impuestos incluidos.
      </SectionHeading>

      <div className="mx-auto mt-10 max-w-5xl sm:mt-14 lg:grid lg:grid-cols-[1.15fr_1fr] lg:items-stretch">
        {/* 1. Pago inicial */}
        <div className="relative rounded-3xl border border-brand-500/60 bg-carbon-950 p-6 shadow-[0_30px_90px_-35px_rgb(14_165_233/0.65)] sm:p-9 lg:z-10">
          <p className="text-sm font-bold uppercase tracking-wide text-brand-400">Para empezar</p>
          <p className="mt-1 text-lg font-semibold text-white">Implementación + primer mes</p>
          <p className="mt-4 text-6xl font-extrabold tracking-[-0.04em] text-white sm:text-7xl">{formatPrecio(OFFER.precioInicial)}</p>
          <p className="mt-2 text-carbon-200">
            Pago inicial. <strong className="text-white">Capacitación y soporte incluidos.</strong>
          </p>

          <WhatsAppCta context="precio" className="mt-7 w-full" fallback={{ href: "#preguntas", label: "Ver preguntas frecuentes" }} />
          <WhatsAppPending className="mt-3" />

          <ul className="mt-7 space-y-4 border-t border-carbon-700 pt-6">
            {INCLUIDO.map((item) => (
              <li key={item.titulo} className="flex gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500/20 text-brand-400">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <p className="text-[15px] leading-snug">
                  <span className="block font-semibold text-white">{item.titulo}</span>
                  <span className="text-carbon-300">{item.texto}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* 2. Abono: visualmente es "lo que sigue" */}
        <div className="mx-3 rounded-b-3xl border border-t-0 border-carbon-600 bg-carbon-850 p-6 sm:p-9 lg:mx-0 lg:my-8 lg:flex lg:flex-col lg:justify-center lg:rounded-b-none lg:rounded-r-3xl lg:border-l-0 lg:border-t lg:pl-12">
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-carbon-300">
            <ArrowRight className="h-4 w-4 rotate-90 text-brand-400 lg:rotate-0" aria-hidden="true" />
            Desde el segundo mes
          </p>
          <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
            <span className="text-5xl font-extrabold tracking-[-0.03em] text-white">{formatPrecio(OFFER.abonoMensual)}</span>
            <span className="text-lg font-medium text-carbon-300">por mes</span>
          </p>
          <p className="mt-3 leading-relaxed text-carbon-300">
            Es el abono mensual. El primer mes no se suma: ya lo cubre el pago inicial.
          </p>
          <p className="mt-6 border-t border-carbon-700 pt-5 text-sm text-carbon-200">
            Precios finales, con impuestos incluidos.
          </p>
        </div>
      </div>
    </Section>
  );
}
