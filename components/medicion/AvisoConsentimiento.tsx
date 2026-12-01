"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import type { Decision } from "@/lib/medicion";

type Props = {
  actual: Decision | null;
  revision: boolean;
  alElegir: (d: Decision) => void;
  /** Solo cuando ya había una elección y se reabrió desde "Preferencias de seguimiento" */
  alCerrar?: () => void;
};

// Aceptar y rechazar tienen el mismo tamaño, color y peso: ninguna opción está favorecida
const boton =
  "min-h-11 flex-1 rounded-[10px] border border-carbon-100/50 px-4 text-[15px] font-semibold text-white transition-colors hover:bg-carbon-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 aria-pressed:border-brand-400 aria-pressed:bg-carbon-700 sm:flex-none sm:min-w-[130px]";

/** No bloquea la página ni tiene opciones premarcadas. Cerrar o seguir navegando no cuenta como aceptar. */
export function AvisoConsentimiento({ actual, revision, alElegir, alCerrar }: Props) {
  // Mientras el aviso está abierto, la barra de contacto del celular le deja el lugar
  useEffect(() => {
    document.documentElement.setAttribute("data-consentimiento", "");
    return () => document.documentElement.removeAttribute("data-consentimiento");
  }, []);

  return (
    <section
      aria-label="Preferencias de seguimiento"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-carbon-100/20 bg-carbon-850 px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4 max-[359px]:px-3 max-[359px]:pb-2 max-[359px]:pt-2.5 shadow-[0_-20px_50px_-20px_rgb(0_0_0/0.9)] sm:px-8"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 max-[359px]:gap-2 lg:flex-row lg:items-center lg:gap-10">
        <div className="min-w-0 flex-1">
          {revision && (
            <p className="mb-1 text-[13px] font-semibold text-amber-400">Modo revisión: no se envía nada a Meta.</p>
          )}
          <p className="text-sm leading-relaxed text-carbon-100 max-[359px]:text-[13px] max-[359px]:leading-[1.35]">
            <strong className="font-semibold text-white">¿Permitís medir tu visita para publicidad?</strong> Si aceptás, el
            Pixel de Meta puede usar cookies y enviar a Meta datos de tu visita. Si rechazás, el sitio funciona igual.{" "}
            <a href="/privacidad" className="whitespace-nowrap text-brand-400 underline underline-offset-4">
              Más información
            </a>
          </p>
          {actual && (
            <p className="mt-1 text-[13px] text-carbon-300">Tu elección actual: {actual === "aceptado" ? "aceptado" : "rechazado"}.</p>
          )}
        </div>
        <div className="flex items-center gap-3">
          <button type="button" className={boton} aria-pressed={actual === "rechazado"} onClick={() => alElegir("rechazado")}>
            Rechazar
          </button>
          <button type="button" className={boton} aria-pressed={actual === "aceptado"} onClick={() => alElegir("aceptado")}>
            Aceptar
          </button>
          {alCerrar && (
            <button
              type="button"
              onClick={alCerrar}
              aria-label="Cerrar sin cambiar"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-carbon-100 hover:bg-carbon-700"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
