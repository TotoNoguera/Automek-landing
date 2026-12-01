import { LOGIN_URL, NAV_LINKS, whatsAppHref } from "@/lib/landing";
import { Brand, Section, WhatsAppCta, WhatsAppPending } from "./primitives";

export function FinalCta() {
  return (
    <Section id="contacto" className="relative overflow-hidden border-t border-carbon-700/70 bg-carbon-900">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-full bg-[radial-gradient(60%_70%_at_50%_100%,rgb(14_165_233/0.18),transparent)]"
      />
      <div className="relative mx-auto max-w-3xl text-center">
        <h2 className="text-balance text-[2.1rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl">
          Traé a la demo ese caso que hoy te complica
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-carbon-200">
          Un saldo, un auto que vuelve o un presupuesto que querés ordenar. Contá cómo lo manejás y miralo en AUTOMEK.
        </p>
        <div className="mt-8 flex justify-center">
          <WhatsAppCta context="final" className="w-full sm:w-auto sm:px-10" />
        </div>
        <WhatsAppPending className="mt-3" />
        <p className="mt-4 text-sm text-carbon-300">Se abre WhatsApp. El mensaje no se envía hasta que vos lo mandes.</p>
      </div>
    </Section>
  );
}

export function LandingFooter() {
  const contacto = whatsAppHref("footer");
  const link = "inline-flex min-h-11 items-center text-[15px] text-carbon-200 transition-colors hover:text-white sm:min-h-8";
  return (
    <footer id="pie" className="border-t border-carbon-700 bg-carbon-950 px-5 py-10 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Brand />
          <p className="mt-3 max-w-xs text-sm text-carbon-300">Sistema de gestión para talleres mecánicos. La Plata, Buenos Aires.</p>
        </div>
        <nav aria-label="Pie de página" className="max-sm:hidden">
          <p className="text-sm font-semibold text-white">Navegación</p>
          <ul className="mt-3">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={link}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-sm font-semibold text-white">Cuenta y contacto</p>
          <ul className="mt-2">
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
      <p className="mx-auto mt-8 max-w-6xl border-t border-carbon-700 pt-5 text-[13px] text-carbon-300">
        © {new Date().getFullYear()} AUTOMEK
      </p>
    </footer>
  );
}
