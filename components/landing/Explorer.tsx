"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { StaticImageData } from "next/image";
import escInicio from "@/public/landing/esc-inicio.webp";
import escAgenda from "@/public/landing/esc-agenda.webp";
import escPresupuestos from "@/public/landing/esc-presupuestos.webp";
import escOrdenes from "@/public/landing/esc-ordenes.webp";
import escHistorial from "@/public/landing/esc-historial.webp";
import escStock from "@/public/landing/esc-stock.webp";
import turnos from "@/public/landing/v3-turnos-hoy.webp";
import presupuesto from "@/public/landing/v3-presupuesto-orden.webp";
import orden from "@/public/landing/v3-orden.webp";
import historial from "@/public/landing/v3-historial.webp";
import stock from "@/public/landing/v3-stock-bajo.webp";
import celular from "@/public/landing/v3-inicio-celular.webp";
import { cn } from "@/lib/utils";
import { Pantalla } from "./Pantalla";

type Vista = {
  id: string;
  corto: string;
  titulo: string;
  texto: string;
  puntos: string[];
  movil: StaticImageData;
  escritorio: StaticImageData;
  alt: string;
};

const VISTAS: Vista[] = [
  {
    id: "inicio",
    corto: "Inicio",
    titulo: "Abrís y sabés por dónde empezar",
    texto: "Arriba de todo, lo que no puede esperar. Debajo, los turnos del día y los autos que están en el taller.",
    puntos: ["Órdenes demoradas y autos listos", "Plata pendiente de cobro", "Turnos sin confirmar y stock bajo"],
    movil: celular,
    escritorio: escInicio,
    alt: "Inicio de AUTOMEK con los avisos del día, cuántos turnos hay hoy, autos en el taller y listos para entregar",
  },
  {
    id: "agenda",
    corto: "Agenda",
    titulo: "Quién viene y quién falta confirmar",
    texto: "Los turnos por mes o por semana. Para confirmar, el mensaje de WhatsApp ya está escrito: lo revisás y lo enviás.",
    puntos: ["Estado de cada turno", "Seña registrada desde el turno", "Confirmación redactada"],
    movil: turnos,
    escritorio: escAgenda,
    alt: "Agenda de AUTOMEK con los turnos del mes",
  },
  {
    id: "presupuestos",
    corto: "Presupuestos",
    titulo: "El precio que pasaste queda guardado",
    texto: "Cada presupuesto con su cliente, auto, detalle y estado. Filtrás los pendientes para ver cuáles siguen sin respuesta.",
    puntos: ["Pendiente, aprobado o rechazado", "Para imprimir o guardar en PDF", "El aprobado se convierte en orden"],
    movil: presupuesto,
    escritorio: escPresupuestos,
    alt: "Presupuestos de AUTOMEK con cliente, vehículo, importe y estado",
  },
  {
    id: "ordenes",
    corto: "Órdenes",
    titulo: "En qué está cada trabajo",
    texto: "Todas las órdenes con su estado. Dentro de cada una: motivo, diagnóstico, kilometraje, trabajos y pagos.",
    puntos: ["De aprobada a entregada", "Búsqueda por cliente o patente", "Aviso de auto listo redactado"],
    movil: orden,
    escritorio: escOrdenes,
    alt: "Órdenes de trabajo de AUTOMEK con cliente, patente, motivo, total y estado",
  },
  {
    id: "clientes",
    corto: "Clientes y autos",
    titulo: "Cuando el auto vuelve, no arrancás de cero",
    texto: "Cada cliente con sus vehículos. Abrís el historial por patente y ves lo que se le hizo y cuándo.",
    puntos: ["Trabajos y diagnóstico de cada visita", "Kilometraje registrado", "Presupuestos y turnos del auto"],
    movil: historial,
    escritorio: escHistorial,
    alt: "Historial de un vehículo en AUTOMEK con kilometraje, órdenes anteriores, diagnóstico y trabajos",
  },
  {
    id: "stock",
    corto: "Stock",
    titulo: "Enterate antes de quedarte sin el repuesto",
    texto: "Le ponés un mínimo a cada producto y el inicio te marca cuáles llegaron. También ves costo, precio y margen.",
    puntos: ["Mínimo por producto", "Carga de compras e historial", "Descuento desde la orden en proceso"],
    movil: stock,
    escritorio: escStock,
    alt: "Productos de AUTOMEK con stock, mínimo, costo, precio y margen",
  },
];

export function Explorer() {
  const [activa, setActiva] = useState(0);
  // Sin JavaScript se ven todas las vistas; las pestañas se activan al cargar
  const [conPestanas, setConPestanas] = useState(false);
  const barra = useRef<HTMLDivElement>(null);

  const abrir = useCallback((id: string, llevar: boolean) => {
    const i = VISTAS.findIndex((v) => v.id === id);
    if (i < 0) return;
    setActiva(i);
    if (llevar) requestAnimationFrame(() => barra.current?.scrollIntoView({ block: "start" }));
  }, []);

  useEffect(() => {
    setConPestanas(true);
    // Enlaces directos (por ejemplo desde un anuncio): /#sistema-stock
    const porHash = () => abrir(location.hash.replace("#sistema-", ""), location.hash.startsWith("#sistema-"));
    porHash();
    window.addEventListener("hashchange", porHash);
    return () => window.removeEventListener("hashchange", porHash);
  }, [abrir]);

  // La pestaña activa siempre queda a la vista cuando la barra se desliza en celular
  useEffect(() => {
    const lista = barra.current?.querySelector<HTMLElement>('[role="tablist"]');
    const tab = lista?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (lista && tab) lista.scrollTo({ left: tab.offsetLeft - (lista.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [activa, conPestanas]);

  function teclas(e: React.KeyboardEvent) {
    const paso = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    const destino = e.key === "Home" ? 0 : e.key === "End" ? VISTAS.length - 1 : paso ? (activa + paso + VISTAS.length) % VISTAS.length : null;
    if (destino === null) return;
    e.preventDefault();
    setActiva(destino);
    document.getElementById(`tab-${VISTAS[destino].id}`)?.focus({ preventScroll: true });
  }

  return (
    <div className="mt-8 lg:mt-12">
      <div ref={barra} className="scroll-mt-20">
        {conPestanas && (
          <div className="-mx-5 border-b border-carbon-600/70 sm:mx-0">
            <div
              role="tablist"
              aria-label="Partes del sistema"
              onKeyDown={teclas}
              className="relative flex gap-1 overflow-x-auto px-3 [scrollbar-width:none] sm:px-0 lg:gap-2 [&::-webkit-scrollbar]:hidden"
            >
              {VISTAS.map((v, i) => (
                <button
                  key={v.id}
                  id={`tab-${v.id}`}
                  type="button"
                  role="tab"
                  aria-selected={activa === i}
                  aria-controls={`panel-${v.id}`}
                  tabIndex={activa === i ? 0 : -1}
                  onClick={() => setActiva(i)}
                  className={cn(
                    "relative min-h-12 shrink-0 whitespace-nowrap px-3 text-[15px] font-semibold transition-colors after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-400 lg:flex-1",
                    activa === i ? "text-white after:bg-brand-400" : "text-carbon-300 hover:text-white"
                  )}
                >
                  {v.corto}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {VISTAS.map((v, i) => (
        <div
          key={v.id}
          id={`panel-${v.id}`}
          role={conPestanas ? "tabpanel" : undefined}
          aria-labelledby={conPestanas ? `tab-${v.id}` : undefined}
          hidden={conPestanas && activa !== i}
          className="pt-7 lg:pt-10"
        >
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
            <div>
              <h3 className="titular text-[1.45rem] leading-tight text-white sm:text-[1.8rem]">{v.titulo}</h3>
              <p className="mt-3 max-w-xl leading-relaxed text-carbon-200">{v.texto}</p>
            </div>
            <ul className="self-end border-t border-carbon-600/70 text-[15px] text-carbon-100 max-sm:hidden">
              {v.puntos.map((p) => (
                <li key={p} className="flex items-baseline gap-3 border-b border-carbon-600/70 py-2.5">
                  <span aria-hidden="true" className="h-px w-4 shrink-0 -translate-y-1 bg-brand-400" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <Pantalla
            movil={v.movil}
            escritorio={v.escritorio}
            titulo={v.corto}
            alt={v.alt}
            className="mx-auto mt-7 max-w-[420px] md:max-w-none lg:mt-10"
            marco="md:rounded-2xl"
          />

          {conPestanas && i < VISTAS.length - 1 && (
            <button
              type="button"
              onClick={() => abrir(VISTAS[i + 1].id, true)}
              className="ml-auto mt-4 flex min-h-11 items-center gap-2 rounded-md px-1 text-[15px] font-semibold text-brand-400 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
            >
              Siguiente: {VISTAS[i + 1].corto}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
