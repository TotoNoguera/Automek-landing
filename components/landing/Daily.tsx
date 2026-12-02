import telHistorial from "@/public/landing/tel-historial.webp";
import telOrden from "@/public/landing/tel-orden.webp";
import telAgenda from "@/public/landing/tel-agenda.webp";
import telCaja from "@/public/landing/tel-caja.webp";
import telStock from "@/public/landing/tel-stock.webp";
import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "./primitives";

function Asoma({ img, className }: { img: { src: string; width: number; height: number }; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute overflow-hidden rounded-2xl border border-white/25 shadow-[0_24px_50px_-20px_rgb(0_0_0/0.7)]", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img.src} width={img.width} height={img.height} alt="" loading="lazy" className="block h-auto w-full" />
    </div>
  );
}

const USOS = [
  "Desde el navegador, en la compu o en el celular. Sin instalar nada.",
  "Un solo buscador: cliente, teléfono, patente, vehículo u orden.",
  "Los mensajes ya vienen escritos: los revisás y los mandás desde tu WhatsApp.",
];

const tile = "relative overflow-hidden rounded-[1.75rem] p-4 min-[400px]:p-5 sm:p-6";
const titulo = "titular text-[1.3rem] leading-tight sm:text-[1.5rem]";
const tituloMedio = "titular text-[0.92rem] leading-tight min-[400px]:text-[1.05rem] min-[430px]:text-[1.2rem] sm:text-[1.5rem]";

/** Todo lo que incluye, en una cuadrícula de bloques de distinto tamaño y color: cada área con la pantalla real que le corresponde. */
export function Daily() {
  return (
    <Section id="uso" tono="claro" className="overflow-hidden">
      <SectionHeading tono="claro" title="Un solo lugar para todo el taller.">
        Lo que hoy está en cuadernos, chats y planillas, en un sistema pensado para talleres mecánicos.
      </SectionHeading>

      <div className="mt-10 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-4 lg:mt-14 lg:grid-cols-4 lg:grid-rows-2">
        {/* Clientes y vehículos */}
        <div className={cn(tile, "min-h-[270px] bg-carbon-950 text-white min-[360px]:col-span-2 lg:row-span-2 lg:min-h-[480px]")}>
          <span className="inline-flex items-center rounded-md border-[3px] border-white bg-white px-3 py-1 text-lg font-extrabold tracking-[0.18em] text-carbon-950 shadow-lg">AD 318 QL</span>
          <h3 className={cn(titulo, "mt-4 max-w-[60%] lg:max-w-[70%]")}>Clientes y vehículos</h3>
          <p className="mt-2 max-w-[56%] text-[15px] leading-relaxed text-carbon-200 lg:max-w-[70%]">Cada cliente con sus autos, y cada auto con su historial.</p>
          <Asoma img={telHistorial} className="-bottom-24 right-4 w-[40%] rotate-[4deg] lg:-bottom-20 lg:right-8 lg:w-[46%]" />
        </div>

        {/* Presupuestos y órdenes */}
        <div className={cn(tile, "min-h-[345px] bg-brand-700 text-white")}>
          <h3 className={tituloMedio}>Presupuestos y órdenes</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-sky-50">Del precio aprobado al trabajo terminado.</p>
          <Asoma img={telOrden} className="-bottom-32 left-1/2 w-[76%] -translate-x-1/2 rotate-[-3deg]" />
        </div>

        {/* Agenda y turnos */}
        <div className={cn(tile, "min-h-[345px] bg-amber-400 text-carbon-950")}>
          <h3 className={tituloMedio}>Agenda y turnos</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-amber-950">Por mes o por semana, con la seña registrada desde el turno.</p>
          <Asoma img={telAgenda} className="-bottom-32 left-1/2 w-[76%] -translate-x-1/2 rotate-[3deg]" />
        </div>

        {/* Caja y cobros */}
        <div className={cn(tile, "min-h-[270px] bg-white text-carbon-950 min-[360px]:col-span-2 lg:col-span-2")}>
          <h3 className={cn(titulo, "max-w-[58%]")}>Caja y cobros</h3>
          <p className="mt-2 max-w-[56%] text-[15px] leading-relaxed text-slate-700">Ingresos, egresos, señas, pagos parciales y saldos pendientes.</p>
          <Asoma img={telCaja} className="-bottom-28 right-4 w-[40%] rotate-[-4deg] border-carbon-950/20 sm:w-[30%] lg:w-[28%]" />
        </div>

        {/* Stock y repuestos */}
        <div className={cn(tile, "min-h-[345px] bg-emerald-700 text-white")}>
          <h3 className={tituloMedio}>Stock y repuestos</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-emerald-50">Costo, precio y margen, con mínimo y aviso en el inicio.</p>
          <Asoma img={telStock} className="-bottom-32 left-1/2 w-[76%] -translate-x-1/2 rotate-[3deg]" />
        </div>

        {/* Reportes */}
        <div className={cn(tile, "min-h-[345px] bg-paper-2 text-carbon-950 ring-1 ring-carbon-950/10")}>
          <h3 className={tituloMedio}>Reportes y consultas</h3>
          <ul className="mt-3 space-y-2 text-[15px] leading-snug text-slate-700">
            {["Resultados del taller", "Costos y objetivos", "Registro de actividad", "Cuenta corriente"].map((r) => (
              <li key={r} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-carbon-950" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ul className="mt-8 grid gap-3 text-[15px] leading-relaxed text-slate-700 sm:grid-cols-3 sm:gap-6">
        {USOS.map((u) => (
          <li key={u} className="flex gap-3 border-t border-carbon-950/15 pt-3">
            <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-700" />
            {u}
          </li>
        ))}
      </ul>
    </Section>
  );
}
