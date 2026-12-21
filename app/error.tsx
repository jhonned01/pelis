"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto max-w-xl px-4 pt-40 pb-32 text-center">
      <h1 className="font-display text-3xl">Se cortó la proyección</h1>
      <p className="mt-3 text-gris">No pudimos cargar los datos de las películas. Intenta de nuevo en un momento.</p>
      <button onClick={reset} className="mt-8 boton-luz rounded-full bg-luz px-6 py-3 text-sm font-semibold text-tinta transition hover:bg-luz-suave active:scale-95">
        Reintentar
      </button>
    </div>
  );
}
