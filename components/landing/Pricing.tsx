import { Check } from "lucide-react";
import { PENDIENTES, condicionesConDetalle } from "@/lib/contenido";
import { OFFER, formatPrecio } from "@/lib/landing";
import { cn } from "@/lib/utils";
import { WhatsAppCta, WhatsAppPending, titulo2 } from "./primitives";

/* Un presupuesto de taller: sin tachados, "desde", importes por día ni descuentos. */
export function Pricing() {
  const condiciones = condicionesConDetalle(PENDIENTES.condiciones);
  return (
    <section id="precio" className="[content-visibility:auto] [contain-intrinsic-size:auto_900px] scroll-mt-16 overflow-hidden bg-paper px-5 py-14 text-slate-700 sm:px-8 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className={cn(titulo2, "max-w-2xl text-carbon-950")}>El precio, antes de hablar con nadie</h2>
        <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-slate-600 sm:text-lg">
          Un pago para empezar y un abono mensual desde el segundo mes. En pesos, con impuestos incluidos.
        </p>

        <div className="relative mx-auto mt-12 max-w-xl -rotate-[0.8deg] bg-white px-5 pb-8 pt-9 shadow-[0_40px_80px_-40px_rgb(8_9_11/0.55)] sm:px-9 lg:mt-14 lg:max-w-2xl">
          <span aria-hidden="true" className="absolute inset-x-0 -top-2 h-2 bg-[repeating-linear-gradient(135deg,#fff_0_6px,transparent_6px_12px)]" />
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-slate-500">Presupuesto</p>
              <p className="titular text-[1.6rem] text-carbon-950">AUTOMEK</p>
            </div>
            <p aria-hidden="true" className="rotate-[7deg] rounded-md border-[3px] border-brand-700 px-3 py-1.5 text-center text-[13px] font-extrabold uppercase leading-tight tracking-wide text-brand-700">
              Capacitación
              <br />y soporte
              <br />incluidos
            </p>
          </div>

          <dl className="mt-8 space-y-7">
            <div>
              <dt className="flex items-end gap-3 text-[17px] font-semibold text-carbon-950">
                <span>Implementación + primer mes</span>
                <span aria-hidden="true" className="mb-1.5 flex-1 border-b-2 border-dotted border-slate-300" />
              </dt>
              <dd className="titular mt-1 text-[3.1rem] leading-none text-carbon-950 sm:text-[3.8rem]">{formatPrecio(OFFER.precioInicial)}</dd>
            </div>
            <div>
              <dt className="flex items-end gap-3 text-[17px] font-semibold text-carbon-950">
                <span>Abono mensual, desde el segundo mes</span>
                <span aria-hidden="true" className="mb-1.5 flex-1 border-b-2 border-dotted border-slate-300" />
              </dt>
              <dd className="mt-1 flex flex-wrap items-baseline gap-x-2">
                <span className="titular text-[3.1rem] leading-none text-carbon-950 sm:text-[3.8rem]">{formatPrecio(OFFER.abonoMensual)}</span>
                <span className="text-lg font-semibold text-slate-700">por mes</span>
              </dd>
            </div>
          </dl>

          <ul className="mt-8 space-y-3 border-t-2 border-dashed border-slate-300 pt-6">
            {[
              { texto: "Implementación y puesta en marcha", detalle: PENDIENTES.implementacion },
              { texto: "Primer mes de uso, dentro del pago inicial" },
              { texto: "Capacitación incluida", detalle: PENDIENTES.capacitacion },
              { texto: "Soporte incluido, sin cargo aparte", detalle: PENDIENTES.soporte },
            ].map((i) => (
              <li key={i.texto} className="flex gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" aria-hidden="true" />
                <p className="leading-snug">
                  <span className="font-semibold text-slate-900">{i.texto}</span>
                  {i.detalle && <span className="mt-0.5 block text-[15px] text-slate-600">{i.detalle}</span>}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[15px] text-slate-600">Precios finales, en pesos, con impuestos incluidos.</p>
        </div>

        {condiciones.length > 0 && (
          <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-slate-300 bg-white p-6 sm:p-8 lg:max-w-2xl">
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

        <div className="mt-9 flex flex-col items-center">
          <WhatsAppCta context="precio" label="Quiero ver una demo" className="w-full sm:w-auto sm:px-10" fallback={{ href: "#preguntas", label: "Ver preguntas frecuentes" }} />
          <WhatsAppPending className="mt-3" />
        </div>
      </div>
    </section>
  );
}
