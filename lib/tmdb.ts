import "server-only";
import { cacheLife } from "next/cache";

const BASE = "https://api.themoviedb.org/3";

export type Pelicula = {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids?: number[];
};

export type Detalle = Pelicula & {
  runtime: number | null;
  tagline: string;
  genres: { id: number; name: string }[];
  credits: { cast: { id: number; name: string; character: string; profile_path: string | null }[] };
  videos: { results: { key: string; site: string; type: string; official: boolean; name: string; iso_639_1: string }[] };
  recommendations: { results: Pelicula[] };
  similar: { results: Pelicula[] };
};

export type Proveedor = { provider_id: number; provider_name: string; logo_path: string };
export type Proveedores = {
  link?: string;
  flatrate?: Proveedor[];
  rent?: Proveedor[];
  buy?: Proveedor[];
  ads?: Proveedor[];
  free?: Proveedor[];
};

async function pedir<T>(ruta: string, params: Record<string, string> = {}): Promise<T | null> {
  const clave = process.env.TMDB_API_KEY ?? process.env.API_KEY; // API_KEY: nombre usado en el proyecto viejo de Vercel
  if (!clave) throw new Error("Falta TMDB_API_KEY");
  const url = new URL(BASE + ruta);
  url.search = new URLSearchParams({ api_key: clave, language: "es-CO", ...params }).toString();
  const res = await fetch(url);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`TMDB ${res.status} en ${ruta}`);
  return res.json() as Promise<T>;
}

const conImagen = (ps: Pelicula[]) => ps.filter((p) => p.poster_path);

export async function lista(ruta: string, params: Record<string, string> = {}) {
  "use cache";
  cacheLife("hours");
  const datos = await pedir<{ results: Pelicula[] }>(ruta, params);
  return conImagen(datos?.results ?? []);
}

export const enCartelera = () => lista("/movie/now_playing", { region: "CO" });
export const tendencias = () => lista("/trending/movie/week");
export const mejorValoradas = () => lista("/movie/top_rated", { region: "CO" });
export const porGenero = (genero: number) =>
  lista("/discover/movie", {
    with_genres: String(genero),
    sort_by: "popularity.desc",
    "vote_count.gte": "200",
    watch_region: "CO",
  });

export async function buscar(q: string) {
  "use cache";
  cacheLife("hours");
  const datos = await pedir<{ results: Pelicula[]; total_results: number }>("/search/movie", {
    query: q,
    region: "CO",
    include_adult: "false",
  });
  return { resultados: conImagen(datos?.results ?? []), total: datos?.total_results ?? 0 };
}

export async function detalle(id: string) {
  "use cache";
  cacheLife("hours");
  if (!/^\d+$/.test(id)) return null;
  const peli = await pedir<Detalle>(`/movie/${id}`, {
    append_to_response: "credits,videos,recommendations,similar",
    include_video_language: "es,en",
  });
  if (!peli) return null;
  // Algunas fichas no tienen sinopsis en es-CO: probar con el español latino general.
  if (!peli.overview) {
    const mx = await pedir<Pelicula>(`/movie/${id}`, { language: "es-MX" });
    if (mx?.overview) peli.overview = mx.overview;
    if (mx?.title && peli.title === peli.original_title) peli.title = mx.title;
  }
  return peli;
}

export async function dondeVer(id: string) {
  "use cache";
  cacheLife("hours");
  const datos = await pedir<{ results: Record<string, Proveedores> }>(`/movie/${id}/watch/providers`);
  return datos?.results?.CO ?? null;
}

export function trailer(p: Detalle) {
  const vids = p.videos.results.filter((v) => v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser"));
  const puntaje = (v: (typeof vids)[number]) =>
    (v.iso_639_1 === "es" ? 4 : 0) + (v.type === "Trailer" ? 2 : 0) + (v.official ? 1 : 0);
  return vids.sort((a, b) => puntaje(b) - puntaje(a))[0] ?? null;
}

export const anio = (fecha?: string) => (fecha ? fecha.slice(0, 4) : "");
export const nota = (n: number) => (n ? n.toFixed(1).replace(".", ",") : "—");
export function duracion(min: number | null) {
  if (!min) return "";
  const h = Math.floor(min / 60);
  return h ? `${h} h ${min % 60} min` : `${min} min`;
}

export const GENEROS = [
  { id: 28, nombre: "Acción" },
  { id: 35, nombre: "Comedia" },
  { id: 16, nombre: "Animación" },
  { id: 27, nombre: "Terror" },
  { id: 878, nombre: "Ciencia ficción" },
];
