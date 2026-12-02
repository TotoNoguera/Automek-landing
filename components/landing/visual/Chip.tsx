import { CircleCheck, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

export type TonoChip = "rojo" | "ambar" | "azul" | "verde";

const TONOS: Record<TonoChip, string> = {
  rojo: "border-red-400/45 bg-red-950/90 text-red-100",
  ambar: "border-amber-400/45 bg-amber-950/90 text-amber-100",
  azul: "border-sky-400/45 bg-sky-950/90 text-sky-100",
  verde: "border-emerald-400/45 bg-emerald-950/90 text-emerald-100",
};

/**
 * Luz de tablero: una alerta o un estado como los que muestra el sistema. El texto es el del propio sistema
 * (las capturas lo muestran), nunca un dato inventado.
 */
export function Chip({ tono, children, className, style, icono = "auto" }: { tono: TonoChip; children: React.ReactNode; className?: string; style?: React.CSSProperties; icono?: "auto" | "ninguno" | "desde-lg" }) {
  const Icono = tono === "verde" ? CircleCheck : TriangleAlert;
  return (
    <span
      style={style}
      className={cn(
        "inline-flex max-w-[215px] items-center gap-2 rounded-xl border px-3 py-2 text-[13px] font-semibold leading-tight shadow-[0_14px_28px_-14px_rgb(0_0_0/0.9)]",
        TONOS[tono],
        className
      )}
    >
      {icono !== "ninguno" && <Icono className={cn("h-4 w-4 shrink-0", icono === "desde-lg" && "hidden lg:block")} aria-hidden="true" />}
      <span>{children}</span>
    </span>
  );
}
