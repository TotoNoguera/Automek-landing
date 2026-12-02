import { cn } from "@/lib/utils";
import { NotaCalculadora, NotaCalendario, NotaCuaderno, NotaPostit, NotaTicket, NotaWhatsApp } from "./visual/Notas";
import { Section, titulo2 } from "./primitives";
import styles from "./landing.module.css";

/** Para quien usa lector de pantalla: lo que muestra el escritorio, dicho en palabras. */
const SITUACIONES = [
  "¿Cuánto quedó este mes? No sé.",
  "Me deben plata, pero no sé quién ni cuánto.",
  "Estaba en algún mensaje. O en un papel.",
  "¿Qué auto tenía pendiente? Se me quedó en la cabeza.",
  "Me paso el día acomodando cosas en vez de trabajar.",
];

/** El escritorio de un taller: papeles, mensajes y números sueltos. Cada objeto es una situación real, dibujada. */
export function Problems() {
  return (
    <Section id="problemas" tono="claro" className="overflow-hidden" diferido={false}>
      <h2 className={cn(titulo2, "max-w-3xl text-carbon-950 lg:text-[3.4rem]")}>Todo esto vive en tu cabeza.</h2>
      <p className="mt-4 max-w-xl text-pretty text-[17px] leading-relaxed text-slate-600 sm:text-lg">
        Papeles, mensajes, números sueltos y cosas que no podés olvidarte. Si alguna de estas es tuya, esto es para vos.
      </p>

      <ul className="sr-only">
        {SITUACIONES.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>

      <div aria-hidden="true" className={cn("mx-auto mt-12 grid max-w-md grid-cols-2 gap-x-4 gap-y-9 sm:max-w-2xl sm:gap-x-6 lg:mt-16 lg:max-w-5xl lg:grid-cols-12 lg:gap-y-10", styles.reveal)}>
        <NotaWhatsApp className="col-span-2 -rotate-1 lg:col-span-5" />
        <NotaCuaderno className="-rotate-2 lg:col-span-4 lg:mt-10 lg:rotate-1" />
        <NotaPostit className="mt-10 rotate-3 lg:col-span-3 lg:mt-0 lg:-rotate-2" />
        <NotaCalculadora className="rotate-2 lg:col-span-3 lg:-mt-4" />
        <NotaTicket className="mt-6 -rotate-2 lg:col-span-3 lg:mt-8 lg:rotate-2" />
        <NotaCalendario className="col-span-2 mx-auto w-3/5 rotate-[-2deg] sm:w-2/5 lg:col-span-3 lg:mx-0 lg:w-full lg:rotate-3" />
      </div>

      <p className="mt-14 max-w-2xl text-pretty text-[1.55rem] font-semibold leading-snug text-carbon-950 sm:text-[2rem]">
        El taller funciona, pero porque <span className="underline decoration-amber-500 decoration-[5px] underline-offset-[6px]">vos te acordás de todo</span>. Y eso cansa.
      </p>
    </Section>
  );
}
