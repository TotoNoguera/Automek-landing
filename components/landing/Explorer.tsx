"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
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
import { Etiqueta, type Eje } from "./primitives";

type Vista = {
  id: string;
  corto: string;
  eje: Eje;
  pregunta: string;
  texto: string;
  puntos: string[];
  movil: StaticImageData;
  escritorio: StaticImageData;
  alt: string;
};

/** Cada captura responde una pregunta que hoy el dueño contesta de memoria. Los ids de las vistas son anclas de la medición: no cambiarlos. */
const VISTAS: Vista[] = [
  {
    id: "inicio",
    corto: "Mi día",
    eje: "tranquilidad",
    pregunta: "¿Qué tengo para hoy?",
    texto: "Al abrirlo ves lo que no puede esperar: turnos sin confirmar, órdenes demoradas, plata pendiente de cobro y stock bajo.",
    puntos: ["Autos listos para entregar", "Órdenes demoradas", "Plata pendiente de cobro"],
    movil: celular,
    escritorio: escInicio,
    alt: "Inicio de AUTOMEK con los avisos del día, cuántos turnos hay hoy, autos en el taller y listos para entregar",
  },
  {
    id: "agenda",
    corto: "Turnos",
    eje: "tiempo",
    pregunta: "¿Quién viene y quién falta confirmar?",
    texto: "Los turnos por mes o por semana, con el estado de cada uno. El mensaje para confirmar queda escrito: lo revisás y lo enviás vos.",
    puntos: ["Estado de cada turno", "Seña registrada desde el turno", "Confirmación redactada"],
    movil: turnos,
    escritorio: escAgenda,
    alt: "Agenda de AUTOMEK con los turnos del mes",
  },
  {
    id: "presupuestos",
    corto: "Presupuestos",
    eje: "plata",
    pregunta: "¿Qué precio le pasé a cada uno?",
    texto: "Cada presupuesto queda guardado con su cliente, su auto y su estado. Filtrás los pendientes para ver cuáles siguen sin respuesta.",
    puntos: ["Pendiente, aprobado o rechazado", "Se imprime o se guarda en PDF", "El aprobado se convierte en orden"],
    movil: presupuesto,
    escritorio: escPresupuestos,
    alt: "Presupuestos de AUTOMEK con cliente, vehículo, importe y estado",
  },
  {
    id: "ordenes",
    corto: "Órdenes",
    eje: "tranquilidad",
    pregunta: "¿En qué está cada trabajo?",
    texto: "Todas las órdenes con su estado. Adentro: motivo, diagnóstico, kilometraje, trabajos y pagos.",
    puntos: ["De aprobada a entregada", "Búsqueda por cliente o patente", "Aviso de auto listo redactado"],
    movil: orden,
    escritorio: escOrdenes,
    alt: "Órdenes de trabajo de AUTOMEK con cliente, patente, motivo, total y estado",
  },
  {
    id: "clientes",
    corto: "Clientes y autos",
    eje: "tiempo",
    pregunta: "¿Qué le hicimos la otra vez?",
    texto: "Cada cliente con sus vehículos. Abrís el historial por patente y ves lo que se le hizo, cuándo y con qué kilometraje.",
    puntos: ["Trabajos y diagnóstico de cada visita", "Kilometraje registrado", "Presupuestos y turnos del auto"],
    movil: historial,
    escritorio: escHistorial,
    alt: "Historial de un vehículo en AUTOMEK con kilometraje, órdenes anteriores, diagnóstico y trabajos",
  },
  {
    id: "stock",
    corto: "Stock",
    eje: "tranquilidad",
    pregunta: "¿Qué repuesto me va a faltar?",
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
    document.getElementById("tab-" + VISTAS[destino].id)?.focus({ preventScroll: true });
  }

  return (
    <div className="mt-8 lg:mt-12">
      <div ref={barra} className="scroll-mt-20">
        {conPestanas && (
          <div className="-mx-5 sm:mx-0">
            <div
              role="tablist"
              aria-label="Partes del sistema"
              onKeyDown={teclas}
              className="flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden"
            >
              {VISTAS.map((v, i) => (
                <button
                  key={v.id}
                  id={"tab-" + v.id}
                  type="button"
                  role="tab"
                  aria-selected={activa === i}
                  aria-controls={"panel-" + v.id}
                  tabIndex={activa === i ? 0 : -1}
                  onClick={() => setActiva(i)}
                  className={cn(
                    "min-h-11 shrink-0 whitespace-nowrap rounded-full border px-4 text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
                    activa === i ? "border-carbon-950 bg-carbon-950 text-white" : "border-carbon-950/20 bg-white/50 text-slate-700 hover:border-carbon-950/50"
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
          id={"panel-" + v.id}
          role={conPestanas ? "tabpanel" : undefined}
          aria-labelledby={conPestanas ? "tab-" + v.id : undefined}
          hidden={conPestanas && activa !== i}
          className="pt-7 lg:pt-10"
        >
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.25fr)] lg:items-center lg:gap-14">
            <div className="lg:order-1">
              <Etiqueta eje={v.eje} tono="claro" />
              <h3 className="titular mt-2 text-[1.65rem] leading-[1.12] text-carbon-950 sm:text-[2.1rem]">{v.pregunta}</h3>
              <p className="mt-3 text-pretty text-[17px] leading-relaxed text-slate-700">{v.texto}</p>
              <ul className="mt-5 space-y-2.5 text-[15px] text-slate-800 max-sm:hidden">
                {v.puntos.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand-700" aria-hidden="true" />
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
              className="mx-auto w-full max-w-[420px] md:max-w-none lg:order-2"
              marco="md:rounded-2xl shadow-[0_40px_80px_-40px_rgb(8_9_11/0.55)]"
            />
          </div>

          {conPestanas && i < VISTAS.length - 1 && (
            <button
              type="button"
              onClick={() => abrir(VISTAS[i + 1].id, true)}
              className="ml-auto mt-5 flex min-h-11 items-center gap-2 rounded-md px-1 text-[15px] font-semibold text-brand-700 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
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
