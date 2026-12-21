"use client";

import { useState } from "react";

export default function Trailer({ id, titulo }: { id: string; titulo: string }) {
  const [activo, setActivo] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-sala ring-1 ring-white/5">
      {activo ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={`Tráiler de ${titulo}`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setActivo(true)}
          className="group absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)` }}
          aria-label={`Reproducir el tráiler de ${titulo}`}
        >
          <span className="absolute inset-0 bg-tinta/40 transition group-hover:bg-tinta/20" />
          <span className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-luz text-tinta shadow-xl transition group-hover:scale-110">
            <svg viewBox="0 0 24 24" className="ml-1 size-6" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor" /></svg>
          </span>
        </button>
      )}
    </div>
  );
}
