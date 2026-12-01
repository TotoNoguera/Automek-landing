import { Plus } from "lucide-react";
import { PENDIENTES, preguntasConRespuesta } from "@/lib/contenido";
import { OFFER, formatPrecio } from "@/lib/landing";
import { Section, SectionHeading, WhatsAppCta, WhatsAppPending } from "./primitives";

// Solo respuestas verificadas contra el sistema o confirmadas. Las que dependen de datos pendientes se agregan
// en lib/contenido.ts. Acá van las limitaciones, con claridad y sin protagonismo.
const PREGUNTAS = [
  {
    q: "¿Qué incluye AUTOMEK?",
    a: "Clientes y vehículos con su historial, presupuestos, órdenes de trabajo, agenda de turnos, caja con ingresos y egresos, cobros y saldos pendientes, productos con stock mínimo y reportes de gestión.",
  },
  {
    q: "¿Puedo ver una demostración?",
    a: "Sí. La pedís por WhatsApp, contás cómo trabaja tu taller y lo ves en el sistema. Es el primer paso, antes de decidir.",
  },
  {
    q: "¿Cuánto cuesta?",
    a: `${formatPrecio(OFFER.precioInicial)} por la implementación y el primer mes, y ${formatPrecio(OFFER.abonoMensual)} por mes desde el segundo. La capacitación y el soporte están incluidos, y los precios son finales, con impuestos incluidos.`,
  },
  {
    q: "¿Tengo que instalar algo o saber de computación?",
    a: "No hay que instalar nada: AUTOMEK se usa desde el navegador, en la computadora o en el celular, con usuario, contraseña e internet. Lo ves funcionando en la demostración y la capacitación está incluida.",
  },
  {
    q: "¿Se puede usar desde el celular?",
    a: "Sí, desde el navegador. En pantallas chicas, algunas tablas se deslizan hacia los costados o muestran menos columnas que en la computadora.",
  },
  {
    q: "¿AUTOMEK les manda mensajes a mis clientes?",
    a: "No los envía solo. Deja redactados la confirmación de turno, el aviso de auto listo y el recordatorio de pago. Vos los revisás y los enviás.",
  },
  {
    q: "¿Mi cliente puede consultar cómo va su auto?",
    a: "No tiene un acceso propio. Vos consultás el estado y le respondés.",
  },
  {
    q: "¿Me avisa si un presupuesto quedó sin respuesta?",
    a: "No hace seguimiento automático ni te avisa. Podés filtrar la lista de presupuestos y ver los que siguen pendientes.",
  },
  {
    q: "¿Qué pasa si cargo mal un movimiento en la Caja?",
    a: "Un administrador lo puede anular indicando el motivo. No se borra: la anulación queda registrada.",
  },
  {
    q: "¿Sirve para facturar ante ARCA?",
    a: "No. AUTOMEK es un sistema de gestión del taller y no emite comprobantes fiscales.",
  },
  {
    q: "¿La capacitación y el soporte se pagan aparte?",
    a: "No. Los dos están incluidos.",
  },
  {
    q: "¿Cómo se contrata?",
    a: "Primero ves AUTOMEK en una demostración y planteás tus dudas. Si te sirve, se coordina la implementación.",
  },
];

export function Faq() {
  const preguntas = [...preguntasConRespuesta(PENDIENTES.preguntas), ...PREGUNTAS];
  return (
    <Section id="preguntas" tono="oscuro">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <SectionHeading title="Lo que conviene saber antes de pedir la demo" />
        <div>
          <div className="divide-y divide-carbon-700 border-y border-carbon-700">
            {preguntas.map((p) => (
              <details key={p.q} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 [&::-webkit-details-marker]:hidden">
                  {p.q}
                  <Plus className="h-5 w-5 shrink-0 text-brand-400 transition-transform group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="pb-5 pr-9 leading-relaxed text-carbon-200">{p.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-8">
            <p className="mb-3 text-carbon-200">¿Te quedó otra duda?</p>
            <WhatsAppCta context="preguntas" label="Hacer una consulta" fallback={null} className="w-full sm:w-auto" />
            <WhatsAppPending />
          </div>
        </div>
      </div>
    </Section>
  );
}
