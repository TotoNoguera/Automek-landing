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
  "group/cta inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition duration-200 motion-safe:active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-carbon-950";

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
  className,
}: {
  context: WhatsAppContext;
  label?: string;
  size?: keyof typeof ctaSizes;
  /** Sin íconos en pantallas angostas */
  compacto?: boolean;
  fallback?: { href: string; label: string } | null;
  className?: string;
}) {
  const href = whatsAppHref(context);
  const classes = cn(
    ctaBase,
    ctaSizes[size],
    "bg-brand-700 text-white shadow-[0_10px_30px_-12px_rgb(14_165_233/0.8)] hover:bg-brand-800 motion-safe:hover:-translate-y-0.5",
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

export function Section({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={cn("scroll-mt-16 px-5 py-14 sm:px-8 sm:py-20 lg:py-24", className)}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  className,
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow && <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.16em] text-brand-400">{eyebrow}</p>}
      <h2 className="text-balance text-[1.85rem] font-bold leading-[1.15] tracking-tight text-white sm:text-4xl">{title}</h2>
      {children && <p className="mt-4 text-pretty text-base leading-relaxed text-carbon-200 sm:text-lg">{children}</p>}
    </div>
  );
}
