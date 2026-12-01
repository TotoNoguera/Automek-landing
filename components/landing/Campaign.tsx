import { CalendarDays } from "lucide-react";
import { CAMPANIA } from "@/lib/landing";
import { cn } from "@/lib/utils";

/** Franja superior de temporada. Lleva a ver el sistema (no al precio). No es fija, para no restar espacio al navegar. */
export function CampaignBar() {
  if (!CAMPANIA.activa) return null;
  return (
    <a
      href="#demo"
      className="block bg-amber-400 px-4 py-2.5 text-center text-[13px] font-semibold leading-snug text-carbon-950 sm:text-sm"
    >
      <span className="font-extrabold max-sm:hidden">{CAMPANIA.etiqueta} · </span>
      {CAMPANIA.lema}
      <span className="ml-2 whitespace-nowrap underline underline-offset-2">Ver cómo</span>
    </a>
  );
}

export function CampaignBadge({ className }: { className?: string }) {
  if (!CAMPANIA.activa) return null;
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-carbon-950", className)}>
      <CalendarDays className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {CAMPANIA.nombre}
    </span>
  );
}
