import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense, ViewTransition, type CSSProperties } from "react";
import DondeVer from "@/components/DondeVer";
import Fila from "@/components/Fila";
import Anillo from "@/components/Anillo";
import Trailer from "@/components/Trailer";
import { anio, detalle, dondeVer, duracion, trailer } from "@/lib/tmdb";

export async function generateMetadata({ params }: PageProps<"/pelicula/[id]">): Promise<Metadata> {
  const { id } = await params;
  const p = await detalle(id);
  if (!p) return { title: "Película no encontrada" };
  const titulo = `${p.title}${p.release_date ? ` (${anio(p.release_date)})` : ""}`;
  const descripcion = p.overview ? p.overview.slice(0, 160) : `Ficha, tráiler y dónde ver ${p.title} en Colombia.`;
  return {
    title: titulo,
    description: descripcion,
    alternates: { canonical: `/pelicula/${p.id}` },
    openGraph: {
      title: titulo,
      description: descripcion,
      type: "video.movie",
      images: p.backdrop_path ? [{ url: `https://image.tmdb.org/t/p/w1280${p.backdrop_path}`, width: 1280, height: 720 }] : [],
    },
  };
}

export default function Page({ params }: PageProps<"/pelicula/[id]">) {
  return (
    <Suspense fallback={<FichaCargando />}>
      {params.then(({ id }) => <Ficha id={id} />)}
    </Suspense>
  );
}

async function Ficha({ id }: { id: string }) {
  const p = await detalle(id);
  if (!p) notFound();
  const video = trailer(p);
  const reparto = p.credits.cast.slice(0, 12);
  const relacionadas = p.recommendations.results.length ? p.recommendations.results : p.similar.results;
  const datos = [anio(p.release_date), duracion(p.runtime), p.genres.map((g) => g.name).join(", ")].filter(Boolean);

  return (
    <article>
      <div className="grano relative isolate overflow-hidden">
        {p.backdrop_path && (
          <div className="parallax absolute inset-0 -z-10 origin-top">
            <Image src={p.backdrop_path} alt="" fill priority sizes="100vw" className="object-cover object-top opacity-60" />
          </div>
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-tinta via-tinta/70 to-tinta/20" />
        <div className="mx-auto grid max-w-7xl gap-8 px-4 pt-24 pb-10 sm:px-6 md:grid-cols-[16rem_1fr] md:items-end md:pt-44">
          <ViewTransition name={`poster-${p.id}`} share="morph" default="none">
            <div className="relative mx-auto aspect-[2/3] w-44 overflow-hidden rounded-2xl bg-telon shadow-2xl shadow-black/60 ring-1 ring-white/10 md:mx-0 md:w-64">
              {p.poster_path && <Image src={p.poster_path} alt={`Póster de ${p.title}`} fill priority sizes="(min-width: 768px) 256px, 176px" className="object-cover" />}
            </div>
          </ViewTransition>
          <div className="entrar" style={{ "--i": 1 } as CSSProperties}>
            <h1 className="font-display text-4xl leading-none font-semibold tracking-tight text-balance sm:text-6xl">{p.title}</h1>
            {p.original_title !== p.title && <p className="mt-2 text-gris italic">{p.original_title}</p>}
            {p.tagline && <p className="font-display mt-4 text-lg text-luz-suave italic">“{p.tagline}”</p>}
            <p className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-sm text-gris">
              {datos.map((d, i) => (
                <span key={i} className="after:ml-3 after:text-linea after:content-['·'] last:after:content-none">{d}</span>
              ))}
            </p>
            {p.vote_count > 0 && (
              <div className="mt-6 flex items-center gap-4">
                <Anillo valor={p.vote_average} />
                <span className="text-sm leading-tight text-gris">
                  Nota del público
                  <br />
                  <span className="text-xs">{p.vote_count.toLocaleString("es-CO")} votos en TMDB</span>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-12">
          <section aria-labelledby="sinopsis">
            <h2 id="sinopsis" className="font-display mb-3 text-2xl font-medium">Sinopsis</h2>
            <p className="max-w-prose text-lg leading-relaxed text-papel/85">{p.overview || "Aún no hay sinopsis en español para esta película."}</p>
          </section>
          {video && (
            <section aria-labelledby="trailer">
              <h2 id="trailer" className="font-display mb-4 text-2xl font-medium">Tráiler</h2>
              <Trailer id={video.key} titulo={p.title} />
            </section>
          )}
          {reparto.length > 0 && (
            <section aria-labelledby="reparto">
              <h2 id="reparto" className="font-display mb-4 text-2xl font-medium">Reparto principal</h2>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 md:grid-cols-4">
                {reparto.map((a) => (
                  <li key={`${a.id}-${a.character}`} className="group flex items-center gap-3 rounded-2xl p-1.5 transition duration-300 hover:-translate-y-0.5 hover:bg-sala">
                    <div className="relative size-12 shrink-0 overflow-hidden rounded-full bg-telon ring-2 ring-transparent transition duration-300 group-hover:ring-luz/70">
                      {a.profile_path ? (
                        <Image src={a.profile_path} alt="" fill sizes="48px" className="object-cover grayscale-[35%] transition duration-500 group-hover:scale-110 group-hover:grayscale-0" />
                      ) : (
                        <span className="font-display flex size-full items-center justify-center text-gris">{a.name[0]}</span>
                      )}
                    </div>
                    <div className="min-w-0 text-sm">
                      <p className="truncate font-medium transition-colors group-hover:text-luz-suave">{a.name}</p>
                      <p className="truncate text-gris">{a.character}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
        <aside aria-labelledby="donde" className="lg:pt-1">
          <div className="rounded-3xl border border-linea bg-sala/60 p-6 lg:sticky lg:top-24">
            <h2 id="donde" className="font-display mb-1 text-2xl font-medium">Dónde verla</h2>
            <p className="mb-5 text-sm text-gris">Plataformas disponibles en Colombia</p>
            <Suspense fallback={<div className="esqueleto h-24 rounded-xl" />}>
              <DondeVerDatos id={String(p.id)} />
            </Suspense>
          </div>
        </aside>
      </div>

      <Fila titulo="Si te gustó, mira también" pelis={relacionadas.filter((r) => r.poster_path).slice(0, 18)} />
    </article>
  );
}

async function DondeVerDatos({ id }: { id: string }) {
  return <DondeVer datos={await dondeVer(id)} />;
}

function FichaCargando() {
  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 pt-24 sm:px-6 md:grid-cols-[16rem_1fr] md:items-end md:pt-44" aria-busy="true">
      <div className="esqueleto mx-auto aspect-[2/3] w-44 rounded-2xl md:mx-0 md:w-64" />
      <div className="space-y-4">
        <div className="esqueleto h-12 w-3/4 rounded-lg" />
        <div className="esqueleto h-4 w-1/3 rounded" />
        <div className="esqueleto size-16 rounded-full" />
      </div>
    </div>
  );
}
