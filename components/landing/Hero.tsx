import Image from "next/image";
import { ArrowDown } from "lucide-react";
import avisos from "@/public/landing/v2-inicio-avisos-movil.webp";
import { PENDIENTES } from "@/lib/contenido";
import { cn } from "@/lib/utils";
import { WhatsAppCta, WhatsAppPending, secondaryLink } from "./primitives";
import styles from "./landing.module.css";

const ALT = "Avisos del inicio de AUTOMEK: turno sin confirmar, orden demorada, deudas pendientes de cobro, stock bajo y vehículo listo para entregar";

export function Hero() {
  return (
    <div id="inicio" className="relative scroll-mt-16 overflow-hidden border-b border-carbon-700/70">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-12%] top-[4%] h-[640px] w-[860px] max-w-[130%] bg-[radial-gradient(closest-side,rgb(14_165_233/0.15),transparent)]"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-5 pb-12 pt-5 sm:px-8 sm:pb-16 sm:pt-14 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-2 lg:gap-14 lg:py-16">
        <div className={styles.enter}>
          <p className="text-[13px] font-semibold uppercase tracking-[0.04em] text-brand-400 sm:tracking-[0.14em]">Sistema de gestión para talleres mecánicos</p>
          <h1 className="mt-3 sm:mt-4 text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-white min-[390px]:text-[2.2rem] sm:text-5xl xl:text-[3.5rem]">
            Sabé qué auto está listo, quién te debe y cuánto entró
          </h1>
          <p className="mt-3 max-w-xl text-pretty text-base leading-relaxed text-carbon-200 sm:mt-5 sm:text-lg">
            En el inicio ves los autos para entregar, las órdenes demoradas, la plata pendiente de cobro y el stock bajo. En Caja,
            lo que entró y salió.
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row">
            <WhatsAppCta context="hero" />
            <a href="#demo" className={cn(secondaryLink, "max-sm:hidden")}>
              Ver cómo funciona
            </a>
          </div>
          <WhatsAppPending className="mt-3" />
          <p className="mt-3 text-sm leading-relaxed text-carbon-300">
            Se abre WhatsApp con un mensaje listo. Podés cambiarlo antes de enviarlo.
            {PENDIENTES.demo && <> {PENDIENTES.demo}</>}
          </p>
          <a href="#precio" className="mt-1 hidden min-h-11 items-center gap-1.5 text-sm lg:flex lg:w-fit font-semibold text-brand-400 underline-offset-4 hover:underline">
            Precio publicado. Ver qué incluye
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Una sola idea: lo que AUTOMEK pone a la vista al abrirlo */}
        <figure className={cn("mx-auto w-full min-w-0 max-w-[420px] lg:max-w-[500px]", styles.float)}>
          <div className="rounded-3xl border border-carbon-600 bg-carbon-900/90 p-2 shadow-[0_40px_90px_-40px_rgb(14_165_233/0.55)] sm:p-3">
            <p aria-hidden="true" className="px-2 pb-1.5 pt-1 text-sm font-semibold text-white sm:pb-2">
              Los avisos del inicio
            </p>
            <Image src={avisos} alt={ALT} priority sizes="(min-width: 1024px) 480px, 92vw" className="h-auto w-full rounded-xl" />
          </div>
          <figcaption className="mt-3 text-center text-[13px] text-carbon-300">Pantalla real del sistema con datos de ejemplo.</figcaption>
          <p className="mt-1 text-center lg:hidden">
            <a href="#precio" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand-400 underline-offset-4 hover:underline">
              Precio publicado. Ver qué incluye
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </p>
        </figure>
      </div>
    </div>
  );
}
