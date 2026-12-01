import celular from "@/public/landing/v3-inicio-celular.webp";
import { Section, SectionHeading } from "./primitives";

/** Las áreas de gestión, con una línea de beneficio cada una. Todo verificado contra el sistema real. */
const AREAS = [
  { nombre: "Clientes y vehículos", texto: "Cada cliente con sus autos, y cada auto con su historial." },
  { nombre: "Presupuestos y órdenes", texto: "Del precio aprobado al trabajo terminado: estados, diagnóstico, kilometraje y pagos." },
  { nombre: "Agenda y turnos", texto: "Por mes o por semana, con la seña registrada desde el turno." },
  { nombre: "Caja y cobros", texto: "Ingresos, egresos, señas, pagos parciales y saldos pendientes." },
  { nombre: "Stock y repuestos", texto: "Costo, precio y margen por producto, con mínimo y aviso en el inicio." },
  { nombre: "Reportes y consultas", texto: "Resultados del taller, costos, objetivos y registro de actividad." },
];

const USOS = [
  "Desde el navegador, en la compu o en el celular. Sin instalar nada.",
  "Un solo buscador: cliente, teléfono, patente, vehículo u orden.",
  "Los mensajes ya vienen escritos: los revisás y los mandás desde tu WhatsApp.",
];

export function Daily() {
  return (
    <Section id="uso" tono="claro">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] lg:items-center lg:gap-20">
        <div>
          <SectionHeading tono="claro" title="Un solo lugar para todo el taller.">
            Lo que hoy está en cuadernos, chats y planillas, en un sistema pensado para talleres mecánicos.
          </SectionHeading>

          <dl className="mt-8 border-t border-carbon-950/15 lg:mt-10">
            {AREAS.map((a) => (
              <div key={a.nombre} className="grid gap-1 border-b border-carbon-950/15 py-4 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] sm:gap-8 sm:py-5">
                <dt className="titular text-lg text-carbon-950">{a.nombre}</dt>
                <dd className="text-[15px] leading-relaxed text-slate-700 sm:text-base">{a.texto}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-6 space-y-2 text-[15px] leading-relaxed text-slate-700">
            {USOS.map((u) => (
              <li key={u} className="flex gap-3">
                <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-700" />
                {u}
              </li>
            ))}
          </ul>
        </div>

        {/* En celular no se repite: la persona ya está mirando la página desde uno */}
        <figure className="mx-auto hidden w-[280px] lg:block">
          <div className="overflow-hidden rounded-[2.25rem] border border-carbon-950/20 bg-carbon-950 p-2.5 shadow-[0_50px_90px_-45px_rgb(8_9_11/0.7)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={celular.src} width={celular.width} height={celular.height} alt="El inicio de AUTOMEK visto en un celular" loading="lazy" className="h-auto w-full rounded-[1.75rem]" />
          </div>
          <figcaption className="mt-3 text-center text-[13px] text-slate-600">El inicio, desde el celular.</figcaption>
        </figure>
      </div>
    </Section>
  );
}
