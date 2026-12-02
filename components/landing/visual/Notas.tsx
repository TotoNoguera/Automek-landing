import { cn } from "@/lib/utils";
import { Etiqueta, type Eje } from "../primitives";

/** Cada objeto es una situación de todos los días. Son ilustraciones: no hay nombres, patentes ni importes reales. */
function Marca({ eje, className }: { eje: Eje; className?: string }) {
  return (
    <span className={cn("absolute -top-3 right-2 z-10 rounded-full bg-white px-2.5 py-1 shadow-md", className)}>
      <Etiqueta eje={eje} tono="claro" className="text-[13px]" />
    </span>
  );
}

export function NotaWhatsApp({ className }: { className?: string }) {
  return (
    <div className={cn("relative rounded-2xl bg-[#0b141a] p-3 shadow-[0_26px_44px_-22px_rgb(8_9_11/0.7)]", className)}>
      <Marca eje="tiempo" />
      <p className="max-w-[86%] rounded-lg rounded-tl-none bg-[#202c33] px-3 py-2 text-[15px] leading-snug text-slate-100">
        Che, ¿mi auto ya está? <span className="ml-1 text-[13px] text-slate-400">10:42</span>
      </p>
      <p className="ml-auto mt-1.5 max-w-[86%] rounded-lg rounded-tr-none bg-[#005c4b] px-3 py-2 text-[15px] leading-snug text-slate-100">
        Dejame ver y te aviso <span className="ml-1 text-[13px] text-emerald-200/80">10:43 ✓✓</span>
      </p>
      <p className="mt-1.5 max-w-[86%] rounded-lg rounded-tl-none bg-[#202c33] px-3 py-2 text-[15px] leading-snug text-slate-100">
        Y cuánto te debo? <span className="ml-1 text-[13px] text-slate-400">10:44</span>
      </p>
    </div>
  );
}

export function NotaCuaderno({ className }: { className?: string }) {
  return (
    <div
      className={cn("relative rounded-sm bg-[#fbf8ef] py-3 pl-9 pr-3 text-[16px] italic leading-[28px] text-[#1e3a8a] shadow-[0_26px_44px_-22px_rgb(8_9_11/0.55)]", className)}
      style={{ backgroundImage: "repeating-linear-gradient(to bottom, transparent 0 27px, rgb(59 130 246 / 0.28) 27px 28px)" }}
    >
      <span aria-hidden="true" className="absolute inset-y-0 left-6 w-px bg-red-400/70" />
      <p>Gol blanco: falta filtro</p>
      <p>Seña $50.000 (¿entregó?)</p>
      <p className="line-through decoration-[#1e3a8a]/60">jueves 10:30</p>
    </div>
  );
}

export function NotaPostit({ className }: { className?: string }) {
  return (
    <div className={cn("relative bg-[#fde047] p-4 text-[17px] font-bold italic leading-snug text-amber-950 shadow-[0_22px_36px_-18px_rgb(8_9_11/0.6)]", className)}>
      <Marca eje="tranquilidad" />
      <span aria-hidden="true" className="absolute -top-2 left-1/2 h-4 w-14 -translate-x-1/2 rotate-2 bg-white/55" />
      Llamar por el presupuesto
    </div>
  );
}

export function NotaCalculadora({ className }: { className?: string }) {
  return (
    <div className={cn("relative rounded-2xl bg-slate-800 p-3 shadow-[0_26px_44px_-22px_rgb(8_9_11/0.7)]", className)}>
      <Marca eje="plata" />
      <p className="rounded-md bg-[#b9ca9c] px-3 py-2 text-right font-mono text-[28px] font-bold tracking-wider text-slate-900">$ ???</p>
      <div aria-hidden="true" className="mt-2 grid grid-cols-4 gap-1.5">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className="h-5 rounded bg-slate-600" />
        ))}
      </div>
      <p className="mt-2 text-center text-[14px] font-semibold text-slate-200">¿Cuánto quedó?</p>
    </div>
  );
}

export function NotaTicket({ className }: { className?: string }) {
  return (
    <div className={cn("relative bg-white px-4 py-3 font-mono text-[14px] leading-6 text-slate-800 shadow-[0_26px_44px_-22px_rgb(8_9_11/0.5)]", className)}>
      <p className="flex justify-between gap-2">
        <span>SEÑA</span>
        <span aria-hidden="true" className="flex-1 border-b border-dotted border-slate-400" />
        <span>$80.000</span>
      </p>
      <p className="mt-1 text-slate-600">¿de qué auto?</p>
      <span aria-hidden="true" className="absolute inset-x-0 -bottom-2 h-2 bg-[repeating-linear-gradient(135deg,#fff_0_6px,transparent_6px_12px)]" />
    </div>
  );
}

export function NotaCalendario({ className }: { className?: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-xl bg-white text-center shadow-[0_26px_44px_-22px_rgb(8_9_11/0.5)]", className)}>
      <p className="bg-red-600 py-1 text-[13px] font-bold uppercase tracking-[0.14em] text-white">Jueves</p>
      <p className="titular text-[3rem] leading-none text-carbon-950">24</p>
      <p className="px-3 pb-3 pt-1 text-[15px] font-semibold text-slate-700">¿3 turnos o 4?</p>
    </div>
  );
}
