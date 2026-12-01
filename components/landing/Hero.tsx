import Image from "next/image";
import { Check } from "lucide-react";
import { OFFER, formatPrecio } from "@/lib/landing";
import panel from "@/public/landing/panel.webp";
import panelCelular from "@/public/landing/panel-celular.webp";
import cajaCelular from "@/public/landing/caja-celular.webp";
import { cn } from "@/lib/utils";
import { WhatsAppCta, WhatsAppPending, secondaryLink } from "./primitives";
import { WindowFrame } from "./WindowFrame";
import styles from "./landing.module.css";

export function Hero() {
  return (
    <div id="inicio" className="relative overflow-hidden border-b border-carbon-700/70">
      {/* Trama técnica muy tenue y una única luz detrás del producto */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgb(56_189_248/0.09)_1px,transparent_1px),linear-gradient(90deg,rgb(56_189_248/0.09)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-[8%] h-[620px] w-[820px] max-w-[120%] bg-[radial-gradient(closest-side,rgb(14_165_233/0.17),transparent)]"
      />

      <div className="relative mx-auto grid max-w-7xl px-5 pt-6 sm:px-8 sm:pt-14 lg:min-h-[calc(100svh-6.5rem)] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:content-center lg:gap-x-10 lg:py-14">
        <div className={cn("lg:col-start-1 lg:row-start-1 lg:self-end", styles.enter)}>
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-400">
            Sistema de gestión para talleres mecánicos
          </p>
          <h1 className="mt-4 text-balance text-[2.15rem] sm:mt-5 font-extrabold leading-[1.07] tracking-[-0.03em] text-white min-[390px]:text-[2.35rem] sm:text-6xl lg:text-[3.25rem] xl:text-[3.75rem]">
            Sabé qué auto está listo, quién te debe y <span className="text-brand-400">cuánto entró</span>
          </h1>
          <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-carbon-200 sm:mt-5 sm:text-lg">
            AUTOMEK reúne turnos, presupuestos, órdenes, stock y caja de tu taller, para que dejes de buscar en cuadernos y
            chats.
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:mt-7 sm:flex-row">
            <WhatsAppCta context="hero" />
            <a href="#demo" className={cn(secondaryLink, "max-sm:hidden")}>
              Ver cómo funciona
            </a>
          </div>
          <WhatsAppPending className="mt-3" />
        </div>

        {/* Escritorio y tablet: la pantalla de inicio con la Caja en el celular por delante */}
        <figure className="relative hidden pb-14 sm:mt-12 sm:block lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-center">
          <WindowFrame title="Inicio" className={cn("ml-[14%]", styles.float)}>
            <Image
              src={panel}
              alt="Pantalla de inicio de AUTOMEK: turnos sin confirmar, deudas pendientes, stock bajo y vehículos listos para entregar"
              priority
              sizes="(min-width: 1280px) 650px, (min-width: 1024px) 52vw, (min-width: 640px) 88vw, 1px"
              className="h-auto w-full"
            />
          </WindowFrame>
          <div
            className={cn(
              "absolute bottom-0 left-0 w-[22%] max-w-[160px] overflow-hidden rounded-[1.6rem] border-[5px] border-carbon-600 bg-carbon-950 shadow-[0_30px_60px_-15px_rgb(0_0_0/0.95)]",
              styles.floatLate
            )}
          >
            <Image src={cajaCelular} alt="La Caja de AUTOMEK en un celular, con los ingresos, los egresos y el resultado desde el último cierre" sizes="(min-width: 640px) 160px, 1px" className="h-auto w-full" />
          </div>
          <figcaption className="absolute bottom-0 right-0 text-xs text-carbon-400 lg:bottom-2">
            Pantallas reales · datos de ejemplo
          </figcaption>
        </figure>

        {/* Celular: una sola pantalla, grande y legible */}
        <figure className={cn("mt-6 sm:hidden", styles.float)}>
          <div className="mx-auto max-h-[400px] max-w-[320px] overflow-hidden rounded-t-[2.2rem] border-[6px] border-b-0 border-carbon-600 bg-carbon-950 shadow-[0_-10px_60px_-20px_rgb(14_165_233/0.55)]">
            <Image
              src={panelCelular}
              alt="Pantalla de inicio de AUTOMEK en un celular, con los avisos del día"
              priority
              sizes="(max-width: 639px) 330px, 1px"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="sr-only">Pantalla real del sistema con datos de ejemplo.</figcaption>
        </figure>

        {/* En celular va debajo de la captura; en escritorio, bajo los botones */}
        <div className="order-last py-6 lg:order-none lg:col-start-1 lg:row-start-2 lg:mt-6 lg:self-start lg:py-0">
          <div className="rounded-2xl border border-carbon-600 bg-carbon-900/80 p-4 sm:p-5">
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">{formatPrecio(OFFER.precioInicial)}</span>
            <span className="text-sm font-medium text-carbon-100">implementación + primer mes</span>
          </p>
          <p className="mt-1.5 text-sm text-carbon-200">
            Desde el segundo mes, {formatPrecio(OFFER.abonoMensual)} por mes.{" "}
            <a href="#precio" className="font-medium text-brand-400 underline-offset-4 hover:underline">
              Ver qué incluye
            </a>
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-carbon-200">
            {["Capacitación", "Soporte", "Impuestos incluidos"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-brand-400" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
