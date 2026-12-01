import { ArrowDown } from "lucide-react";
import inicio from "@/public/landing/esc-inicio.webp";
import avisos from "@/public/landing/v3-inicio-avisos-movil.webp";
import pagos from "@/public/landing/v3-orden-pagos.webp";
import { PENDIENTES } from "@/lib/contenido";
import { cn } from "@/lib/utils";
import { Pantalla } from "./Pantalla";
import { WhatsAppCta, WhatsAppPending } from "./primitives";
import styles from "./landing.module.css";

/**
 * Primer pantallazo, pensado desde el celular: mensaje, botón y producto en ese orden.
 * En celular el producto acompaña debajo; en escritorio se ve la pantalla completa con un detalle superpuesto.
 */
export function Hero() {
  return (
    <div id="inicio" className={cn("relative -mt-16 scroll-mt-16 overflow-hidden pt-16", styles.portada)}>
      <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-7 sm:px-8 sm:pb-20 sm:pt-14 lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.25fr)] lg:items-center lg:gap-12 lg:py-20">
        <div className={styles.enter}>
          <p className="flex items-center gap-2.5 text-[13px] font-semibold text-brand-400 sm:text-sm">
            <span aria-hidden="true" className="h-px w-6 bg-brand-400 sm:w-7" />
            Sistema de gestión para talleres mecánicos
          </p>
          <h1 className="titular mt-4 text-[1.9rem] font-extrabold leading-[1.06] max-sm:min-h-[3.18em] text-white min-[360px]:text-[2.15rem] min-[390px]:text-[2.35rem] min-[430px]:text-[2.6rem] sm:mt-5 sm:text-[3.4rem] lg:text-[3.1rem] xl:text-[3.7rem]">
            Dejá de tener todo el taller en la cabeza.
          </h1>
          <p className="mt-4 max-w-xl text-pretty text-[17px] leading-relaxed text-carbon-200 sm:mt-6 sm:text-xl sm:leading-relaxed">
            AUTOMEK junta turnos, presupuestos, órdenes, cobros, caja y stock en un solo lugar. Abrís el inicio y sabés qué
            autos están listos, quién te debe y cuánto entró.
          </p>

          <div id="portada-acciones" className="mt-6 flex flex-col gap-1 sm:mt-8 sm:flex-row sm:items-center sm:gap-6">
            <WhatsAppCta context="hero" className="whitespace-nowrap max-[359px]:gap-1.5 max-[359px]:px-2 max-[359px]:text-[15px]" />
            <a
              href="#solucion"
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md px-2 text-[15px] font-semibold text-brand-400 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 sm:whitespace-nowrap"
            >
              Ver cómo funciona
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <WhatsAppPending className="mt-3" />
          <p className="mt-2 text-sm leading-relaxed text-carbon-300 sm:mt-3">
            Se abre WhatsApp con el mensaje escrito. No se envía hasta que vos lo mandes.
            {PENDIENTES.demo && <> {PENDIENTES.demo}</>}
          </p>
        </div>

        <div className={cn("relative mt-9 sm:mt-12 lg:-mr-10 lg:mt-0 xl:-mr-24", styles.float)}>
          <Pantalla
            movil={avisos}
            escritorio={inicio}
            titulo="Inicio del sistema"
            alt="Pantalla de inicio de AUTOMEK con los avisos del día: turno sin confirmar, orden demorada, deudas pendientes de cobro, stock bajo y vehículo listo para entregar"
            className="mx-auto max-w-[400px] md:max-w-none"
            marco="md:rounded-2xl"
            prioridad
          />
          {/* Detalle superpuesto en escritorio: el saldo de una orden */}
          <div aria-hidden="true" className="absolute -bottom-9 right-6 hidden w-[210px] overflow-hidden rounded-xl border border-white/15 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.95)] xl:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={pagos.src} width={pagos.width} height={pagos.height} alt="" loading="lazy" className="h-auto w-full" />
          </div>
          <p className="mt-3 text-center text-[13px] text-carbon-300 lg:text-left">Pantalla real de AUTOMEK, con datos de ejemplo.</p>
        </div>
      </div>
    </div>
  );
}
