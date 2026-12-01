"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import {
  CLAVE_CONSENTIMIENTO,
  EVENTO_PREFERENCIAS,
  MODO,
  PIXEL,
  URL_BIBLIOTECA,
  crearCola,
  crearMedidor,
  direccionLimpia,
  guardarDecision,
  leerDecision,
  puedeCargarBiblioteca,
  rutaMedible,
  type Decision,
  type Fbq,
  type Medidor,
} from "@/lib/medicion";
import { AvisoConsentimiento } from "./AvisoConsentimiento";

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

/** Una sola inicialización por carga de página, aunque React vuelva a montar el componente. */
let medidor: Medidor | null = null;

const leer = () => {
  try {
    return leerDecision(localStorage.getItem(CLAVE_CONSENTIMIENTO));
  } catch {
    return null;
  }
};

/** Retira el permiso: avisa a Meta, borra sus cookies de este dominio y recarga para quitar su código. */
function retirar() {
  window.fbq?.("consent", "revoke");
  for (const nombre of ["_fbp", "_fbc"]) {
    for (const dominio of ["", `; domain=${location.hostname}`, `; domain=.${location.hostname}`]) {
      document.cookie = `${nombre}=; Max-Age=0; path=/${dominio}`;
    }
  }
  location.reload();
}

/**
 * Montado una sola vez en app/layout.tsx. Sin consentimiento no crea window.fbq, no descarga nada,
 * no escucha clics y no guarda cookies. Con la medición apagada no hace absolutamente nada.
 */
export function Medicion() {
  const ruta = usePathname();
  // undefined: todavía no se leyó la elección guardada
  const [decision, setDecision] = useState<Decision | null | undefined>(undefined);
  const [reabierto, setReabierto] = useState(false);
  const [cargar, setCargar] = useState(false);
  const midiendo = useRef(false);

  const medir = MODO !== "apagado" && decision === "aceptado" && rutaMedible(ruta);

  useEffect(() => {
    if (MODO === "apagado") return;
    setDecision(leer());
    const abrir = () => setReabierto(true);
    // La elección hecha en otra pestaña vale también en esta
    const otraPestana = (e: StorageEvent) => {
      if (e.key !== CLAVE_CONSENTIMIENTO && e.key !== null) return;
      const nueva = leer();
      if (nueva !== "aceptado" && midiendo.current) retirar();
      else setDecision(nueva);
    };
    window.addEventListener(EVENTO_PREFERENCIAS, abrir);
    window.addEventListener("storage", otraPestana);
    return () => {
      window.removeEventListener(EVENTO_PREFERENCIAS, abrir);
      window.removeEventListener("storage", otraPestana);
    };
  }, []);

  // PageView: al aceptar y en cada cambio de página
  useEffect(() => {
    if (!medir || !PIXEL) return;
    const limpia = direccionLimpia(location.href);
    if (limpia !== location.href) history.replaceState(history.state, "", limpia);
    medidor ??= crearMedidor(crearCola(window), PIXEL.id);
    midiendo.current = true;
    medidor.pagina(ruta);
    if (puedeCargarBiblioteca(MODO, location.hostname)) setCargar(true);
  }, [medir, ruta]);

  // Clics en los botones de WhatsApp: un solo escucha para toda la página
  useEffect(() => {
    if (!medir) return;
    const alTocar = (e: MouseEvent) => {
      // auxclick: abrir con la rueda del mouse; el botón derecho no abre el enlace
      if (e.type === "auxclick" && e.button !== 1) return;
      const boton = (e.target as Element | null)?.closest?.("a[data-whatsapp]")?.getAttribute("data-whatsapp");
      if (boton) medidor?.contacto(boton, Date.now());
    };
    document.addEventListener("click", alTocar, true);
    document.addEventListener("auxclick", alTocar, true);
    return () => {
      document.removeEventListener("click", alTocar, true);
      document.removeEventListener("auxclick", alTocar, true);
    };
  }, [medir]);

  const elegir = useCallback((nueva: Decision) => {
    try {
      localStorage.setItem(CLAVE_CONSENTIMIENTO, guardarDecision(nueva));
    } catch {
      // Sin almacenamiento disponible, la elección vale mientras la página siga abierta
    }
    setReabierto(false);
    if (nueva === "rechazado" && midiendo.current) retirar();
    else setDecision(nueva);
  }, []);

  if (MODO === "apagado" || decision === undefined) return null;

  return (
    <>
      {(decision === null || reabierto) && (
        <AvisoConsentimiento
          actual={decision}
          revision={MODO === "revision"}
          alElegir={elegir}
          alCerrar={reabierto && decision !== null ? () => setReabierto(false) : undefined}
        />
      )}
      {cargar && <Script id="meta-pixel" src={URL_BIBLIOTECA} strategy="afterInteractive" />}
    </>
  );
}
