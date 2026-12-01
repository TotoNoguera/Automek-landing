import { CAMPANIA, LOGIN_URL, NAV_LINKS, OFFER, formatPrecio, whatsAppHref } from "@/lib/landing";
import { CampaignBadge } from "./Campaign";
import { Brand, Section, WhatsAppCta, WhatsAppPending } from "./primitives";

const PASOS = [
  { titulo: "Escribís por WhatsApp", texto: "Con un toque se abre el chat con el mensaje ya armado." },
  { titulo: "Ves AUTOMEK funcionando", texto: "Contás cómo trabaja tu taller y resolvés tus dudas." },
  { titulo: "Decidís", texto: "Si te sirve, se coordina la implementación." },
];

export function FinalCta() {
  return (
    <Section id="contacto" className="relative overflow-hidden border-t border-carbon-700/70">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-full bg-[radial-gradient(60%_70%_at_50%_100%,rgb(14_165_233/0.16),transparent)]"
      />
      <div className="relative mx-auto max-w-4xl text-center">
        <CampaignBadge className="mb-4" />
        {CAMPANIA.activa && <p className="mb-3 text-lg font-semibold text-amber-400">{CAMPANIA.lema}</p>}
        <h2 className="text-balance text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
          Que el taller no dependa de <span className="text-brand-400">tu memoria</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-pretty text-lg text-carbon-300">
          Pedí una demostración y mirá cómo quedarían tus turnos, trabajos y caja en un mismo lugar.
        </p>

        <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-carbon-700 bg-carbon-700 text-left sm:grid-cols-3">
          {PASOS.map((p, i) => (
            <li key={p.titulo} className="flex gap-4 bg-carbon-900 p-5 sm:block sm:p-6">
              <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-sm font-bold text-brand-400">
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold text-white sm:mt-4">{p.titulo}</h3>
                <p className="mt-1 text-sm leading-relaxed text-carbon-300">{p.texto}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-9 flex justify-center">
          <WhatsAppCta context="final" label="Coordinar mi demostración" className="w-full sm:w-auto sm:px-10" />
        </div>
        <WhatsAppPending className="mt-3" />
        <p className="mt-5 text-sm text-carbon-400">
          Implementación + primer mes {formatPrecio(OFFER.precioInicial)} · Desde el segundo mes {formatPrecio(OFFER.abonoMensual)} por mes
        </p>
      </div>
    </Section>
  );
}

export function LandingFooter() {
  const contacto = whatsAppHref("footer");
  const link = "inline-block py-2 text-sm text-carbon-300 transition-colors hover:text-white sm:py-0.5";
  return (
    <footer id="pie" className="border-t border-carbon-700 bg-carbon-900 px-5 py-12 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Brand />
          <p className="mt-3 max-w-xs text-sm text-carbon-400">Sistema de gestión para talleres mecánicos.</p>
        </div>
        <nav aria-label="Pie de página" className="max-sm:hidden">
          <p className="text-sm font-semibold text-white">Navegación</p>
          <ul className="mt-3 space-y-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={link}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-sm font-semibold text-white">Cuenta y contacto</p>
          <ul className="mt-3 space-y-2">
            {contacto && (
              <li>
                <a href={contacto} target="_blank" rel="noopener noreferrer" data-whatsapp="footer" className={link}>WhatsApp</a>
              </li>
            )}
            <li><a href={LOGIN_URL} className={link}>Ingresar al sistema</a></li>
            <li><a href="/privacidad" className={link}>Privacidad</a></li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl border-t border-carbon-700 pt-6 text-xs text-carbon-400">
        © {new Date().getFullYear()} AUTOMEK
      </p>
    </footer>
  );
}
