import type { Pelicula } from "@/lib/tmdb";
import Carrusel from "./Carrusel";
import Tarjeta from "./Tarjeta";

export default function Fila({ id, numero, titulo, nota, pelis }: { id?: string; numero?: string; titulo: string; nota?: string; pelis: Pelicula[] }) {
  if (!pelis.length) return null;
  return (
    <section id={id} aria-labelledby={id ? `${id}-t` : undefined} className="mx-auto mt-14 max-w-7xl scroll-mt-20 px-4 sm:px-6">
      <div className="mb-5 flex items-baseline gap-3 pr-24">
        {numero && <span className="font-display text-sm text-luz tabular-nums">{numero}</span>}
        <h2 id={id ? `${id}-t` : undefined} className="font-display text-2xl font-medium tracking-tight sm:text-3xl">
          {titulo}
        </h2>
        {nota && <span className="hidden text-sm text-gris md:inline">{nota}</span>}
      </div>
      <Carrusel titulo={titulo}>
        {pelis.map((p) => (
          <Tarjeta key={p.id} p={p} />
        ))}
      </Carrusel>
    </section>
  );
}

export function FilaCargando({ titulo }: { titulo: string }) {
  return (
    <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-6" aria-busy="true">
      <h2 className="font-display mb-5 text-2xl font-medium text-gris sm:text-3xl">{titulo}</h2>
      <div className="flex gap-4 overflow-hidden">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="aspect-[2/3] w-36 shrink-0 animate-pulse rounded-xl bg-sala sm:w-44" />
        ))}
      </div>
    </section>
  );
}
