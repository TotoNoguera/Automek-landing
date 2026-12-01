"use client";

import { useRef, useState } from "react";
import type { StaticImageData } from "next/image";
import { Maximize2, X } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  /** Recorte legible en celular. Si no hay versión de escritorio, se usa en todos los anchos */
  movil: StaticImageData;
  /** Pantalla para tablet y escritorio */
  escritorio?: StaticImageData;
  alt: string;
  titulo: string;
  className?: string;
  marco?: string;
  /** Imagen visible al abrir la página: se carga con prioridad */
  prioridad?: boolean;
};

/** El navegador descarga solo la versión que corresponde al ancho. */
function Imagen({ movil, escritorio, alt, prioridad }: Pick<Props, "movil" | "escritorio" | "alt" | "prioridad">) {
  return (
    <picture>
      {escritorio && <source media="(min-width: 768px)" srcSet={escritorio.src} width={escritorio.width} height={escritorio.height} />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={movil.src}
        width={movil.width}
        height={movil.height}
        alt={alt}
        loading={prioridad ? "eager" : "lazy"}
        fetchPriority={prioridad ? "high" : undefined}
        decoding="async"
        className="h-auto w-full"
      />
    </picture>
  );
}

/** Captura real del sistema. Al tocarla se abre en un <dialog> nativo (Esc y foco incluidos). */
export function Pantalla({ movil, escritorio, alt, titulo, className, marco, prioridad }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  // La imagen ampliada se monta recién al abrir
  const [abierta, setAbierta] = useState(false);

  return (
    <figure className={cn("min-w-0", className)}>
      <button
        type="button"
        onClick={() => {
          setAbierta(true);
          ref.current?.showModal();
        }}
        aria-label={`Ampliar captura: ${titulo}`}
        className={cn(
          "group/pantalla relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-white/10 bg-carbon-950 shadow-[0_40px_80px_-48px_rgb(0_0_0/1)] transition-colors hover:border-brand-400/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400",
          marco
        )}
      >
        <Imagen movil={movil} escritorio={escritorio} alt={alt} prioridad={prioridad} />
        <span
          aria-hidden="true"
          className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-carbon-950/85 text-carbon-100 transition-opacity md:opacity-0 md:group-hover/pantalla:opacity-100 md:group-focus-visible/pantalla:opacity-100"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </span>
      </button>

      <dialog
        ref={ref}
        onClose={() => setAbierta(false)}
        onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
        aria-label={titulo}
        className={cn(
          "max-h-[94vh] w-[min(96vw,780px)] max-w-none rounded-xl border border-carbon-600 bg-carbon-900 p-0 text-carbon-100 shadow-elevated backdrop:bg-black/85",
          escritorio && "md:w-[min(96vw,1440px)]"
        )}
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
        {abierta && <Imagen movil={movil} escritorio={escritorio} alt={alt} />}
      </dialog>
    </figure>
  );
}
