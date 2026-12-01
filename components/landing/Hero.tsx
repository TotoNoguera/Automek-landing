import inicio from "@/public/landing/esc-inicio.webp";
import avisos from "@/public/landing/v3-inicio-avisos-movil.webp";
import pagos from "@/public/landing/v3-orden-pagos.webp";
import { PENDIENTES } from "@/lib/contenido";
import { cn } from "@/lib/utils";
import { Pantalla } from "./Pantalla";
import { WhatsAppCta, WhatsAppPending, secondaryLink } from "./primitives";
import styles from "./landing.module.css";

export function Hero() {
  return (
    <div id="inicio" className={cn("relative -mt-16 scroll-mt-16 overflow-hidden border-b border-carbon-700/70 pt-16", styles.portada)}>
      <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-7 sm:px-8 sm:pb-16 sm:pt-14">
        {/* Titular a la izquierda y explicación con los botones a la derecha, alineados por abajo */}
        <div className={cn("grid gap-y-5 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)] lg:items-end lg:gap-x-12", styles.enter)}>
          <div>
            <p className="flex items-center gap-2.5 text-sm font-semibold text-brand-400">
              <span aria-hidden="true" className="h-px w-7 bg-brand-400" />
              Sistema de gestión para talleres mecánicos
            </p>
            <h1 className="titular mt-4 text-[1.95rem] font-extrabold leading-[1.07] text-white min-[390px]:text-[2.15rem] sm:text-5xl lg:text-[3.15rem] xl:text-[3.4rem]">
              Sabé qué auto está listo, quién te debe y <span className="whitespace-nowrap">cuánto entró</span>
            </h1>
          </div>

          <div className="lg:pb-1.5">
            <p className="max-w-xl text-pretty text-base leading-relaxed text-carbon-200 sm:text-lg">
              AUTOMEK junta turnos, presupuestos, órdenes, cobros, caja y stock de tu taller. Abrís el inicio y ves qué
              necesita tu atención hoy.
            </p>
            <div id="portada-acciones" className="mt-5 flex flex-col gap-1.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-3">
              <WhatsAppCta context="hero" className="whitespace-nowrap max-[359px]:gap-1.5 max-[359px]:px-2 max-[359px]:text-[15px]" />
              <a href="#funcionalidades" className={cn(secondaryLink, "sm:whitespace-nowrap max-sm:min-h-11 max-sm:border-0 max-sm:py-0 max-sm:text-[15px] max-sm:text-brand-400")}>
                Ver el sistema
              </a>
            </div>
            <WhatsAppPending className="mt-3" />
            <p className="mt-2 text-sm leading-relaxed text-carbon-300 sm:mt-3">
              Se abre WhatsApp con el mensaje escrito. No se envía hasta que vos lo mandes.
              {PENDIENTES.demo && <> {PENDIENTES.demo}</>}
            </p>
          </div>
        </div>

        {/* El producto: pantalla completa en escritorio; en celular, los avisos a tamaño legible */}
        <div className={cn("relative mt-8 sm:mt-12", styles.float)}>
          <Pantalla
            movil={avisos}
            escritorio={inicio}
            titulo="Inicio del sistema"
            alt="Pantalla de inicio de AUTOMEK con los avisos del día: turno sin confirmar, orden demorada, deudas pendientes de cobro, stock bajo y vehículo listo para entregar"
            className="mx-auto max-w-[460px] md:max-w-none"
            marco="md:rounded-2xl"
            prioridad
          />
          {/* Detalle superpuesto: el saldo de una orden */}
          <div aria-hidden="true" className="absolute -bottom-8 -right-6 hidden w-[232px] overflow-hidden rounded-xl border border-white/15 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.95)] xl:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={pagos.src} width={pagos.width} height={pagos.height} alt="" loading="lazy" className="h-auto w-full" />
          </div>
        </div>
        <p className="mt-3 text-center text-[13px] text-carbon-300 lg:text-left">Pantalla real de AUTOMEK, con datos de ejemplo.</p>
      </div>
    </div>
  );
}
