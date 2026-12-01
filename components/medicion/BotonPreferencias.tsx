"use client";

import { EVENTO_PREFERENCIAS, MODO } from "@/lib/medicion";

/** Permite cambiar o retirar la elección. No aparece mientras la medición está apagada. */
export function BotonPreferencias({ className }: { className?: string }) {
  if (MODO === "apagado") return null;
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(EVENTO_PREFERENCIAS))}>
      Preferencias de seguimiento
    </button>
  );
}
