"use client";

import { useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { Maximize2, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { WindowFrame } from "./WindowFrame";

/** Captura con recorte propio para celular y vista ampliada en un <dialog> nativo (Esc y foco incluidos). */
export function ZoomShot({
  title,
  alt,
  img,
  movil,
  className,
}: {
  title: string;
  alt: string;
  img: StaticImageData;
  movil: StaticImageData;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  // La imagen ampliada se monta recién al abrir: no se descarga de más
  const [open, setOpen] = useState(false);

  return (
    <>
      <WindowFrame title={title} className={className}>
        <button
          type="button"
          onClick={() => {
            setOpen(true);
            ref.current?.showModal();
          }}
          aria-label={`Ampliar captura: ${title}`}
          className="group/shot relative block w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-400"
        >
          <Image src={img} alt={alt} sizes="(min-width: 1280px) 700px, (min-width: 1024px) 56vw, (min-width: 640px) 90vw, 1px" className="hidden h-auto w-full sm:block" />
          <Image src={movil} alt={alt} sizes="(max-width: 639px) 92vw, 1px" className="h-auto w-full sm:hidden" />
          <span className="flex items-center justify-center gap-1.5 border-t border-carbon-700 bg-carbon-850 py-2.5 text-xs font-medium text-carbon-200 transition-colors group-hover/shot:text-white">
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            Ampliar captura
          </span>
        </button>
      </WindowFrame>

      <dialog
        ref={ref}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
        aria-label={title}
        className={cn(
          "w-[min(96vw,1200px)] max-w-none rounded-2xl border border-carbon-600 bg-carbon-900 p-0 text-carbon-100 shadow-elevated backdrop:bg-black/85",
          "max-h-[90vh]"
        )}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-carbon-700 bg-carbon-900 px-4 py-3">
          <p className="truncate text-sm font-semibold">
            {title} <span className="font-normal text-carbon-400">· datos de ejemplo</span>
          </p>
          <button type="button" onClick={() => ref.current?.close()} className="rounded-md p-2 text-carbon-200 hover:bg-carbon-800 hover:text-white" aria-label="Cerrar">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        {open && (
          // En celular la captura queda a un tamaño legible y se recorre deslizando
          <div className="overflow-auto">
            <Image src={img} alt={alt} sizes="1200px" className="h-auto w-[860px] max-w-none sm:w-full" />
          </div>
        )}
      </dialog>
    </>
  );
}
