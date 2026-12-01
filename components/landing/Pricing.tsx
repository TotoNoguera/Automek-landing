import { Check } from "lucide-react";
import { PENDIENTES, condicionesConDetalle } from "@/lib/contenido";
import { OFFER, formatPrecio } from "@/lib/landing";
import { cn } from "@/lib/utils";
import { WhatsAppCta, WhatsAppPending, titulo2 } from "./primitives";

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
    <section id="precio" className="scroll-mt-16 bg-slate-100 px-5 py-12 text-slate-700 sm:px-8 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <div className="max-w-2xl">
          <h2 className={cn(titulo2, "text-slate-950")}>El precio, antes de hablar con nadie</h2>
          <p className="mt-4 text-base leading-relaxed sm:text-lg">
            Un pago para empezar y un abono mensual desde el segundo mes. En pesos, con impuestos incluidos.
          </p>
        </div>

        {/* Un solo plan en dos momentos: un mismo bloque, no dos tarjetas que compiten */}
        <ol className="mt-10 grid overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-[0_30px_70px_-50px_rgb(15_23_42/0.55)] md:grid-cols-[1.15fr_1fr]">
          <li className="border-t-4 border-brand-700 p-6 sm:p-10">
            <p className="font-semibold text-brand-700">Para empezar</p>
            <p className="titular mt-3 text-[3.25rem] leading-none text-slate-950 sm:text-[4rem]">{formatPrecio(OFFER.precioInicial)}</p>
            <p className="mt-3 text-lg font-semibold text-slate-900">Implementación + primer mes</p>
            <Incluye
              items={[
                { texto: "Implementación y puesta en marcha", detalle: PENDIENTES.implementacion },
                { texto: "Primer mes de uso" },
                { texto: "Capacitación incluida", detalle: PENDIENTES.capacitacion },
                { texto: "Soporte incluido", detalle: PENDIENTES.soporte },
              ]}
            />
          </li>
          <li className="border-t border-slate-200 bg-slate-50 p-6 sm:p-10 md:border-l md:border-t-4 md:border-t-slate-300">
            <p className="font-semibold text-slate-600">Desde el segundo mes</p>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-2">
              <span className="titular text-[3.25rem] leading-none text-slate-950 sm:text-[4rem]">{formatPrecio(OFFER.abonoMensual)}</span>
              <span className="text-lg font-semibold text-slate-700">por mes</span>
            </p>
            <p className="mt-3 text-lg font-semibold text-slate-900">Abono mensual</p>
            <Incluye items={[{ texto: "Soporte sin cargo aparte" }]} />
            <p className="mt-5 text-[15px] leading-relaxed text-slate-600">El primer mes ya está dentro del pago inicial.</p>
          </li>
        </ol>

        {condiciones.length > 0 && (
          <div className="mt-4 rounded-2xl border border-slate-300 bg-white p-6 sm:p-8">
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

        <div className="mt-8 flex flex-col items-start">
          <WhatsAppCta context="precio" className="w-full sm:w-auto sm:px-10" fallback={{ href: "#preguntas", label: "Ver preguntas frecuentes" }} />
          <WhatsAppPending className="mt-3" />
        </div>
      </div>
    </section>
  );
}
