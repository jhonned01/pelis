import Image from "next/image";
import tmdb from "@/public/tmdb.svg";

export default function Pie() {
  return (
    <footer className="mt-20 border-t border-linea/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 text-sm text-gris sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-4">
          <a href="https://www.themoviedb.org/" target="_blank" rel="noopener" aria-label="The Movie Database (TMDB)">
            <Image src={tmdb} alt="" unoptimized className="h-4 w-auto" />
          </a>
          <p className="max-w-md text-xs leading-relaxed">
            Este producto usa la API de TMDB pero no está avalado ni certificado por TMDB. Datos de plataformas
            de streaming: JustWatch.
          </p>
        </div>
        <p>
          Hecho por{" "}
          <a href="https://jhonned01.dev" className="text-papel underline decoration-luz/60 underline-offset-4 hover:decoration-luz">
            John Delgado
          </a>
        </p>
      </div>
    </footer>
  );
}
