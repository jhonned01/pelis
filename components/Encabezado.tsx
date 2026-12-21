import Link from "next/link";
import Logo from "./Logo";

export default function Encabezado() {
  return (
    <header className="sticky top-0 z-40 border-b border-linea/60 bg-tinta/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="Butaca, inicio">
          <Logo className="size-7 text-luz" />
          <span className="font-display text-2xl font-semibold tracking-tight">Butaca</span>
        </Link>
        <nav aria-label="Secciones" className="ml-4 hidden gap-5 text-sm text-gris lg:flex">
          <Link href="/#cartelera" className="hover:text-papel">Cartelera</Link>
          <Link href="/#tendencias" className="hover:text-papel">Tendencias</Link>
          <Link href="/#mejor-valoradas" className="hover:text-papel">Mejor valoradas</Link>
          <Link href="/#generos" className="hover:text-papel">Géneros</Link>
        </nav>
        <form action="/buscar" role="search" className="ml-auto w-full max-w-xs">
          <label htmlFor="q-encabezado" className="sr-only">Buscar una película</label>
          <div className="relative">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gris">
              <path d="m21 21-4.3-4.3M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input
              id="q-encabezado"
              name="q"
              type="search"
              required
              placeholder="Buscar película…"
              className="w-full rounded-full border border-linea bg-sala py-2 pr-4 pl-9 text-sm placeholder:text-gris/70 focus:border-luz focus:outline-none"
            />
          </div>
        </form>
      </div>
    </header>
  );
}
