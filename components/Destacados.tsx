"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";

export type Diapo = { id: number; titulo: string; fondo: string; sinopsis: string; anio: string; nota: string };

const DURACION = 7000;

/** Destacado del inicio: crossfade entre 5 películas con Ken Burns suave. El avance lo marca el fin de la
 *  animación de la barra de progreso, así pausar (hover/foco/pestaña oculta) es solo pausar la animación CSS.
 *  Con movimiento reducido no hay animación, así que no avanza solo. */
export default function Destacados({ diapos }: { diapos: Diapo[] }) {
  const [actual, setActual] = useState(0);
  const [pausa, setPausa] = useState(false);
  const d = diapos[actual];
  const siguiente = () => setActual((n) => (n + 1) % diapos.length);

  return (
    <section
      aria-roledescription="carrusel"
      aria-label="Películas destacadas"
      data-pausa={pausa}
      onMouseEnter={() => setPausa(true)}
      onMouseLeave={() => setPausa(false)}
      onFocus={() => setPausa(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPausa(false)}
      className="grano relative isolate overflow-hidden"
    >
      {diapos.map((x, i) => (
        <div key={x.id} className="diapo absolute inset-0 -z-10 overflow-hidden" data-activa={i === actual} aria-hidden={i !== actual}>
          <Image
            src={x.fondo}
            alt=""
            fill
            priority={i === 0}
            fetchPriority={i === 0 ? "high" : "low"}
            sizes="100vw"
            className="ken object-cover object-top"
          />
        </div>
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-tinta via-tinta/75 to-tinta/0" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-tinta via-tinta/10 to-tinta/40" />

      <div className="mx-auto flex min-h-[36rem] max-w-7xl flex-col justify-end px-4 pt-32 pb-6 sm:min-h-[44rem] sm:pb-12 sm:px-6">
        <div key={d.id} className="max-w-xl" aria-live="polite">
          <p className="entrar mb-4 inline-flex items-center gap-2 rounded-full border border-luz/40 bg-tinta/50 px-3 py-1 text-xs font-medium tracking-wide text-luz-suave uppercase backdrop-blur" style={{ "--i": 0 } as CSSProperties}>
            <span className="relative flex size-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-luz/70" />
              <span className="size-1.5 rounded-full bg-luz" />
            </span>
            En cartelera en Colombia
          </p>
          <h1 className="entrar font-display text-5xl leading-[0.95] font-semibold tracking-tight sm:text-7xl" style={{ "--i": 1 } as CSSProperties}>
            {d.titulo}
          </h1>
          <p className="entrar mt-4 flex gap-3 text-sm text-gris" style={{ "--i": 2 } as CSSProperties}>
            <span>{d.anio}</span>
            {d.nota !== "—" && <span className="text-luz-suave">★ {d.nota}</span>}
          </p>
          <p className="entrar mt-4 line-clamp-3 text-base leading-relaxed text-papel/85 sm:text-lg" style={{ "--i": 3 } as CSSProperties}>
            {d.sinopsis}
          </p>
          <div className="entrar mt-7 flex flex-wrap gap-3" style={{ "--i": 4 } as CSSProperties}>
            <Link
              href={`/pelicula/${d.id}`}
              transitionTypes={["adelante"]}
              className="boton-luz group inline-flex items-center gap-2 rounded-full bg-luz px-6 py-3 text-sm font-semibold text-tinta shadow-[0_10px_40px_-10px_rgb(240_180_69/0.7)] transition duration-300 hover:bg-luz-suave active:scale-95"
            >
              Ver ficha y tráiler
              <svg viewBox="0 0 24 24" className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
            </Link>
            <Link
              href="/#cartelera"
              className="rounded-full border border-papel/25 bg-tinta/30 px-6 py-3 text-sm font-medium backdrop-blur transition duration-300 hover:border-papel/60 hover:bg-papel/10 active:scale-95"
            >
              Toda la cartelera
            </Link>
          </div>
        </div>

        <div className="mt-10 flex items-center gap-2" role="group" aria-label="Elegir destacada">
          {diapos.map((x, i) => (
            <button
              key={x.id}
              type="button"
              onClick={() => setActual(i)}
              aria-label={`${i + 1} de ${diapos.length}: ${x.titulo}`}
              aria-current={i === actual}
              className={`relative h-1 overflow-hidden rounded-full bg-papel/20 transition-[width] duration-500 hover:bg-papel/40 ${i === actual ? "w-14" : "w-6"}`}
            >
              {i === actual && (
                <span
                  className="progreso absolute inset-0 rounded-full bg-luz"
                  data-activa="true"
                  style={{ "--dur": `${DURACION}ms` } as CSSProperties}
                  onAnimationEnd={siguiente}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
