import Destacados from "@/components/Destacados";
import Fila from "@/components/Fila";
import { anio, enCartelera, GENEROS, mejorValoradas, nota, porGenero, tendencias, type Pelicula } from "@/lib/tmdb";

/** Quita las películas que ya salieron en filas anteriores: más variedad y nombres únicos para las View Transitions. */
function sinRepetir(vistas: Set<number>, pelis: Pelicula[]) {
  const nuevas = pelis.filter((p) => !vistas.has(p.id));
  nuevas.forEach((p) => vistas.add(p.id));
  return nuevas;
}

export default async function Inicio() {
  const [cartelera, tend, mejores, ...generos] = await Promise.all([
    enCartelera(),
    tendencias(),
    mejorValoradas(),
    ...GENEROS.map((g) => porGenero(g.id)),
  ]);
  const diapos = cartelera
    .filter((p) => p.backdrop_path && p.overview)
    .slice(0, 5)
    .map((p) => ({ id: p.id, titulo: p.title, fondo: p.backdrop_path!, sinopsis: p.overview, anio: anio(p.release_date), nota: nota(p.vote_average) }));
  const vistas = new Set<number>();
  return (
    <>
      {diapos.length > 0 && <Destacados diapos={diapos} />}
      <Fila id="cartelera" numero="01" titulo="En cartelera" nota="Lo que está en las salas de Colombia" pelis={sinRepetir(vistas, cartelera)} />
      <Fila id="tendencias" numero="02" titulo="Tendencias de la semana" pelis={sinRepetir(vistas, tend)} />
      <Fila id="mejor-valoradas" numero="03" titulo="Mejor valoradas" nota="Las de mejor nota de todos los tiempos" pelis={sinRepetir(vistas, mejores)} />
      <div id="generos" className="scroll-mt-20">
        {GENEROS.map((g, i) => (
          <Fila key={g.id} numero={String(i + 4).padStart(2, "0")} titulo={g.nombre} pelis={sinRepetir(vistas, generos[i])} />
        ))}
      </div>
    </>
  );
}

