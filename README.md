# Butaca

Qué ver hoy en Colombia: cartelera de cine, tendencias, mejor valoradas y, en cada película,
tráiler, reparto y **dónde verla en Colombia** (suscripción, alquiler o compra).

Hecho por [John Delgado](https://jhonned01.dev).

## Tecnología

- Next.js 16 (App Router, Cache Components, Partial Prerendering) + TypeScript
- Tailwind CSS 4
- Datos de [TMDB](https://www.themoviedb.org/) consultados solo desde el servidor y cacheados por horas
- Plataformas por país: JustWatch (vía TMDB)

## Correr en local

```bash
cp .env.example .env.local   # y poner la clave de TMDB
npm install
npm run dev
```

Variables:

| Variable | Para qué |
|---|---|
| `TMDB_API_KEY` | Clave v3 de la API de TMDB |
| `SITIO_URL` | URL pública (para metadatos Open Graph), ej. `https://butaca.vercel.app` |

Este producto usa la API de TMDB pero no está avalado ni certificado por TMDB.
