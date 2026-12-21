import type { CSSProperties } from "react";

/** Nota de 0 a 10 en un anillo que se llena al cargar (CSS). */
export default function Anillo({ valor }: { valor: number }) {
  const p = Math.round(Math.max(0, Math.min(10, valor)) * 10);
  const color = valor >= 7 ? "var(--color-luz)" : valor >= 5 ? "var(--color-luz-suave)" : "var(--color-brasa)";
  return (
    <div className="anillo relative size-16 shrink-0" role="img" aria-label={`Nota ${valor.toFixed(1)} de 10`}>
      <svg viewBox="0 0 36 36" className="size-full -rotate-90">
        <circle cx="18" cy="18" r="15.9155" fill="none" stroke="var(--color-linea)" strokeWidth="2.6" />
        <circle
          data-valor
          cx="18"
          cy="18"
          r="15.9155"
          fill="none"
          stroke={color}
          strokeWidth="2.6"
          strokeLinecap="round"
          pathLength={100}
          style={{ "--p": p } as CSSProperties}
        />
      </svg>
      <span className="font-display absolute inset-0 flex items-center justify-center text-lg font-semibold tabular-nums">
        {valor.toFixed(1).replace(".", ",")}
      </span>
    </div>
  );
}
