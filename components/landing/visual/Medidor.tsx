import { cn } from "@/lib/utils";
import styles from "../landing.module.css";

const INICIO = 150;
const BARRIDO = 240;
const PASOS = 48;

const TICKS = Array.from({ length: PASOS + 1 }, (_, i) => {
  const f = i / PASOS;
  const a = ((INICIO + f * BARRIDO) * Math.PI) / 180;
  const mayor = i % 6 === 0;
  const r1 = 178;
  const r2 = mayor ? 146 : 160;
  const cx = 200;
  const cy = 200;
  return {
    i,
    f,
    mayor,
    x1: +(cx + r1 * Math.cos(a)).toFixed(2),
    y1: +(cy + r1 * Math.sin(a)).toFixed(2),
    x2: +(cx + r2 * Math.cos(a)).toFixed(2),
    y2: +(cy + r2 * Math.sin(a)).toFixed(2),
  };
});

/** Color por zona, como en un tablero: lo normal en azul, la zona de atención en ámbar y el límite en rojo. */
const color = (f: number) => (f < 0.68 ? "#38bdf8" : f < 0.86 ? "#fbbf24" : "#f87171");

/**
 * Arco de instrumentos decorativo. La aguja barre hasta la zona azul (todo en orden).
 * Con "reducir movimiento" queda quieta en su posición final.
 */
export function Medidor({ className, aguja = "#ffffff", monocromo = false }: { className?: string; aguja?: string; monocromo?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 400" className={cn("h-auto w-full", className)} fill="none">
      <circle cx="200" cy="200" r="132" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
      {TICKS.map((t) => (
        <line
          key={t.i}
          x1={t.x1}
          y1={t.y1}
          x2={t.x2}
          y2={t.y2}
          stroke={monocromo ? "#ffffff" : color(t.f)}
          strokeWidth={t.mayor ? 3.2 : 1.8}
          strokeLinecap="round"
          opacity={t.mayor ? 0.95 : 0.55}
        />
      ))}
      {/* Aguja: nace apuntando al inicio de la escala y barre hasta la zona azul */}
      <g className={styles.aguja}>
        <line x1="200" y1="200" x2="104" y2="256" stroke={aguja} strokeWidth="3.4" strokeLinecap="round" />
      </g>
      <circle cx="200" cy="200" r="9" fill={aguja} />
      <circle cx="200" cy="200" r="3.5" fill="#0b1220" />
    </svg>
  );
}
