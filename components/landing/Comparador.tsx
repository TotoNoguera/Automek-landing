"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import telInicio from "@/public/landing/tel-inicio.webp";
import { cn } from "@/lib/utils";
import { MarcoTelefono } from "./visual/Telefono";
import { NotaCalculadora, NotaCuaderno, NotaPostit, NotaWhatsApp } from "./visual/Notas";

/**
 * Antes y después en una sola imagen: a la izquierda, el escritorio; a la derecha, el tablero de AUTOMEK.
 * Se arrastra con el dedo o el mouse, y también con las flechas del teclado.
 */
export function Comparador() {
  const [p, setP] = useState(50);
  const caja = useRef<HTMLDivElement>(null);
  const tocado = useRef(false);

  const poner = (clientX: number) => {
    const r = caja.current?.getBoundingClientRect();
    if (!r) return;
    tocado.current = true;
    setP(Math.min(96, Math.max(4, ((clientX - r.left) / r.width) * 100)));
  };

  // Una pista de movimiento, una sola vez, cuando entra en pantalla (solo si la persona no pidió menos movimiento)
  useEffect(() => {
    const el = caja.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const observador = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        observador.disconnect();
        const t0 = performance.now();
        const paso = (t: number) => {
          const k = (t - t0) / 2200;
          if (tocado.current) return;
          if (k >= 1) return setP(50);
          setP(50 + 24 * Math.sin(k * Math.PI * 2));
          id = requestAnimationFrame(paso);
        };
        id = requestAnimationFrame(paso);
      },
      { threshold: 0.7 }
    );
    observador.observe(el);
    return () => {
      observador.disconnect();
      cancelAnimationFrame(id);
    };
  }, []);

  return (
    <div
      ref={caja}
      role="group"
      aria-label="Comparación entre el taller de hoy y el taller con AUTOMEK. Arrastrá para ver los dos lados."
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        poner(e.clientX);
      }}
      onPointerMove={(e) => e.buttons === 1 && poner(e.clientX)}
      className="relative isolate h-[470px] touch-pan-y select-none overflow-hidden rounded-[2rem] border border-white/15 bg-carbon-950 shadow-[0_24px_50px_-30px_rgb(14_165_233/0.5)] sm:h-[520px] lg:h-[560px]"
    >
      {/* Con AUTOMEK (de fondo) */}
      <div className="absolute inset-0 bg-[radial-gradient(90%_60%_at_50%_28%,rgb(14_165_233/0.4),transparent),linear-gradient(#0b1220,#08090b)]">
        <div className="absolute left-1/2 top-14 w-[190px] -translate-x-1/2 sm:top-16 sm:w-[205px] lg:w-[225px]">
          <MarcoTelefono
            img={telInicio}
            alt="El inicio de AUTOMEK con los avisos del día: turno sin confirmar, orden demorada, deudas, stock bajo y vehículo listo"
          />
        </div>
      </div>

      {/* Hoy (arriba, recortado) */}
      <div className="absolute inset-0 bg-paper" style={{ clipPath: "inset(0 " + (100 - p) + "% 0 0)" }}>
        <div aria-hidden="true">
          <NotaWhatsApp className="absolute left-[4%] top-[14%] w-[80%] -rotate-3 sm:w-[60%]" />
          <NotaPostit className="absolute right-[5%] top-[46%] w-[42%] rotate-6 sm:w-[30%]" />
          <NotaCuaderno className="absolute bottom-[13%] left-[5%] w-[62%] -rotate-2 sm:w-[48%]" />
          <NotaCalculadora className="absolute bottom-[8%] right-[6%] hidden w-[30%] rotate-3 sm:block" />
        </div>
      </div>

      {/* Etiquetas */}
      <span className="absolute left-3 top-3 z-20 rounded-full bg-carbon-950 px-3.5 py-1.5 text-[13px] font-bold uppercase tracking-[0.1em] text-white shadow-lg">Hoy</span>
      <span className="absolute right-3 top-3 z-20 rounded-full bg-brand-700 px-3.5 py-1.5 text-[13px] font-bold uppercase tracking-[0.1em] text-white shadow-lg">Con AUTOMEK</span>

      {/* Control para el teclado y los lectores de pantalla */}
      <input
        type="range"
        min={4}
        max={96}
        step={2}
        value={Math.round(p)}
        onChange={(e) => {
          tocado.current = true;
          setP(Number(e.target.value));
        }}
        aria-label="Cuánto se ve de cada lado"
        className="peer pointer-events-none absolute left-1/2 top-1/2 h-px w-px opacity-0"
      />

      {/* Separador */}
      <div style={{ left: p + "%" }} className="pointer-events-none absolute inset-y-0 z-10 w-[3px] -translate-x-1/2 bg-white shadow-[0_0_24px_rgb(255_255_255/0.6)]">
        <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-carbon-950 shadow-xl peer-focus-visible:ring-4 peer-focus-visible:ring-brand-400">
          <ChevronsLeftRight className="h-6 w-6" aria-hidden="true" />
        </span>
      </div>
      <span className={cn("pointer-events-none absolute bottom-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-carbon-950/90 px-3 py-1.5 text-[13px] font-semibold text-white shadow-lg transition-opacity duration-500", tocado.current && "opacity-0")}>
        Arrastrá para ver el cambio
      </span>
    </div>
  );
}
