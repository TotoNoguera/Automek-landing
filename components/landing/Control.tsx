import saldoMovil from "@/public/landing/v3-orden-pagos.webp";
import deudas from "@/public/landing/v3-deudas-tarjeta.webp";
import cajaMovil from "@/public/landing/v3-caja-saldo.webp";
import caja from "@/public/landing/v3-caja-escritorio.webp";
import { cn } from "@/lib/utils";
import { Pantalla } from "./Pantalla";
import { Etiqueta, Section, SectionHeading } from "./primitives";

function Puntos({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 border-t border-white/15 text-[15px] text-carbon-100 max-sm:hidden">
      {items.map((p) => (
        <li key={p} className="flex items-baseline gap-3 border-b border-white/15 py-2.5">
          <span aria-hidden="true" className="h-px w-4 shrink-0 -translate-y-1 bg-brand-400" />
          {p}
        </li>
      ))}
    </ul>
  );
}

const pregunta = "titular text-[1.6rem] leading-tight text-white sm:text-[2rem]";
const fila = "grid items-center gap-7 lg:grid-cols-12 lg:gap-12";

/** La plata, planteada como las dos preguntas que se hace el dueño. */
export function Control() {
  return (
    <Section id="control" tono="oscuro" className="border-t border-white/5">
      <Etiqueta eje="plata" className="mb-4" />
      <SectionHeading title="La plata del taller, clara.">
        Cada cobro queda unido a su orden y a la Caja. No hace falta reconstruir nada de memoria para saber cómo venís.
      </SectionHeading>

      <div className={cn(fila, "mt-10 lg:mt-16")}>
        <div className="lg:col-span-4">
          <h3 className={pregunta}>¿Quién te debe y cuánto?</h3>
          <p className="mt-3 text-[17px] leading-relaxed text-carbon-200">
            Las órdenes con saldo quedan listadas en Deudas, con el total, lo pagado y lo pendiente.
          </p>
          <Puntos items={["Señas y pagos parciales descontados", "Recordatorio de pago redactado: lo enviás vos", "Cuenta corriente por cliente"]} />
        </div>
        <Pantalla
          movil={saldoMovil}
          escritorio={deudas}
          titulo="Saldos pendientes"
          alt="Saldo pendiente en AUTOMEK, con el total, lo pagado y lo que falta cobrar"
          className="mx-auto w-full max-w-[420px] md:max-w-none lg:col-span-8"
        />
      </div>

      <div className={cn(fila, "mt-14 border-t border-white/15 pt-12 lg:mt-24 lg:pt-20")}>
        <div className="lg:order-2 lg:col-span-4">
          <h3 className={pregunta}>¿Cuánto entró y cuánto salió?</h3>
          <p className="mt-3 text-[17px] leading-relaxed text-carbon-200">
            La Caja muestra el saldo, lo que entró y salió en el día y lo que todavía no cerraste, con el historial de movimientos.
          </p>
          <Puntos items={["Ingresos y gastos por categoría", "Resumen entre dos fechas, exportable a CSV", "Cierre de Caja a cargo del administrador"]} />
        </div>
        <Pantalla
          movil={cajaMovil}
          escritorio={caja}
          titulo="Caja"
          alt="Caja de AUTOMEK con saldo actual, ingresos y egresos del día, y el resultado de lo que está sin cerrar"
          className="mx-auto w-full max-w-[420px] md:max-w-none lg:order-1 lg:col-span-8"
        />
      </div>

      <p className="mt-12 max-w-3xl text-pretty border-l-2 border-brand-400 pl-4 text-base leading-relaxed text-carbon-200 lg:mt-20 lg:text-lg">
        <strong className="font-semibold text-white">Y para mirar el mes:</strong> reportes de resultados, objetivos de ingresos y
        de órdenes, y carga de costos del taller.
      </p>
    </Section>
  );
}
