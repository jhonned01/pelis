// Loader de next/image para TMDB: `src` es la ruta del archivo (ej. "/abc.jpg").
const ANCHOS = [92, 154, 185, 300, 342, 500, 780, 1280];

export default function imagenTmdb({ src, width }: { src: string; width: number; quality?: number }) {
  if (src.startsWith("http")) return src;
  // Tope w1280: "original" pesa hasta 10 veces más y la portada tardaba en aparecer.
  const ancho = ANCHOS.find((a) => a >= width) ?? 1280;
  return `https://image.tmdb.org/t/p/w${ancho}${src}`;
}
