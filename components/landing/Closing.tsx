import { LOGIN_URL, NAV_LINKS, whatsAppHref } from "@/lib/landing";
import { MODO } from "@/lib/medicion";
import { BotonPreferencias } from "@/components/medicion/BotonPreferencias";
import { CircleCheck } from "lucide-react";
import { Brand, Section, WhatsAppCta, WhatsAppPending } from "./primitives";
import { Medidor } from "./visual/Medidor";

export function FinalCta() {
  return (
    <Section id="contacto" tono="marca" className="relative overflow-hidden border-t border-white/10">
      <Medidor monocromo className="pointer-events-none absolute -right-28 -top-16 w-[430px] max-w-none opacity-[0.22] sm:-right-16 lg:-right-10 lg:-top-24 lg:w-[700px]" />
      <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-bold uppercase tracking-[0.1em] text-emerald-800 shadow-lg">
            <CircleCheck className="h-4 w-4" aria-hidden="true" />
            Todo en orden
          </p>
          <h2 className="titular mt-5 text-[2.3rem] font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-[3.8rem]">Traé a la demo el caso que hoy te complica.</h2>
        </div>
        <div>
          <p className="text-pretty text-lg leading-relaxed text-sky-50">
            Un saldo que no cierra, un auto que vuelve o presupuestos sin ordenar. Contá cómo lo manejás hoy y miralo en AUTOMEK.
          </p>
          <WhatsAppCta context="final" label="Coordinar mi demo" variante="blanco" className="mt-6 w-full sm:w-auto sm:px-9" />
          <WhatsAppPending className="mt-3 text-sky-100" />
          <p className="mt-3 text-sm text-sky-100">Se abre WhatsApp. El mensaje no se envía hasta que vos lo mandes.</p>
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
