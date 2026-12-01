"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { StaticImageData } from "next/image";
import agenda from "@/public/landing/v2-agenda.webp";
import turnos from "@/public/landing/v2-turnos-hoy.webp";
import presupuesto from "@/public/landing/v2-presupuesto-orden.webp";
import orden from "@/public/landing/v2-orden.webp";
import historial from "@/public/landing/v2-historial.webp";
import pagos from "@/public/landing/v2-orden-pagos.webp";
import caja from "@/public/landing/v2-caja-saldo.webp";
import stock from "@/public/landing/v2-stock-bajo.webp";
import { cn } from "@/lib/utils";
import { Shot } from "./Shot";

type Parada = {
  id: string;
  corto: string;
  titulo: string;
  texto: string;
  mirar: string[];
  capturas: Array<{ img: StaticImageData; titulo: string; alt: string }>;
};

const PARADAS: Parada[] = [
  {
    id: "agenda",
    corto: "Agenda",
    titulo: "Sabé quién viene",
    texto:
      "Mirá la agenda por mes o por semana. Para confirmar un turno tenés el mensaje redactado. Si dejan una seña, la registrás desde el turno: entra en Caja y se descuenta al crear la orden.",
    mirar: ["El estado de cada turno", "Confirmar por WhatsApp"],
    capturas: [
      { img: turnos, titulo: "Turnos de hoy", alt: "Turnos de hoy con hora, cliente, patente, estado y el botón para confirmar el que está pendiente" },
      { img: agenda, titulo: "Agenda del mes", alt: "Calendario mensual de turnos con las vistas por mes y por semana" },
    ],
  },
  {
    id: "orden",
    corto: "Orden",
    titulo: "Del precio aprobado al trabajo",
    texto:
      "Si aprueban el presupuesto, lo convertís en orden. En la orden quedan el motivo, el diagnóstico, el kilometraje, los trabajos, el estado y los pagos.",
    mirar: ["Convertir a orden de trabajo", "El estado de la orden"],
    capturas: [
      { img: presupuesto, titulo: "Presupuesto aprobado", alt: "Presupuesto aprobado de un cliente y su vehículo, con el botón Convertir a Orden de Trabajo" },
      { img: orden, titulo: "Orden de trabajo", alt: "Orden de trabajo en proceso con cliente, vehículo, estados, motivo de ingreso, kilometraje y diagnóstico" },
    ],
  },
  {
    id: "historial",
    corto: "Historial",
    titulo: "La próxima vez que vuelva, no empezás de cero",
    texto:
      "Abrí el historial del vehículo y mirá sus órdenes con fecha, kilometraje, diagnóstico y trabajos, además de sus presupuestos y turnos.",
    mirar: ["El kilometraje de cada visita", "Los trabajos que se le hicieron"],
    capturas: [
      { img: historial, titulo: "Historial del vehículo", alt: "Historial de un vehículo con kilometraje actual, última visita y una orden anterior con diagnóstico y trabajos" },
    ],
  },
  {
    id: "cobros",
    corto: "Cobros y Caja",
    titulo: "Qué entró, qué salió y qué falta cobrar",
    texto:
      "Cada orden muestra total, pagado y pendiente. En Caja ves el saldo, los ingresos, los egresos y el historial de movimientos, y el administrador la cierra cuando lo necesita. El recordatorio de pago queda redactado: lo enviás vos.",
    mirar: ["Lo que falta cobrar", "El saldo y el resultado de la Caja"],
    capturas: [
      { img: pagos, titulo: "Pagos de una orden", alt: "Pagos de una orden: total, seña abonada y saldo pendiente" },
      { img: caja, titulo: "Caja", alt: "Caja con el saldo actual y, sin cerrar desde el último cierre, los ingresos, los egresos, el resultado y el botón Cerrar Caja" },
    ],
  },
  {
    id: "stock",
    corto: "Stock",
    titulo: "Mirá qué hay que reponer",
    texto:
      "Definís un stock mínimo y el inicio muestra los repuestos que llegaron a ese nivel. Los repuestos vinculados se descuentan cuando la orden pasa a “En proceso”.",
    mirar: ["Cuánto queda y cuál es el mínimo"],
    capturas: [{ img: stock, titulo: "Stock bajo", alt: "Aviso de stock bajo con dos repuestos, sus unidades y su mínimo" }],
  },
];

export function Demo() {
  const [activa, setActiva] = useState(0);
  // Sin JavaScript se ven todas las paradas; las pestañas se activan al cargar
  const [conPestanas, setConPestanas] = useState(false);
  const barra = useRef<HTMLDivElement>(null);

  const abrir = useCallback((id: string, llevar: boolean) => {
    const i = PARADAS.findIndex((p) => p.id === id);
    if (i < 0) return;
    setActiva(i);
    if (llevar) requestAnimationFrame(() => barra.current?.scrollIntoView({ block: "start" }));
  }, []);

  useEffect(() => {
    setConPestanas(true);
    // Enlaces directos (por ejemplo desde un anuncio): /#demo-cobros
    const porHash = () => abrir(location.hash.replace("#demo-", ""), location.hash.startsWith("#demo-"));
    porHash();
    const porClic = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[data-parada]");
      if (!a) return;
      e.preventDefault();
      history.replaceState(null, "", a.getAttribute("href"));
      abrir(a.getAttribute("data-parada")!, true);
    };
    window.addEventListener("hashchange", porHash);
    document.addEventListener("click", porClic);
    return () => {
      window.removeEventListener("hashchange", porHash);
      document.removeEventListener("click", porClic);
    };
  }, [abrir]);

  function teclas(e: React.KeyboardEvent) {
    const paso = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    const destino = e.key === "Home" ? 0 : e.key === "End" ? PARADAS.length - 1 : paso ? (activa + paso + PARADAS.length) % PARADAS.length : null;
    if (destino === null) return;
    e.preventDefault();
    setActiva(destino);
    document.getElementById(`tab-${PARADAS[destino].id}`)?.focus();
  }

  return (
    <div className="mt-8 sm:mt-12">
      <div ref={barra} className="scroll-mt-20">
        {conPestanas && (
          <div role="tablist" aria-label="Paradas de la demostración" onKeyDown={teclas} className="grid grid-cols-6 gap-2 lg:grid-cols-5">
            {PARADAS.map((p, i) => (
              <button
                key={p.id}
                id={`tab-${p.id}`}
                type="button"
                role="tab"
                aria-selected={activa === i}
                aria-controls={`panel-${p.id}`}
                tabIndex={activa === i ? 0 : -1}
                onClick={() => setActiva(i)}
                className={cn(
                  "flex min-h-12 items-center justify-center gap-2 rounded-xl border px-2 text-sm font-semibold leading-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400",
                  // En celular: tres arriba y dos abajo
                  i < 3 ? "col-span-2 lg:col-span-1" : "col-span-3 lg:col-span-1",
                  activa === i ? "border-brand-500 bg-brand-700 text-white" : "border-carbon-600 bg-carbon-950 text-carbon-200 hover:bg-carbon-800"
                )}
              >
                <span aria-hidden="true" className="tabular-nums opacity-70 max-sm:hidden">{i + 1}</span>
                {p.corto}
              </button>
            ))}
          </div>
        )}
      </div>

      {PARADAS.map((p, i) => (
        <div
          key={p.id}
          id={`panel-${p.id}`}
          role={conPestanas ? "tabpanel" : undefined}
          aria-labelledby={conPestanas ? `tab-${p.id}` : undefined}
          hidden={conPestanas && activa !== i}
          className="mt-8 sm:mt-10"
        >
          <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)] lg:gap-12">
            <div className="lg:pt-4">
              <h3 className="text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl">{p.titulo}</h3>
              <p className="mt-3 leading-relaxed text-carbon-200">{p.texto}</p>
              <p className="mt-5 text-[13px] font-semibold uppercase tracking-wide text-carbon-300">En la imagen, mirá</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {p.mirar.map((m) => (
                  <li key={m} className="rounded-full border border-brand-500/40 bg-brand-500/10 px-3 py-1.5 text-sm font-medium text-white">
                    {m}
                  </li>
                ))}
              </ul>
            </div>

            <div className={cn("grid items-start gap-5", p.capturas.length > 1 && "sm:grid-cols-2")}>
              {p.capturas.map((c) => (
                <Shot key={c.titulo} img={c.img} titulo={c.titulo} alt={c.alt} />
              ))}
            </div>
          </div>

          {conPestanas && i < PARADAS.length - 1 && (
            <button
              type="button"
              onClick={() => {
                abrir(PARADAS[i + 1].id, true);
              }}
              className="mx-auto mt-8 flex min-h-12 items-center gap-2 rounded-lg border border-carbon-600 px-5 text-sm font-semibold text-carbon-100 hover:bg-carbon-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
            >
              Siguiente: {PARADAS[i + 1].corto}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
