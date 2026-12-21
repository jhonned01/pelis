import Image from "next/image";
import Link from "next/link";
import { anio, nota, type Pelicula } from "@/lib/tmdb";

export default function Tarjeta({ p, prioridad = false, ancho = "fila" }: { p: Pelicula; prioridad?: boolean; ancho?: "fila" | "rejilla" }) {
  return (
    <Link
      href={`/pelicula/${p.id}`}
      className={`group block shrink-0 snap-start ${ancho === "fila" ? "w-36 sm:w-44" : "w-full"}`}
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-telon ring-1 ring-white/5 transition duration-300 group-hover:-translate-y-1 group-hover:ring-luz/60 group-focus-visible:ring-luz">
        {p.poster_path && (
          <Image
            src={p.poster_path}
            alt=""
            fill
            sizes="(min-width: 640px) 176px, 144px"
            priority={prioridad}
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        )}
        {p.vote_average > 0 && (
          <span className="absolute top-2 left-2 rounded-md bg-tinta/85 px-1.5 py-0.5 text-xs font-semibold text-luz-suave tabular-nums backdrop-blur">
            ★ {nota(p.vote_average)}
          </span>
        )}
      </div>
      <h3 className="mt-2.5 line-clamp-2 text-sm leading-snug font-medium text-papel group-hover:text-luz-suave">{p.title}</h3>
      <p className="text-xs text-gris">{anio(p.release_date)}</p>
    </Link>
  );
}
