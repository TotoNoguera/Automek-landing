"use client";

import { useRef, useState } from "react";
import type { StaticImageData } from "next/image";
import { Maximize2, X } from "lucide-react";
import { cn } from "@/lib/utils";
import styles from "../landing.module.css";

export type Punto = { n: number; x: number; y: number };

type Props = {
  img: StaticImageData;
  alt: string;
  titulo: string;
  className?: string;
  prioridad?: boolean;
  /** Puntos numerados sobre la pantalla (en % del ancho y del alto). Se explican en la leyenda de quien lo usa */
  puntos?: Punto[];
};

/** El marco con la pantalla real adentro. Sin interacción: sirve también dentro de otras composiciones. */
export function MarcoTelefono({ img, alt, prioridad, puntos, className }: Pick<Props, "img" | "alt" | "prioridad" | "puntos" | "className">) {
  return (
    <div className={cn("relative", className)}>
      <span aria-hidden="true" className="absolute -left-[2px] top-[17%] h-9 w-[3px] rounded-l bg-carbon-500" />
      <span aria-hidden="true" className="absolute -right-[2px] top-[25%] h-14 w-[3px] rounded-r bg-carbon-500" />
      <div className="rounded-[2.4rem] bg-gradient-to-b from-carbon-500 via-carbon-700 to-carbon-800 p-[6px] shadow-[0_26px_40px_-22px_rgb(0_0_0/0.85),inset_0_0_0_1px_rgb(255_255_255/0.16)]">
        <div className="relative overflow-hidden rounded-[2rem] bg-black">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={img.src}
            width={img.width}
            height={img.height}
            alt={alt}
            loading={prioridad ? "eager" : "lazy"}
            fetchPriority={prioridad ? "high" : undefined}
            decoding="async"
            className="block h-auto w-full"
          />
          <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[7px] h-[17px] w-[62px] -translate-x-1/2 rounded-full bg-black" />
          {puntos?.map((p) => (
            <span
              key={p.n}
              aria-hidden="true"
              style={{ left: p.x + "%", top: p.y + "%" }}
              className={cn(
                "absolute z-10 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[13px] font-extrabold text-carbon-950",
                styles.punto
              )}
            >
              {p.n}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Teléfono con la captura real. Al tocarlo se abre ampliado en un <dialog> nativo (Esc y foco incluidos). */
export function Telefono({ img, alt, titulo, className, prioridad, puntos }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [abierta, setAbierta] = useState(false);

  return (
    <figure className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => {
          setAbierta(true);
          ref.current?.showModal();
        }}
        aria-label={"Ampliar captura: " + titulo}
        className="group/tel block w-full cursor-zoom-in rounded-[2.4rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-carbon-950"
      >
        <MarcoTelefono img={img} alt={alt} prioridad={prioridad} puntos={puntos} />
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-carbon-950/85 text-carbon-100 transition-opacity md:opacity-0 md:group-hover/tel:opacity-100 md:group-focus-visible/tel:opacity-100"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </span>
      </button>

      <dialog
        ref={ref}
        onClose={() => setAbierta(false)}
        onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
        aria-label={titulo}
        className="max-h-[94vh] w-[min(94vw,440px)] max-w-none overflow-auto rounded-xl border border-carbon-600 bg-carbon-900 p-0 text-carbon-100 shadow-elevated backdrop:bg-black/85"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-carbon-700 bg-carbon-900 py-1.5 pl-4 pr-2">
          <p className="text-sm font-semibold">
            {titulo} <span className="font-normal text-carbon-300">· datos de ejemplo</span>
          </p>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-carbon-100 hover:bg-carbon-800"
            aria-label="Cerrar"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {abierta && <img src={img.src} width={img.width} height={img.height} alt={alt} className="block h-auto w-full" />}
      </dialog>
    </figure>
  );
}
