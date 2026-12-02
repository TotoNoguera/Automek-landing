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

/** Luces compactas en celular (se apoyan en el borde del teléfono, no sobre los avisos) y de tamaño normal en escritorio */
const LUZ = "max-w-[112px] max-[359px]:max-w-[96px] px-2.5 py-1.5 lg:max-w-[215px] lg:px-3 lg:py-2";

/**
 * Entrada de la landing: el producto es el protagonista. El celular con la pantalla real queda dentro del arco de
 * instrumentos y las alertas del propio sistema flotan alrededor. En celular el orden es marca y título, tablero, mensaje y botón,
 * todo en el primer pantallazo. En escritorio el mensaje va a un lado y el tablero ocupa el espacio principal.
 */
export function Hero() {
  return (
    <div id="inicio" className={cn("relative -mt-16 scroll-mt-16 overflow-hidden pt-16", styles.portada)}>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-x-4">
        {/* Marca y frase corta */}
        <div className={cn("relative z-10 pt-5 sm:pt-9 lg:col-start-1 lg:row-start-1 lg:self-end lg:pb-5 lg:pt-16", styles.enter)}>
          <p className="flex items-center gap-2.5 text-[13px] font-semibold text-brand-400 sm:text-sm">
            <span aria-hidden="true" className="h-px w-6 bg-brand-400 sm:w-7" />
            Sistema de gestión para talleres mecánicos
          </p>
          <h1 className="titular mt-3 text-[2.3rem] font-extrabold leading-[1.04] text-white max-sm:min-h-[2.08em] min-[430px]:text-[2.6rem] sm:mt-4 sm:text-[3.6rem] lg:text-[3.1rem] xl:text-[3.7rem]">
            Todo tu taller.
            <br />
            <span className="bg-gradient-to-r from-sky-300 via-brand-400 to-brand-500 bg-clip-text text-transparent">Bajo control.</span>
          </h1>
        </div>

        {/* El tablero: arco de instrumentos, celular real y alertas del sistema */}
        <div className="relative h-[clamp(310px,calc(100svh_-_350px),520px)] sm:h-[560px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-[720px] xl:h-[740px]">
          <Medidor className="pointer-events-none absolute left-1/2 top-[-6px] w-[470px] max-w-none -translate-x-1/2 sm:top-[-4px] sm:w-[540px] lg:left-[62%] lg:top-[-14px] lg:w-[780px]" />

          {/* En escritorio, la pantalla completa detrás del celular */}
          <div className={cn("absolute left-0 top-[128px] hidden w-[68%] lg:block", styles.float)}>
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-carbon-950 shadow-[0_26px_50px_-26px_rgb(14_165_233/0.5)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={inicio.src} width={inicio.width} height={inicio.height} alt="Pantalla de inicio de AUTOMEK en una computadora, con los avisos del día" loading="lazy" decoding="async" className="block h-auto w-full" />
            </div>
          </div>

          {/* El celular: en pantalla chica se recorta abajo con un degradé para dejar lugar al botón */}
          <div className="absolute inset-x-0 top-0 bottom-0 mx-auto w-[252px] overflow-hidden [mask-image:linear-gradient(to_bottom,#000_calc(100%_-_84px),transparent)] sm:w-[290px] lg:inset-x-auto lg:bottom-auto lg:right-[3%] lg:top-[64px] lg:mx-0 lg:w-[300px] lg:overflow-visible lg:[mask-image:none]">
            <div className={cn("mx-auto mt-3 w-[226px] max-[359px]:w-[196px] sm:w-[250px] lg:mt-0 lg:w-[290px]", styles.float)}>
              <div className={cn("-rotate-[3deg]", styles.flotar)}>
                <Telefono
                  img={telInicio}
                  titulo="Inicio del sistema"
                  alt="Pantalla de inicio de AUTOMEK en un celular: avisos de turno sin confirmar, orden demorada, deudas, stock bajo y vehículo listo, y el resumen del día"
                  prioridad
                />
              </div>
            </div>
          </div>

          <Chip tono="rojo" icono="desde-lg" className={cn("absolute left-[-20px] top-[16px] sm:left-[4%] lg:left-[1%] lg:top-[46px]", LUZ, styles.aparece)} style={{ animationDelay: "0.9s" }}>
            1 orden demorada
          </Chip>
          <Chip tono="ambar" icono="desde-lg" className={cn("absolute right-[-20px] top-[176px] sm:right-[4%] lg:right-auto lg:left-[3%] lg:top-[500px]", LUZ, styles.aparece)} style={{ animationDelay: "1.3s" }}>
            $ 215.000 por cobrar
          </Chip>
          <Chip tono="azul" icono="desde-lg" className={cn("absolute left-[-20px] top-[min(268px,calc(100%_-_88px))] sm:left-[4%] lg:left-[27%] lg:top-[600px]", LUZ, "max-w-[126px]", styles.aparece)} style={{ animationDelay: "1.7s" }}>
            1 vehículo listo para entregar
          </Chip>
          <Chip tono="ambar" className={cn("absolute right-[6%] top-[4px] hidden lg:inline-flex", LUZ, "lg:max-w-[270px]", styles.aparece)} style={{ animationDelay: "2.1s" }}>
            2 productos con stock bajo
          </Chip>
        </div>

        {/* Mensaje secundario y botón */}
        <div className={cn("relative z-10 -mt-3 pb-9 sm:-mt-6 sm:pb-12 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:self-start lg:pb-16 lg:pt-1", styles.enter)}>
          <p className="titular text-balance text-[1.3rem] font-bold leading-snug text-white sm:text-2xl lg:text-[1.7rem]">Dejá de tener todo el taller en la cabeza.</p>
          <p className="mt-3 max-w-xl text-pretty text-[17px] leading-relaxed text-carbon-200 max-sm:hidden sm:text-lg">
            AUTOMEK junta turnos, presupuestos, órdenes, cobros, caja y stock en un solo lugar. Abrís el inicio y sabés qué autos están listos, quién te debe y cuánto entró.
          </p>

          <div id="portada-acciones" className="mt-4 flex flex-col gap-0.5 sm:mt-6 sm:flex-row sm:items-center sm:gap-6">
            <WhatsAppCta context="hero" className="whitespace-nowrap max-[359px]:gap-1.5 max-[359px]:px-2 max-[359px]:text-[15px]" />
            <a
              href="#solucion"
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md px-2 text-[15px] font-semibold text-brand-400 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 sm:whitespace-nowrap"
            >
              Ver cómo funciona
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <WhatsAppPending className="mt-2" />
          <p className="mt-1 text-[13px] leading-snug text-carbon-300 sm:mt-3 sm:text-sm">
            Se abre WhatsApp con el mensaje escrito. No se envía hasta que vos lo mandes.
            {PENDIENTES.demo && <> {PENDIENTES.demo}</>}
          </p>
        </div>
      </div>
    </div>
  );
}
