import { Comparador } from "./Comparador";
import { Etiqueta, Section, SectionHeading, type Eje } from "./primitives";

/** Qué cambia en cada eje. Todo verificado contra el sistema real. */
const EJES: Array<{ eje: Eje; titulo: string; texto: string }> = [
  { eje: "plata", titulo: "La plata, a la vista", texto: "La Caja muestra el saldo y lo que entró y salió. Cada orden muestra total, pagado y pendiente, y Deudas junta lo que falta cobrar." },
  { eje: "tiempo", titulo: "Menos tiempo buscando", texto: "Un buscador por cliente, patente u orden, y el historial de cada vehículo con sus trabajos y su kilometraje." },
  { eje: "tranquilidad", titulo: "Sin acordarte de todo", texto: "El inicio marca los turnos sin confirmar, las órdenes demoradas, la plata pendiente de cobro y el stock bajo." },
];

export function Solution() {
  return (
    <Section id="solucion" tono="oscuro" className="overflow-hidden border-y border-white/5 bg-carbon-900" diferido={false}>
      <SectionHeading title="Lo que estaba en tu cabeza, a la vista.">
        Mové el cursor, o el dedo: de un lado, el escritorio de hoy. Del otro, el tablero de AUTOMEK.
      </SectionHeading>

      <div className="mt-9 lg:mt-12">
        <Comparador />
      </div>

      <div className="mt-12 grid gap-9 lg:mt-16 lg:grid-cols-3 lg:gap-10">
        {EJES.map((e) => (
          <div key={e.eje} className="border-t-2 border-white/20 pt-5">
            <Etiqueta eje={e.eje} />
            <h3 className="titular mt-2 text-[1.5rem] leading-tight text-white sm:text-[1.7rem]">{e.titulo}</h3>
            <p className="mt-2 text-[17px] leading-relaxed text-carbon-200">{e.texto}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
