import { Check } from "lucide-react";
import { PENDIENTES, condicionesConDetalle } from "@/lib/contenido";
import { OFFER, formatPrecio } from "@/lib/landing";
import { WhatsAppCta, WhatsAppPending } from "./primitives";

function Incluye({ items }: { items: Array<{ texto: string; detalle?: string | null }> }) {
  return (
    <ul className="mt-6 space-y-3 border-t border-slate-200 pt-5">
      {items.map((i) => (
        <li key={i.texto} className="flex gap-3">
          <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" aria-hidden="true" />
          <p className="leading-snug">
            <span className="font-semibold text-slate-900">{i.texto}</span>
            {i.detalle && <span className="mt-0.5 block text-[15px] text-slate-600">{i.detalle}</span>}
          </p>
        </li>
      ))}
    </ul>
  );
}

/* Sección clara: el precio se lee distinto del resto. Sin tachados, "desde", importes por día ni descuentos. */
export function Pricing() {
  const condiciones = condicionesConDetalle(PENDIENTES.condiciones);
  return (
    <section id="precio" className="scroll-mt-16 bg-slate-100 px-5 py-14 text-slate-700 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-brand-700">Precio</p>
          <h2 className="mt-3 text-balance text-[1.85rem] font-bold leading-[1.15] tracking-tight text-slate-950 sm:text-4xl">
            Un pago para empezar. Un abono para seguir
          </h2>
          <p className="mt-3 text-lg">En pesos, con impuestos incluidos.</p>
        </div>

        <ol className="mt-10 grid gap-4 md:grid-cols-2 md:items-stretch">
          <li className="rounded-3xl border-2 border-brand-700 bg-white p-6 shadow-[0_24px_60px_-30px_rgb(3_105_161/0.45)] sm:p-8">
            <p className="text-sm font-bold uppercase tracking-wide text-brand-700">1. Para empezar</p>
            <p className="mt-3 text-[3.25rem] font-extrabold leading-none tracking-[-0.04em] text-slate-950 sm:text-6xl">
              {formatPrecio(OFFER.precioInicial)}
            </p>
            <p className="mt-2 text-lg font-semibold text-slate-900">Implementación + primer mes</p>
            <Incluye
              items={[
                { texto: "Implementación y puesta en marcha", detalle: PENDIENTES.implementacion },
                { texto: "Primer mes de uso" },
                { texto: "Capacitación incluida", detalle: PENDIENTES.capacitacion },
                { texto: "Soporte incluido", detalle: PENDIENTES.soporte },
              ]}
            />
          </li>
          <li className="rounded-3xl border border-slate-300 bg-white p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-wide text-slate-600">2. Desde el segundo mes</p>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-2">
              <span className="text-[3.25rem] font-extrabold leading-none tracking-[-0.04em] text-slate-950 sm:text-6xl">
                {formatPrecio(OFFER.abonoMensual)}
              </span>
              <span className="text-lg font-semibold text-slate-700">por mes</span>
            </p>
            <p className="mt-2 text-lg font-semibold text-slate-900">Abono mensual</p>
            <p className="mt-3 leading-relaxed">El primer mes ya está dentro del pago inicial.</p>
            <Incluye items={[{ texto: "Soporte sin cargo aparte" }]} />
          </li>
        </ol>

        {condiciones.length > 0 && (
          <div className="mt-4 rounded-3xl border border-slate-300 bg-white p-6 sm:p-8">
            <h3 className="text-lg font-bold text-slate-950">Antes de decidir</h3>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              {condiciones.map((c) => (
                <div key={c.nombre}>
                  <dt className="font-semibold text-slate-900">{c.nombre}</dt>
                  <dd className="text-[15px] text-slate-600">{c.detalle}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        <div className="mt-8 flex flex-col items-center">
          <WhatsAppCta context="precio" className="w-full sm:w-auto sm:px-10" fallback={{ href: "#preguntas", label: "Ver preguntas frecuentes" }} />
          <WhatsAppPending className="mt-3" />
        </div>
      </div>
    </section>
  );
}
