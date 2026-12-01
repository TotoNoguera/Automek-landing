"use client";

import { useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { Maximize2, X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Recorte de una pantalla real. Se muestra a un tamaño cercano al original para que se lea sin ampliar;
 * al tocarlo se abre en un <dialog> nativo (Esc y foco incluidos).
 */
export function Shot({ img, alt, titulo, className }: { img: StaticImageData; alt: string; titulo: string; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  // La imagen ampliada se monta recién al abrir
  const [open, setOpen] = useState(false);

  return (
    <figure className={cn("mx-auto w-full max-w-[420px]", className)}>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          ref.current?.showModal();
        }}
        aria-label={`Ampliar captura: ${titulo}`}
        className="group/shot block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-carbon-600 bg-carbon-950 shadow-[0_24px_60px_-30px_rgb(0_0_0/0.95)] transition-colors hover:border-brand-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
      >
        <Image src={img} alt={alt} sizes="(max-width: 480px) 92vw, 420px" className="h-auto w-full" />
      </button>
      <figcaption className="mt-2 flex items-center justify-between gap-3 px-1 text-[13px] text-carbon-300">
        <span className="font-medium">{titulo}</span>
        <Maximize2 className="h-3.5 w-3.5 shrink-0 text-carbon-400" aria-hidden="true" />
      </figcaption>

      <dialog
        ref={ref}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
        aria-label={titulo}
        className="max-h-[92vh] w-[min(96vw,780px)] max-w-none rounded-2xl border border-carbon-600 bg-carbon-900 p-0 text-carbon-100 shadow-elevated backdrop:bg-black/85"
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
        {open && <Image src={img} alt={alt} sizes="780px" className="h-auto w-full" />}
      </dialog>
    </figure>
  );
}
