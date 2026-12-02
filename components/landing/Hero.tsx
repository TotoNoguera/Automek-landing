import { ArrowDown } from "lucide-react";
import inicio from "@/public/landing/esc-inicio.webp";
import telInicio from "@/public/landing/tel-inicio-hero.webp";
import { PENDIENTES } from "@/lib/contenido";
import { cn } from "@/lib/utils";
import { Chip } from "./visual/Chip";
import { Medidor } from "./visual/Medidor";
import { Telefono } from "./visual/Telefono";
import { WhatsAppCta, WhatsAppPending } from "./primitives";
import styles from "./landing.module.css";

/**
 * Primer pantallazo, pensado desde el celular: mensaje y botón arriba, y el producto como protagonista.
 * El celular con la pantalla real queda dentro de un arco de instrumentos; las tres alertas flotando son las del propio sistema.
 */
export function Hero() {
  return (
    <div id="inicio" className={cn("relative -mt-16 scroll-mt-16 overflow-hidden pt-16", styles.portada)}>
      <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-7 sm:px-8 sm:pt-14 lg:grid lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:items-center lg:gap-4 lg:pb-24 lg:pt-14">
        <div className={cn("relative z-10", styles.enter)}>
          <p className="flex items-center gap-2.5 text-[13px] font-semibold text-brand-400 sm:text-sm">
            <span aria-hidden="true" className="h-px w-6 bg-brand-400 sm:w-7" />
            Sistema de gestión para talleres mecánicos
          </p>
          <h1 className="titular mt-4 text-[1.9rem] font-extrabold leading-[1.06] text-white max-sm:min-h-[3.18em] min-[360px]:text-[2.15rem] min-[390px]:text-[2.35rem] min-[430px]:text-[2.6rem] sm:mt-5 sm:text-[3.4rem] lg:text-[3.1rem] xl:text-[3.7rem]">
            Dejá de tener todo el taller en la cabeza.
          </h1>
          <p className="mt-4 max-w-xl text-pretty text-[17px] leading-relaxed text-carbon-200 sm:mt-6 sm:text-xl">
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
          <p className="mt-2 text-[13px] leading-snug text-carbon-300 sm:mt-3 sm:text-sm">
            Se abre WhatsApp con el mensaje escrito. No se envía hasta que vos lo mandes.
            {PENDIENTES.demo && <> {PENDIENTES.demo}</>}
          </p>
        </div>

        {/* Escenario: arco de instrumentos, celular real y alertas del sistema flotando */}
        <div className="relative mt-5 h-[640px] sm:mt-4 sm:h-[660px] lg:mt-0 lg:h-[690px]">
          <Medidor className="pointer-events-none absolute left-1/2 top-[-6px] w-[500px] max-w-none -translate-x-1/2 sm:top-[-12px] sm:w-[580px] lg:left-[55%] lg:top-[-30px] lg:w-[640px]" />

          {/* Lo que hoy se piensa de memoria */}
          <p aria-hidden="true" className="titular pointer-events-none absolute left-0 top-2 -rotate-6 text-[1.7rem] text-white/[0.12] sm:text-3xl lg:hidden">
            ¿Quién me debe?
          </p>
          <p aria-hidden="true" className="titular pointer-events-none absolute right-0 top-10 rotate-6 text-[1.7rem] text-white/[0.12] max-sm:hidden sm:text-3xl lg:hidden">
            ¿Cuánto quedó?
          </p>
          <p aria-hidden="true" className="titular pointer-events-none absolute bottom-[26px] right-1 -rotate-3 text-[1.5rem] text-white/[0.1] max-sm:hidden sm:text-3xl lg:bottom-[110px] lg:left-[2%] lg:right-auto">
            ¿Ya le avisé?
          </p>

          {/* En escritorio, la pantalla completa detrás del celular */}
          <div className={cn("absolute left-[2%] top-[70px] hidden w-[86%] lg:block", styles.float)}>
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-carbon-950 shadow-[0_26px_50px_-26px_rgb(14_165_233/0.5)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={inicio.src} width={inicio.width} height={inicio.height} alt="Pantalla de inicio de AUTOMEK en una computadora, con los avisos del día" loading="lazy" decoding="async" className="block h-auto w-full" />
            </div>
          </div>

          <div className={cn("absolute left-1/2 top-[92px] w-[236px] -translate-x-1/2 sm:w-[250px] lg:left-auto lg:right-[1%] lg:top-[150px] lg:w-[238px] lg:translate-x-0", styles.flotar)}>
            <div className="-rotate-[3deg]">
              <Telefono
                img={telInicio}
                titulo="Inicio del sistema"
                alt="Pantalla de inicio de AUTOMEK en un celular: avisos de turno sin confirmar, orden demorada, deudas, stock bajo y vehículo listo, y el resumen del día"
                prioridad
              />
            </div>
          </div>

          <Chip tono="rojo" className={cn("absolute bottom-[170px] left-0 sm:left-[6%] lg:bottom-auto lg:left-[3%] lg:top-[22px]", styles.aparece)} style={{ animationDelay: "0.9s" }}>
            1 orden demorada
          </Chip>
          <Chip tono="ambar" className={cn("absolute bottom-[104px] right-0 sm:right-[6%] lg:bottom-auto lg:right-auto lg:left-[6%] lg:top-[440px]", styles.aparece)} style={{ animationDelay: "1.3s" }}>
            $ 215.000 en deudas pendientes
          </Chip>
          <Chip tono="azul" className={cn("absolute bottom-[40px] left-0 sm:left-[6%] lg:bottom-[40px] lg:left-[30%]", styles.aparece)} style={{ animationDelay: "1.7s" }}>
            1 vehículo listo para entregar
          </Chip>
          <p className="absolute bottom-0 left-0 right-0 text-center text-[13px] text-carbon-300 lg:text-left">Pantalla real de AUTOMEK, con datos de ejemplo.</p>
        </div>
      </div>
    </div>
  );
}
