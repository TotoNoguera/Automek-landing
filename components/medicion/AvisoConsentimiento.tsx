"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { ID_SECCION_PRIVACIDAD, NOMBRE_PREFERENCIAS, type Decision } from "@/lib/medicion";

type Props = {
  actual: Decision | null;
  revision: boolean;
  alElegir: (d: Decision) => void;
  /** La persona lo abrió desde «Cookies y publicidad»: el foco pasa al aviso */
  reabierto: boolean;
  /** Solo cuando ya había una elección y se reabrió */
  alCerrar?: () => void;
};

// Aceptar y rechazar tienen el mismo tamaño, color y peso: ninguna opción está favorecida
const boton =
  "min-h-11 flex-1 rounded-[10px] border border-carbon-100/50 px-4 text-[15px] font-semibold text-white transition-colors hover:bg-carbon-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 aria-pressed:border-brand-400 aria-pressed:bg-carbon-700 sm:flex-none sm:min-w-[130px]";

/**
 * No bloquea la página ni tiene opciones premarcadas. Cerrar o seguir navegando no cuenta como aceptar.
 * Reserva su propio alto al final de la página (variable --aviso-alto) para no tapar nada.
 */
export function AvisoConsentimiento({ actual, revision, alElegir, reabierto, alCerrar }: Props) {
  const aviso = useRef<HTMLElement>(null);

  useEffect(() => {
    const raiz = document.documentElement;
    raiz.setAttribute("data-consentimiento", "");
    const medir = () => raiz.style.setProperty("--aviso-alto", `${aviso.current?.offsetHeight ?? 0}px`);
    medir();
    const observador = new ResizeObserver(medir);
    if (aviso.current) observador.observe(aviso.current);
    return () => {
      observador.disconnect();
      raiz.removeAttribute("data-consentimiento");
      raiz.style.removeProperty("--aviso-alto");
    };
  }, []);

  // Si la persona lo pidió, el aviso recibe el foco. Al cargar la página por primera vez no se le quita el foco a nadie.
  useEffect(() => {
    if (reabierto) aviso.current?.focus({ preventScroll: true });
  }, [reabierto]);

  return (
    <section
      ref={aviso}
      tabIndex={-1}
      aria-label={NOMBRE_PREFERENCIAS}
      onKeyDown={(e) => e.key === "Escape" && alCerrar?.()}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-carbon-100/20 bg-carbon-850 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 shadow-[0_-20px_50px_-20px_rgb(0_0_0/0.9)] outline-none max-[359px]:px-3 max-[359px]:pb-2 max-[359px]:pt-2.5 sm:px-8 sm:pb-[calc(1rem+env(safe-area-inset-bottom))] sm:pt-4"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-2.5 max-[359px]:gap-2 lg:flex-row lg:items-center lg:gap-10">
        <div className="min-w-0 flex-1">
          {revision && <p className="mb-1 text-[13px] font-semibold text-amber-400">Modo revisión: no se envía nada a Meta.</p>}
          <p className="text-[13px] leading-[1.4] text-carbon-100 sm:text-sm sm:leading-relaxed">
            <strong className="font-semibold text-white">¿Aceptás las cookies de publicidad de Meta?</strong> AUTOMEK usa el
            Pixel de Meta, la empresa de Facebook e Instagram, para medir y mejorar sus campañas en esas redes. Si aceptás,
            Meta recibe qué página viste, qué botón tocaste, tu IP, datos de tu navegador y cookies. Si rechazás, el Pixel no
            se activa ni se envían datos mediante esa herramienta, y el sitio funciona igual. Podés cambiarlo en
            «{NOMBRE_PREFERENCIAS}», al pie.{" "}
            <a href={`/privacidad#${ID_SECCION_PRIVACIDAD}`} className="whitespace-nowrap text-brand-400 underline underline-offset-4">
              Más información
            </a>
          </p>
          {actual && (
            <p className="mt-1 text-[13px] text-carbon-300">
              Hoy elegiste: {actual === "aceptado" ? "aceptar" : "rechazar"}.
            </p>
          )}
        </div>
        <div className="flex items-center gap-3">
          <button type="button" className={boton} aria-pressed={actual === "rechazado"} onClick={() => alElegir("rechazado")}>
            {actual === "aceptado" ? "Retirar permiso" : "Rechazar"}
          </button>
          <button type="button" className={boton} aria-pressed={actual === "aceptado"} onClick={() => alElegir("aceptado")}>
            Aceptar
          </button>
          {alCerrar && (
            <button
              type="button"
              onClick={alCerrar}
              aria-label="Cerrar sin cambiar"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-carbon-100 hover:bg-carbon-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
