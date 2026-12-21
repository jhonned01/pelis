"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Fila horizontal: botones de desplazamiento y aparición escalonada de las tarjetas al entrar en pantalla. */
export default function Carrusel({ titulo, children }: { titulo: string; children: ReactNode }) {
  const pista = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = pista.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const caja = el.getBoundingClientRect();
    // Las filas que ya se ven al cargar no se esconden (evita parpadeo).
    if (caja.top < window.innerHeight) return;
    el.dataset.revelar = "esperando";
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.revelar = "visto";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const mover = (dir: 1 | -1) => {
    const el = pista.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };
  const boton =
    "hidden size-9 items-center justify-center rounded-full border border-linea text-gris transition duration-300 hover:border-luz hover:bg-luz hover:text-tinta active:scale-90 sm:flex";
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
        className="sin-barra -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pt-3 pb-4 sm:-mx-6 sm:scroll-px-6 sm:px-6"
      >
        {children}
      </div>
    </div>
  );
}
