"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Zonas donde la barra sobra: el comienzo (ya tiene su botón), el precio, el cierre y el pie. */
const OCULTAR_EN = ["inicio", "precio", "contacto", "pie"];

/**
 * Barra de contacto al alcance del pulgar, solo en celular. El botón llega como `children`
 * para reutilizar el mismo WhatsAppCta que el resto de la página.
 */
export function StickyCta({ price, children }: { price: React.ReactNode; children: React.ReactNode }) {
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
      { rootMargin: "-64px 0px -20% 0px" }
    );
    for (const id of OCULTAR_EN) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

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
        <div className="min-w-0 shrink-0 leading-tight">{price}</div>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
