import { Plus } from "lucide-react";
import { CAMPANIA, OFFER, formatPrecio } from "@/lib/landing";
import { Section, SectionHeading, WhatsAppCta, WhatsAppPending } from "./primitives";

// Solo condiciones confirmadas. No agregar plazos, permanencia, medios de pago ni pruebas gratis sin definirlos antes.
const PREGUNTAS = [
  {
    q: "¿Cuánto pago al empezar y cuánto después?",
    a: `Al empezar pagás ${formatPrecio(OFFER.precioInicial)}, que cubre la implementación y el primer mes. Desde el segundo mes el abono es de ${formatPrecio(OFFER.abonoMensual)} por mes.`,
  },
  {
    q: "¿Los precios tienen impuestos?",
    a: "Sí. Son precios finales en pesos, con impuestos incluidos.",
  },
  ...(CAMPANIA.activa
    ? [
        {
          q: "¿Qué es la campaña de cierre de año?",
          a: "Es una invitación de temporada a preparar tu taller para 2027. No es un descuento ni una promoción con vencimiento, y no suma condiciones ni beneficios especiales.",
        },
      ]
    : []),
  {
    q: "¿Qué incluye la implementación?",
    a: "La puesta en marcha de AUTOMEK para tu taller. También están incluidos la capacitación y el soporte.",
  },
  {
    q: "¿La capacitación y el soporte se cobran aparte?",
    a: "No. Los dos están incluidos.",
  },
  {
    q: "¿Cómo se usa? ¿Tengo que instalar un programa?",
    a: "AUTOMEK funciona en el navegador, en la computadora o en el celular. Se ingresa con usuario y contraseña, y necesitás conexión a internet.",
  },
  {
    q: "¿Sirve para facturar ante ARCA?",
    a: "No. AUTOMEK es un sistema de gestión del taller y no emite comprobantes fiscales.",
  },
  {
    q: "¿Cómo es la contratación?",
    a: "El primer paso es pedir una demostración. Ahí ves el sistema, planteás tus dudas sobre cómo trabaja tu taller y, si querés avanzar, se coordina la implementación.",
  },
];

export function Faq() {
  return (
    <Section id="preguntas" className="border-t border-carbon-700/70">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow="Preguntas frecuentes" title="Antes de pedir la demo" />
          <div className="mt-8">
            <p className="mb-3 text-carbon-300">¿Te quedó otra duda?</p>
            <WhatsAppCta context="preguntas" label="Hacer una consulta" fallback={null} />
            <WhatsAppPending />
          </div>
        </div>
        <div className="divide-y divide-carbon-700 border-y border-carbon-700">
          {PREGUNTAS.map((p) => (
            <details key={p.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 [&::-webkit-details-marker]:hidden">
                {p.q}
                <Plus className="h-5 w-5 shrink-0 text-brand-400 transition-transform group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="pb-6 pr-9 leading-relaxed text-carbon-300">{p.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
