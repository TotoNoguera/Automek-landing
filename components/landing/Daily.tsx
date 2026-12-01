import celular from "@/public/landing/v3-inicio-celular.webp";
import { cn } from "@/lib/utils";
import { Section, titulo2 } from "./primitives";

const USOS = [
  { titulo: "No instalás nada", texto: "Entrás desde el navegador, en la computadora o en el celular, con tu usuario y conexión a internet." },
  { titulo: "Buscás como te lo preguntan", texto: "Un solo buscador para encontrar por cliente, teléfono, patente, vehículo u orden." },
  { titulo: "Los mensajes ya vienen escritos", texto: "Confirmación de turno, auto listo y recordatorio de pago. Los revisás y los mandás desde tu WhatsApp." },
  { titulo: "Lo de siempre, a mano", texto: "Desde el inicio cargás un cliente, un vehículo, un presupuesto o una orden." },
];

export function Daily() {
  return (
    <Section id="uso">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:items-center lg:gap-20">
        <div>
          <h2 className={cn(titulo2, "max-w-xl text-white")}>Para el ritmo de un día de taller</h2>
          <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-carbon-200 sm:text-lg">
            Entre un auto, un llamado y un repuesto que hay que ir a buscar, lo que anotás tiene que estar a mano.
          </p>
          <dl className="mt-8 grid gap-x-10 sm:grid-cols-2">
            {USOS.map((u) => (
              <div key={u.titulo} className="border-t border-carbon-600/70 py-4 sm:py-5">
                <dt className="titular text-lg text-white">{u.titulo}</dt>
                <dd className="mt-1.5 text-[15px] leading-relaxed text-carbon-200">{u.texto}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* En celular no se repite: la persona ya está mirando la página desde uno */}
        <figure className="mx-auto hidden w-[280px] lg:block">
          <div className="overflow-hidden rounded-[2.25rem] border border-white/15 bg-carbon-950 p-2.5 shadow-[0_50px_90px_-50px_rgb(14_165_233/0.65)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={celular.src}
              width={celular.width}
              height={celular.height}
              alt="El inicio de AUTOMEK visto en un celular"
              loading="lazy"
              className="h-auto w-full rounded-[1.75rem]"
            />
          </div>
          <figcaption className="mt-3 text-center text-[13px] text-carbon-300">El inicio, desde el celular.</figcaption>
        </figure>
      </div>
    </Section>
  );
}
