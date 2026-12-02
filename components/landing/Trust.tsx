import { Check } from "lucide-react";
import { PENDIENTES, testimoniosPublicables, videosCompletos } from "@/lib/contenido";
import { cn } from "@/lib/utils";
import { Etiqueta, Section, titulo2 } from "./primitives";

/*
 * Solo hechos confirmados: titular, localidad, acceso a las conversaciones (publicado en Privacidad),
 * demostración como primer paso, y capacitación y soporte incluidos.
 * La versión en primera persona se activa con PENDIENTES.primeraPersona, cuando el titular la confirme.
 * No hay testimonios, clientes ni cifras: la prueba son cosas que la persona puede verificar antes de decidir.
 */
export function Trust() {
  const yo = PENDIENTES.primeraPersona;
  const videos = videosCompletos(PENDIENTES.videos);
  const testimonios = testimoniosPublicables(PENDIENTES.testimonios);

  const pasos = [
    { titulo: "Pedís la demostración", texto: "Por WhatsApp. Contás cómo trabaja tu taller, planteás tus dudas y ves AUTOMEK funcionando.", detalle: PENDIENTES.demo },
    { titulo: "Se implementa", texto: "Si te sirve, se coordina la implementación para que tu taller empiece a usarlo.", detalle: PENDIENTES.implementacion },
    {
      titulo: "Te acompañamos",
      texto: "La capacitación y el soporte están incluidos.",
      detalle: [PENDIENTES.capacitacion, PENDIENTES.soporte].filter(Boolean).join(" ") || null,
    },
  ];

  const comprobar = [
    "Ves pantallas reales del sistema en esta página, con datos de ejemplo.",
    "Ves el sistema funcionando en la demostración, antes de decidir.",
    "El precio está publicado, con impuestos incluidos.",
  ];

  return (
    <Section id="quien" tono="oscuro" className="border-y border-white/5 bg-carbon-900">
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Etiqueta eje="tranquilidad" className="mb-4" />
          <h2 className={cn(titulo2, "text-white")}>No te dejamos solo con un sistema nuevo.</h2>
          <p className="mt-4 text-pretty text-[17px] leading-relaxed text-carbon-200 sm:text-lg">Primero lo ves. Después decidís.</p>

          {/* Un camino: cada paso es una señal sobre la ruta */}
          <ol className="relative mt-9 pl-[3.75rem]">
            <span aria-hidden="true" className="absolute bottom-3 left-[17px] top-3 w-3.5 rounded-full bg-carbon-950 ring-1 ring-white/10" />
            <span aria-hidden="true" className="absolute bottom-5 left-[23px] top-5 w-[2px] bg-[repeating-linear-gradient(to_bottom,#fbbf24_0_14px,transparent_14px_28px)]" />
            {pasos.map((p, i) => (
              <li key={p.titulo} className="relative pb-10 last:pb-0">
                <span
                  aria-hidden="true"
                  className="titular absolute -left-[3.75rem] top-0 flex h-[48px] w-[48px] items-center justify-center rounded-xl border-2 border-white bg-brand-600 text-[1.4rem] font-extrabold text-white shadow-[0_12px_26px_-10px_rgb(14_165_233/0.9)] ring-[5px] ring-carbon-900"
                >
                  {i + 1}
                </span>
                <h3 className="titular pt-1 text-xl text-white sm:text-2xl">{p.titulo}</h3>
                <p className="mt-1.5 text-[17px] leading-relaxed text-carbon-200">{p.texto}</p>
                {p.detalle && <p className="mt-2 text-sm leading-relaxed text-carbon-300">{p.detalle}</p>}
              </li>
            ))}
          </ol>
        </div>

        <div>
          <p className="text-sm font-semibold text-brand-400">Quién está detrás de AUTOMEK</p>
          <h2 className={cn(titulo2, "mt-3 text-white")}>
            {yo ? "Detrás de AUTOMEK vas a hablar conmigo" : "Detrás de AUTOMEK hay un nombre y un apellido"}
          </h2>
          <p className="mt-4 text-pretty text-[17px] leading-relaxed text-carbon-200 sm:text-lg">
            {yo
              ? "Soy Tomás Noguera, de La Plata. Desarrollo AUTOMEK, un sistema de gestión para talleres mecánicos. Contame cómo trabaja tu taller y en la demostración lo vemos en el sistema."
              : "AUTOMEK es un sistema de gestión para talleres mecánicos. Su titular es Tomás Noguera, de La Plata."}
          </p>

          {/* Sin foto autorizada se muestran las iniciales: nunca una imagen de stock */}
          <div className="mt-7 flex items-center gap-4 border-t border-white/15 pt-6">
            {PENDIENTES.foto ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={PENDIENTES.foto} alt="Tomás Noguera, titular de AUTOMEK" className="h-20 w-20 shrink-0 rounded-full object-cover" />
            ) : (
              <span aria-hidden="true" className="titular flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-brand-400/50 text-xl text-brand-400">
                TN
              </span>
            )}
            <p className="leading-snug">
              <span className="titular block text-xl text-white">Tomás Noguera</span>
              <span className="text-[15px] text-carbon-200">Titular de AUTOMEK · La Plata, Buenos Aires</span>
            </p>
          </div>
          <p className="mt-5 text-[15px] leading-relaxed text-carbon-300">
            {yo
              ? "Del lado de AUTOMEK, solo yo tengo acceso a las conversaciones de WhatsApp."
              : "Del lado de AUTOMEK, a las conversaciones de WhatsApp accede solo su titular."}
          </p>

          <div className="mt-8 rounded-2xl border border-white/10 bg-carbon-950 p-5 sm:p-6">
            <h3 className="titular text-lg text-white">Podés comprobarlo antes de decidir</h3>
            <ul className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-carbon-200">
              {comprobar.map((c) => (
                <li key={c} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-emerald-400" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Videos reales: el bloque no existe mientras no haya grabaciones completas */}
      {videos.length > 0 && (
        <div className="relative mt-14">
          <h3 className="text-2xl font-bold text-white">Mirá el sistema funcionando</h3>
          <p className="mt-2 text-carbon-300">Grabaciones del sistema con datos de ejemplo.</p>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {videos.map((v) => (
              <li key={v.src}>
                <video controls playsInline preload="none" poster={v.poster} className="w-full rounded-2xl border border-carbon-600">
                  <source src={v.src} />
                  <track kind="captions" src={v.subtitulos} srcLang="es" label="Español" default />
                </video>
                <p className="mt-2 font-semibold text-white">{v.titulo}</p>
                <p className="text-sm text-carbon-300">{v.descripcion}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Testimonios: solo reales y con permiso escrito */}
      {testimonios.length > 0 && (
        <ul className="relative mt-14 grid gap-6 md:grid-cols-2">
          {testimonios.map((t) => (
            <li key={t.nombre + t.taller} className="rounded-2xl border border-carbon-600 bg-carbon-950 p-6">
              <blockquote className="text-lg leading-relaxed text-white">“{t.texto}”</blockquote>
              <p className="mt-4 text-sm text-carbon-300">
                <strong className="text-carbon-100">{t.nombre}</strong> · {t.taller}
                {t.localidad && ` · ${t.localidad}`}
                {t.usaDesde && ` · Usa AUTOMEK desde ${t.usaDesde}`}
              </p>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
