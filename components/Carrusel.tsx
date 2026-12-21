"use client";

import { useRef, type ReactNode } from "react";

export default function Carrusel({ titulo, children }: { titulo: string; children: ReactNode }) {
  const pista = useRef<HTMLDivElement>(null);
  const mover = (dir: 1 | -1) => {
    const el = pista.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };
  const boton =
    "hidden size-9 items-center justify-center rounded-full border border-linea text-gris transition hover:border-luz hover:text-luz sm:flex";
  return (
    <div className="relative">
      <div className="absolute -top-12 right-0 flex gap-2">
        <button type="button" onClick={() => mover(-1)} className={boton} aria-label={`Anteriores: ${titulo}`}>
          <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true"><path d="m15 18-6-6 6-6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
        </button>
        <button type="button" onClick={() => mover(1)} className={boton} aria-label={`Siguientes: ${titulo}`}>
          <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true"><path d="m9 18 6-6-6-6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
        </button>
      </div>
      <div
        ref={pista}
        role="region"
        aria-label={titulo}
        tabIndex={0}
        className="sin-barra -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:scroll-px-6 sm:px-6"
      >
        {children}
      </div>
    </div>
  );
}
