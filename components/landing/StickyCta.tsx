"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Zonas donde la barra sobra: ya hay un botón de contacto a la vista. */
const OCULTAR_EN = ["portada-acciones", "sistema-cta", "precio", "contacto", "pie"];

/**
 * Barra de contacto al alcance del pulgar, solo en celular. El botón llega como `children`
 * para reutilizar el mismo WhatsAppCta que el resto de la página. Mientras está visible,
 * el botón de la barra superior se oculta para no mostrar dos iguales.
 */
export function StickyCta({ children }: { children: React.ReactNode }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const enPantalla = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) enPantalla.add(e.target);
          else enPantalla.delete(e.target);
        }
        setVisible(enPantalla.size === 0);
      },
      // 66 y no 64: al saltar a una sección, la anterior termina justo en 64 px y ese roce no debe contar
      { rootMargin: "-66px 0px -12% 0px" }
    );
    for (const id of OCULTAR_EN) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-barra", visible);
    return () => document.documentElement.removeAttribute("data-barra");
  }, [visible]);

  return (
    <div
      data-sticky-cta
      inert={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-carbon-600 bg-carbon-950/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-300 motion-reduce:transition-none sm:hidden",
        visible ? "translate-y-0" : "translate-y-full"
      )}
    >
      <div className="flex items-center gap-3">
        <p className="shrink-0 text-[13px] font-medium leading-tight text-carbon-200 max-[359px]:hidden">
          Conocé AUTOMEK
          <br />
          en una demo
        </p>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
