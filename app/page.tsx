import { Suspense } from "react";
import Destacado from "@/components/Destacado";
import Fila, { FilaCargando } from "@/components/Fila";
import { enCartelera, GENEROS, mejorValoradas, porGenero, tendencias } from "@/lib/tmdb";

export default async function Inicio() {
  const cartelera = await enCartelera();
  const destacado = cartelera.find((p) => p.backdrop_path && p.overview) ?? cartelera[0];
  return (
    <>
      {destacado && <Destacado p={destacado} />}
      <Fila id="cartelera" numero="01" titulo="En cartelera" nota="Lo que está en las salas de Colombia" pelis={cartelera} />
      <Fila id="tendencias" numero="02" titulo="Tendencias de la semana" pelis={await tendencias()} />
      <Fila id="mejor-valoradas" numero="03" titulo="Mejor valoradas" nota="Las de mejor nota de todos los tiempos" pelis={await mejorValoradas()} />
      <div id="generos" className="scroll-mt-20">
        {GENEROS.map((g) => (
          <Suspense key={g.id} fallback={<FilaCargando titulo={g.nombre} />}>
            <FilaGenero id={g.id} nombre={g.nombre} />
          </Suspense>
        ))}
      </div>
    </>
  );
}

async function FilaGenero({ id, nombre }: { id: number; nombre: string }) {
  return <Fila titulo={nombre} pelis={await porGenero(id)} />;
}
