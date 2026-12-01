import { GraduationCap, MapPin, MessageCircle, MonitorPlay } from "lucide-react";
import { PENDIENTES, testimoniosPublicables, videosCompletos } from "@/lib/contenido";
import { Section } from "./primitives";

/*
 * Solo hechos confirmados: titular, localidad, acceso a las conversaciones (publicado en Privacidad),
 * demostración como primer paso, y capacitación y soporte incluidos.
 * La versión en primera persona se activa con PENDIENTES.primeraPersona, cuando el titular la confirme.
 */
export function Trust() {
  const yo = PENDIENTES.primeraPersona;
  const videos = videosCompletos(PENDIENTES.videos);
  const testimonios = testimoniosPublicables(PENDIENTES.testimonios);

  const compromisos = [
    {
      icono: MonitorPlay,
      titulo: "Primero lo ves",
      texto: "El primer paso es una demostración: mirás el sistema y planteás tus dudas antes de decidir.",
    },
    {
      icono: MessageCircle,
      titulo: yo ? "Tus mensajes los veo yo" : "Un solo acceso a tus mensajes",
      texto: yo
        ? "Del lado de AUTOMEK, solo yo tengo acceso a las conversaciones de WhatsApp."
        : "Del lado de AUTOMEK, a las conversaciones de WhatsApp accede solo su titular.",
    },
    {
      icono: GraduationCap,
      titulo: "No quedás solo con el sistema",
      texto: "La capacitación y el soporte están incluidos.",
    },
  ];

  return (
    <Section id="quien" className="relative overflow-hidden border-t border-carbon-700/70 bg-carbon-900">
      <div aria-hidden="true" className="pointer-events-none absolute left-[-20%] top-0 h-[520px] w-[720px] bg-[radial-gradient(closest-side,rgb(14_165_233/0.13),transparent)]" />
      {/* En celular: título, persona y compromisos. En escritorio: persona a la izquierda */}
      <div className="relative grid gap-7 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-0">
        <div className="lg:col-start-2 lg:row-start-1">
          <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-brand-400">Quién está detrás de AUTOMEK</p>
          <h2 className="mt-3 text-balance text-[1.85rem] font-bold leading-[1.15] tracking-tight text-white sm:text-4xl">
            {yo ? "Detrás de AUTOMEK vas a hablar conmigo" : "Detrás de AUTOMEK hay un nombre y un apellido"}
          </h2>
        </div>

        {/* Tarjeta de la persona. Sin foto autorizada se muestran sus iniciales: nunca una imagen de stock */}
        <div className="rounded-3xl border border-brand-500/40 bg-carbon-950 p-5 shadow-[0_30px_80px_-40px_rgb(14_165_233/0.6)] sm:p-9 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center">
          <div className="flex items-center gap-4 lg:block">
            {PENDIENTES.foto ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={PENDIENTES.foto} alt="Tomás Noguera, titular de AUTOMEK" className="h-24 w-24 shrink-0 rounded-2xl object-cover lg:aspect-square lg:h-auto lg:w-full" />
            ) : (
              <div aria-hidden="true" className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-500/15 text-2xl font-extrabold text-brand-400 ring-1 ring-inset ring-brand-500/40 lg:h-28 lg:w-28 lg:text-4xl">
                TN
              </div>
            )}
            <div className="min-w-0 lg:mt-6">
              <p className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Tomás Noguera</p>
              <p className="text-carbon-200">Titular de AUTOMEK</p>
            </div>
          </div>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-carbon-600 px-3 py-1.5 text-sm text-carbon-100">
            <MapPin className="h-4 w-4 text-brand-400" aria-hidden="true" />
            La Plata, Buenos Aires
          </p>
        </div>

        <div className="lg:col-start-2 lg:row-start-2">
          <p className="text-pretty text-lg leading-relaxed text-carbon-200 lg:mt-4">
            {yo
              ? "Soy Tomás Noguera, de La Plata. Desarrollo AUTOMEK, un sistema de gestión para talleres mecánicos. Contame cómo trabaja tu taller y en la demostración lo vemos en el sistema."
              : "AUTOMEK es un sistema de gestión para talleres mecánicos. Su titular es Tomás Noguera, de La Plata. En la demostración contás cómo trabaja tu taller y lo ves en el sistema."}
          </p>
          <ul className="mt-7 space-y-5">
            {compromisos.map(({ icono: Icono, titulo, texto }) => (
              <li key={titulo} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-500/15 text-brand-400">
                  <Icono className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="leading-relaxed">
                  <span className="block font-bold text-white">{titulo}</span>
                  <span className="text-carbon-200">{texto}</span>
                </p>
              </li>
            ))}
          </ul>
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
