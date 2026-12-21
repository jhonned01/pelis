import Image from "next/image";
import Link from "next/link";
import { ViewTransition, type CSSProperties } from "react";
import { anio, nota, type Pelicula } from "@/lib/tmdb";

export default function Tarjeta({
  p,
  i = 0,
  prioridad = false,
  ancho = "fila",
}: {
  p: Pelicula;
  i?: number;
  prioridad?: boolean;
  ancho?: "fila" | "rejilla";
}) {
  return (
    <Link
      href={`/pelicula/${p.id}`}
      prefetch
      transitionTypes={["adelante"]}
      style={{ "--i": i } as CSSProperties}
      className={`group block shrink-0 snap-start outline-none ${ancho === "fila" ? "w-36 sm:w-44" : "w-full"}`}
    >
      <div className="relative transition-transform duration-500 ease-(--ease-salida) group-hover:-translate-y-2 group-focus-visible:-translate-y-2">
        {/* resplandor de acento detrás del póster */}
        <div className="absolute inset-3 -z-10 rounded-xl bg-luz/40 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
        <ViewTransition name={`poster-${p.id}`} share="morph" default="none">
          <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-telon shadow-lg shadow-black/40 ring-1 ring-white/5 transition-[box-shadow] duration-500 group-hover:ring-2 group-hover:ring-luz/70 group-focus-visible:ring-2 group-focus-visible:ring-luz">
            {p.poster_path && (
              <Image
                src={p.poster_path}
                alt=""
                fill
                sizes="(min-width: 640px) 176px, 144px"
                priority={prioridad}
                className="object-cover transition-transform duration-700 ease-(--ease-salida) group-hover:scale-[1.07] group-focus-visible:scale-[1.07]"
              />
            )}
            {p.vote_average > 0 && (
              <span className="absolute top-2 left-2 rounded-md bg-tinta/80 px-1.5 py-0.5 text-xs font-semibold text-luz-suave tabular-nums backdrop-blur transition-opacity duration-300 group-hover:opacity-0">
                ★ {nota(p.vote_average)}
              </span>
            )}
            <div className="absolute inset-x-0 bottom-0 flex translate-y-3 items-end justify-between bg-gradient-to-t from-tinta via-tinta/70 to-transparent p-3 pt-12 opacity-0 transition duration-400 ease-(--ease-salida) group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
              <span className="font-display text-2xl leading-none font-semibold text-luz tabular-nums">
                {p.vote_average > 0 ? nota(p.vote_average) : "—"}
              </span>
              <span className="text-xs font-medium text-papel/80">{anio(p.release_date)}</span>
            </div>
          </div>
        </ViewTransition>
      </div>
      <h3 className="mt-3 line-clamp-2 text-sm leading-snug font-medium text-papel transition-colors group-hover:text-luz-suave">
        {p.title}
      </h3>
      <p className="text-xs text-gris">{anio(p.release_date)}</p>
    </Link>
  );
}
