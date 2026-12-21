import Link from "next/link";

export default function NoEncontrada() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 pt-40 pb-32 text-center">
      <p className="font-display text-7xl font-semibold text-luz">404</p>
      <h1 className="font-display mt-4 text-3xl">Esta función no existe</h1>
      <p className="mt-3 text-gris">La película o página que buscas no está en la cartelera.</p>
      <Link href="/" className="mt-8 boton-luz rounded-full bg-luz px-6 py-3 text-sm font-semibold text-tinta transition hover:bg-luz-suave active:scale-95">
        Volver al inicio
      </Link>
    </div>
  );
}
