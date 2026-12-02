import { ArrowRight, MessageCircle, Wrench } from "lucide-react";
import { whatsAppHref, type WhatsAppContext } from "@/lib/landing";
import { cn } from "@/lib/utils";

export function Brand({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/15 text-brand-400 ring-1 ring-inset ring-brand-500/30">
        <Wrench className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="text-[17px] font-extrabold tracking-tight text-white">AUTOMEK</span>
    </span>
  );
}

const ctaBase =
  "group/cta inline-flex items-center justify-center gap-2 rounded-[10px] font-semibold transition duration-200 motion-safe:active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-carbon-950";

const ctaSizes = {
  sm: "min-h-11 whitespace-nowrap px-3.5 text-sm sm:min-h-10",
  lg: "min-h-[52px] px-6 py-3 text-base",
};

export const secondaryLink = cn(ctaBase, ctaSizes.lg, "border border-carbon-600 text-carbon-100 hover:bg-carbon-800");

/**
 * Botón principal de conversión. Con número configurado abre WhatsApp con el mensaje del contexto.
 * Sin número NO simula un botón de WhatsApp: ofrece un enlace interno que sí funciona (`fallback`).
 */
export function WhatsAppCta({
  context,
  label = "Pedir una demostración",
  size = "lg",
  compacto = false,
  fallback = { href: "#precio", label: "Ver el precio" },
  variante = "marca",
  className,
}: {
  context: WhatsAppContext;
  label?: string;
  size?: keyof typeof ctaSizes;
  /** Sin íconos en pantallas angostas */
  compacto?: boolean;
  fallback?: { href: string; label: string } | null;
  /** "blanco" para fondos de marca, donde el botón azul no se ve */
  variante?: "marca" | "blanco";
  className?: string;
}) {
  const href = whatsAppHref(context);
  const classes = cn(
    ctaBase,
    ctaSizes[size],
    variante === "blanco"
      ? "bg-white text-brand-800 shadow-[0_10px_30px_-14px_rgb(0_0_0/0.6)] hover:bg-slate-100"
      : "bg-brand-700 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.16),0_8px_24px_-14px_rgb(14_165_233/0.9)] hover:bg-brand-800",
    className
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" data-whatsapp={context} className={classes}>
        <MessageCircle className={cn("h-[18px] w-[18px] shrink-0", compacto && "max-sm:hidden")} aria-hidden="true" />
        {label}
        <ArrowRight
          className={cn("h-4 w-4 shrink-0 transition-transform motion-safe:group-hover/cta:translate-x-1", compacto && "max-sm:hidden")}
          aria-hidden="true"
        />
        <span className="sr-only"> por WhatsApp (se abre en una pestaña nueva)</span>
      </a>
    );
  }
  if (!fallback) return null;
  return (
    <a href={fallback.href} className={classes}>
      {fallback.label}
      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
    </a>
  );
}

/** Aviso (no es un botón) mientras falta el número. Desaparece solo al configurarlo. */
export function WhatsAppPending({ className }: { className?: string }) {
  if (whatsAppHref("hero")) return null;
  return (
    <p className={cn("text-sm text-carbon-400", className)}>
      El contacto por WhatsApp para pedir la demostración todavía no está habilitado.
    </p>
  );
}

export type Tono = "oscuro" | "claro" | "marca";

const FONDOS: Record<Tono, string> = {
  oscuro: "bg-carbon-950 text-carbon-100",
  claro: "bg-paper text-slate-700",
  marca: "bg-brand-700 text-white",
};

/** Sección con aire propio: más compacta en celular, más amplia en escritorio. Alterna fondos oscuros, de papel y de marca. */
export function Section({ id, tono, className, children, diferido = true }: { id?: string; tono?: Tono; className?: string; children: React.ReactNode; diferido?: boolean }) {
  return (
    <section id={id} className={cn("scroll-mt-16 px-5 py-14 sm:px-8 sm:py-20 lg:py-28", diferido && "[content-visibility:auto] [contain-intrinsic-size:auto_900px]", tono && FONDOS[tono], className)}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

export const titulo2 = "titular text-[1.95rem] leading-[1.1] sm:text-[2.5rem] lg:text-[2.9rem]";

export function SectionHeading({
  title,
  children,
  tono = "oscuro",
  className,
}: {
  title: string;
  children?: React.ReactNode;
  tono?: Tono;
  className?: string;
}) {
  const claro = tono === "claro";
  return (
    <div className={cn("max-w-2xl", className)}>
      <h2 className={cn(titulo2, claro ? "text-carbon-950" : "text-white")}>{title}</h2>
      {children && (
        <p className={cn("mt-4 text-pretty text-[17px] leading-relaxed sm:text-lg", claro ? "text-slate-600" : tono === "marca" ? "text-sky-50" : "text-carbon-200")}>
          {children}
        </p>
      )}
    </div>
  );
}

/** Los tres ejes de la narrativa: cada uno tiene su color, primero como el problema y después como lo resuelto. */
export type Eje = "plata" | "tiempo" | "tranquilidad";
const EJES: Record<Eje, { texto: string; oscuro: string; claro: string; punto: string }> = {
  plata: { texto: "Plata", oscuro: "text-brand-400", claro: "text-brand-700", punto: "bg-brand-500" },
  tiempo: { texto: "Tiempo", oscuro: "text-amber-400", claro: "text-amber-800", punto: "bg-amber-500" },
  tranquilidad: { texto: "Tranquilidad", oscuro: "text-emerald-400", claro: "text-emerald-700", punto: "bg-emerald-500" },
};

export function Etiqueta({ eje, tono = "oscuro", className }: { eje: Eje; tono?: "oscuro" | "claro"; className?: string }) {
  const e = EJES[eje];
  return (
    <span className={cn("inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em]", tono === "claro" ? e.claro : e.oscuro, className)}>
      <span aria-hidden="true" className={cn("h-2 w-2 rounded-full", e.punto)} />
      {e.texto}
    </span>
  );
}
