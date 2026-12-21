import Link from "next/link";
import Logo from "./Logo";

export default function Encabezado() {
  return (
    <header className="encabezado fixed inset-x-0 top-0 z-40 border-b">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
        <Link href="/" transitionTypes={["atras"]} className="group flex shrink-0 items-center gap-2" aria-label="Butaca, inicio">
          <Logo className="size-7 text-luz transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" />
          <span className="font-display text-2xl font-semibold tracking-tight">Butaca</span>
        </Link>
        <nav aria-label="Secciones" className="ml-4 hidden gap-5 text-sm text-gris lg:flex">
          <Link href="/#cartelera" className="relative transition-colors after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-luz after:transition-transform after:duration-300 hover:text-papel hover:after:scale-x-100">Cartelera</Link>
          <Link href="/#tendencias" className="relative transition-colors after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-luz after:transition-transform after:duration-300 hover:text-papel hover:after:scale-x-100">Tendencias</Link>
          <Link href="/#mejor-valoradas" className="relative transition-colors after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-luz after:transition-transform after:duration-300 hover:text-papel hover:after:scale-x-100">Mejor valoradas</Link>
          <Link href="/#generos" className="relative transition-colors after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-luz after:transition-transform after:duration-300 hover:text-papel hover:after:scale-x-100">Géneros</Link>
        </nav>
        <form action="/buscar" role="search" className="ml-auto w-full max-w-[15rem] transition-[max-width] duration-500 ease-(--ease-salida) focus-within:max-w-sm">
          <label htmlFor="q-encabezado" className="sr-only">Buscar una película</label>
          <div className="group/q relative">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gris transition-colors group-focus-within/q:text-luz">
              <path d="m21 21-4.3-4.3M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input
              id="q-encabezado"
              name="q"
              type="search"
              required
              placeholder="Buscar película…"
              className="w-full rounded-full border border-linea bg-sala/70 py-2 pr-4 pl-9 text-sm transition-[border-color,box-shadow,background-color] duration-300 placeholder:text-gris/70 focus:border-luz/80 focus:bg-sala focus:shadow-[0_0_0_4px_rgb(240_180_69/0.15),0_8px_30px_-8px_rgb(240_180_69/0.35)] focus:outline-none"
            />
          </div>
        </form>
      </div>
    </header>
  );
}
