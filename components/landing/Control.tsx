import telCaja from "@/public/landing/tel-caja.webp";
import telDeudas from "@/public/landing/tel-deudas.webp";
import { cn } from "@/lib/utils";
import { Chip } from "./visual/Chip";
import { Telefono } from "./visual/Telefono";
import { Etiqueta, Section, SectionHeading } from "./primitives";
import styles from "./landing.module.css";

/** Los números son los de las anotaciones sobre la pantalla de Caja */
const LEYENDA = [
  { n: 1, texto: "El saldo actual de la Caja." },
  { n: 2, texto: "Lo que entró y lo que salió hoy, con el saldo con el que empezó el día." },
  { n: 3, texto: "Registrás un ingreso o un egreso con un toque." },
];

/** La plata: dos celulares reales en un bloque azul, con la Caja anotada. */
export function Control() {
  return (
    <Section id="control" tono="oscuro" className="overflow-hidden border-t border-white/5">
      <Etiqueta eje="plata" className="mb-4" />
      <SectionHeading title="La plata del taller, clara.">
        Cada cobro queda unido a su orden y a la Caja. No hace falta reconstruir nada de memoria para saber cómo venís.
      </SectionHeading>

      <div className="mt-10 grid gap-9 lg:mt-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-14">
        <div className="relative overflow-hidden rounded-[2rem] bg-[radial-gradient(120%_90%_at_50%_0%,#38bdf8_0%,#0369a1_46%,#082f49_100%)] px-4 pt-8 sm:px-8">
          <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.2),transparent)]" />
          <div className="relative mx-auto h-[545px] max-w-[440px] lg:h-[590px]">
            {/* Deudas, detrás */}
            <div className={cn("absolute left-[-6%] top-14 w-[190px] -rotate-6 opacity-95 sm:left-0 lg:left-[2%] lg:w-[205px]", styles.flotar)}>
              <Telefono img={telDeudas} titulo="Saldos pendientes (Deudas)" alt="Deudas en AUTOMEK: órdenes con saldo pendiente y cuentas corrientes en rojo" />
            </div>
            {/* Caja, adelante, con anotaciones */}
            <div className="absolute right-[-2%] top-0 w-[236px] rotate-[3deg] sm:right-[4%] lg:right-[2%] lg:w-[250px]">
              <Telefono
                img={telCaja}
                titulo="Caja"
                alt="Caja de AUTOMEK con el saldo inicial, los ingresos y egresos de hoy y el saldo actual"
                puntos={[
                  { n: 1, x: 87, y: 83 },
                  { n: 2, x: 87, y: 58 },
                  { n: 3, x: 87, y: 21 },
                ]}
              />
            </div>
            <Chip tono="rojo" className="absolute bottom-[26px] left-0 lg:bottom-8 lg:left-[2%]">
              $ 215.000 por cobrar
            </Chip>
          </div>
        </div>

        <div>
          <h3 className="titular text-[1.6rem] leading-tight text-white sm:text-[2rem]">¿Cuánto entró y cuánto salió?</h3>
          <ol className="mt-5 space-y-3">
            {LEYENDA.map((l) => (
              <li key={l.n} className="flex items-start gap-3.5 text-[17px] leading-snug text-carbon-100">
                <span aria-hidden="true" className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[13px] font-extrabold text-carbon-950">
                  {l.n}
                </span>
                {l.texto}
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[15px] leading-relaxed text-carbon-300">
            El historial de movimientos queda a la vista. El administrador cierra la Caja cuando lo necesita, y el resumen entre dos fechas se puede exportar a CSV.
          </p>

          <h3 className="titular mt-9 border-t border-white/15 pt-8 text-[1.6rem] leading-tight text-white sm:text-[2rem]">¿Quién te debe y cuánto?</h3>
          <p className="mt-3 text-[17px] leading-relaxed text-carbon-200">
            Las órdenes con saldo quedan listadas en Deudas, con el total, lo pagado y lo pendiente. Las señas y los pagos parciales ya están descontados, y el recordatorio de pago queda redactado: lo enviás vos.
          </p>
          <p className="mt-6 border-l-2 border-brand-400 pl-4 text-base leading-relaxed text-carbon-200">
            <strong className="font-semibold text-white">Y para mirar el mes:</strong> reportes de resultados, objetivos de ingresos y de órdenes, y carga de costos del taller.
          </p>
        </div>
      </div>
    </Section>
  );
}
