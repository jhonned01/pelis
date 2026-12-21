import type { Metadata } from "next";
import Link from "next/link";
import { Suspense, type CSSProperties } from "react";
import Tarjeta from "@/components/Tarjeta";
import { buscar } from "@/lib/tmdb";

export const metadata: Metadata = { title: "Buscar", robots: { index: false } };

export default function Buscar({ searchParams }: PageProps<"/buscar">) {
  const q = searchParams.then((s) => (typeof s.q === "string" ? s.q.trim().slice(0, 100) : ""));
  return (
    <div className="mx-auto max-w-7xl px-4 pt-28 sm:px-6">
      <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">Buscar</h1>
      <Suspense fallback={<Cargando />}>
        {q.then((texto) => (
          <>
            <form action="/buscar" role="search" className="mt-6 flex max-w-xl gap-2">
              <label htmlFor="q" className="sr-only">Título de la película</label>
              <input
                id="q"
                name="q"
                type="search"
                defaultValue={texto}
                required
                autoFocus={!texto}
                placeholder="Ej.: Encanto, El Padrino, Dune…"
                className="flex-1 rounded-full border border-linea bg-sala/70 px-5 py-3 transition-[border-color,box-shadow] duration-300 placeholder:text-gris/70 focus:border-luz/80 focus:shadow-[0_0_0_4px_rgb(240_180_69/0.15)] focus:outline-none"
              />
              <button className="boton-luz rounded-full bg-luz px-6 font-semibold text-tinta transition hover:bg-luz-suave active:scale-95">Buscar</button>
            </form>
            {texto ? <Resultados q={texto} /> : <p className="mt-8 text-gris">Escribe el nombre de una película.</p>}
          </>
        ))}
      </Suspense>
    </div>
  );
}

async function Resultados({ q }: { q: string }) {
  const { resultados, total } = await buscar(q);
  if (!resultados.length) {
    return (
      <p className="mt-10 text-gris">
        No encontramos películas para “{q}”. Revisa la ortografía o <Link href="/" className="text-luz-suave underline">vuelve al inicio</Link>.
      </p>
    );
  }
  return (
    <>
      <p className="mt-8 mb-6 text-sm text-gris" aria-live="polite">
        {total.toLocaleString("es-CO")} {total === 1 ? "resultado" : "resultados"} para “{q}”
      </p>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {resultados.map((p, i) => (
          <li key={p.id} className="entrar" style={{ "--i": Math.min(i, 12) } as CSSProperties}>
            <Tarjeta p={p} ancho="rejilla" prioridad={i < 6} />
          </li>
        ))}
      </ul>
    </>
  );
}

function Cargando() {
  return (
    <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6" aria-busy="true">
      {Array.from({ length: 12 }, (_, i) => (
        <div key={i} className="esqueleto aspect-[2/3] rounded-xl" />
      ))}
    </div>
  );
}
