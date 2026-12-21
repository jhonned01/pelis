import Image from "next/image";
import Link from "next/link";
import { anio, nota, type Pelicula } from "@/lib/tmdb";

export default function Destacado({ p }: { p: Pelicula }) {
  return (
    <section className="grano relative isolate overflow-hidden" aria-labelledby="destacado-t">
      {p.backdrop_path && (
        <Image src={p.backdrop_path} alt="" fill priority sizes="100vw" className="-z-10 object-cover object-top" />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-tinta via-tinta/80 to-tinta/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-tinta via-transparent to-tinta/30" />
      <div className="mx-auto flex min-h-[34rem] max-w-7xl flex-col justify-end px-4 pt-32 pb-14 sm:min-h-[40rem] sm:px-6">
        <div className="entrar max-w-xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-luz/40 bg-tinta/50 px-3 py-1 text-xs font-medium tracking-wide text-luz-suave uppercase">
            <span className="size-1.5 rounded-full bg-luz" /> En cartelera en Colombia
          </p>
          <h1 id="destacado-t" className="font-display text-5xl leading-[0.95] font-semibold tracking-tight text-balance sm:text-7xl">
            {p.title}
          </h1>
          <p className="mt-4 flex gap-3 text-sm text-gris">
            <span>{anio(p.release_date)}</span>
            {p.vote_average > 0 && <span className="text-luz-suave">★ {nota(p.vote_average)}</span>}
          </p>
          <p className="mt-4 line-clamp-3 text-base leading-relaxed text-papel/85 sm:text-lg">{p.overview}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={`/pelicula/${p.id}`}
              className="rounded-full bg-luz px-6 py-3 text-sm font-semibold text-tinta transition hover:bg-luz-suave"
            >
              Ver ficha y tráiler
            </Link>
            <Link
              href="/#cartelera"
              className="rounded-full border border-papel/25 px-6 py-3 text-sm font-medium transition hover:border-papel/60"
            >
              Toda la cartelera
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
