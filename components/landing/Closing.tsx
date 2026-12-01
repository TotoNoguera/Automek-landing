import { LOGIN_URL, NAV_LINKS, whatsAppHref } from "@/lib/landing";
import { MODO } from "@/lib/medicion";
import { BotonPreferencias } from "@/components/medicion/BotonPreferencias";
import { Brand, Section, WhatsAppCta, WhatsAppPending } from "./primitives";

export function FinalCta() {
  return (
    <Section id="contacto" className="border-t border-brand-500/40 bg-[linear-gradient(180deg,#0b1a26_0%,#08090b_100%)]">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
        <h2 className="titular text-[2.1rem] font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-[3.4rem]">
          Traé a la demo ese caso que hoy te complica
        </h2>
        <div>
          <p className="text-pretty text-lg leading-relaxed text-carbon-100">
            Un saldo que no cierra, un auto que vuelve o los presupuestos sin ordenar. Contá cómo lo manejás hoy y miralo en
            AUTOMEK.
          </p>
          <WhatsAppCta context="final" className="mt-6 w-full sm:w-auto sm:px-9" />
          <WhatsAppPending className="mt-3" />
          <p className="mt-3 text-sm text-carbon-300">Se abre WhatsApp. El mensaje no se envía hasta que vos lo mandes.</p>
        </div>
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
            {MODO !== "apagado" && (
              <li><BotonPreferencias className={link} /></li>
            )}
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-6xl border-t border-carbon-700 pt-5 text-[13px] text-carbon-300">
        © {new Date().getFullYear()} AUTOMEK
      </p>
    </footer>
  );
}
