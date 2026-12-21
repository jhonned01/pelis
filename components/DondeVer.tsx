import Image from "next/image";
import type { CSSProperties } from "react";
import type { Proveedor, Proveedores } from "@/lib/tmdb";

const GRUPOS: { clave: keyof Proveedores; nombre: string }[] = [
  { clave: "flatrate", nombre: "Incluida en suscripción" },
  { clave: "free", nombre: "Gratis" },
  { clave: "ads", nombre: "Gratis con anuncios" },
  { clave: "rent", nombre: "Alquiler" },
  { clave: "buy", nombre: "Compra" },
];

export default function DondeVer({ datos }: { datos: Proveedores | null }) {
  const grupos = GRUPOS.map((g) => ({ ...g, lista: (datos?.[g.clave] as Proveedor[] | undefined) ?? [] })).filter(
    (g) => g.lista.length,
  );
  if (!grupos.length) {
    return (
      <p className="rounded-2xl border border-dashed border-linea p-5 text-sm text-gris">
        Por ahora no aparece en plataformas de streaming en Colombia. Si está en cartelera, búscala en tu cine más cercano.
      </p>
    );
  }
  let n = 0;
  return (
    <div className="space-y-5">
      {grupos.map((g) => (
        <div key={g.clave}>
          <h3 className="mb-2.5 text-xs font-semibold tracking-wider text-gris uppercase">{g.nombre}</h3>
          <ul className="flex flex-wrap gap-2.5">
            {g.lista.map((p) => (
              <li
                key={p.provider_id}
                style={{ "--i": n++ } as CSSProperties}
                className="entrar flex items-center gap-2 rounded-full border border-linea bg-sala py-1 pr-3.5 pl-1 text-sm transition duration-300 hover:-translate-y-0.5 hover:border-luz/60 hover:bg-telon"
              >
                <Image src={p.logo_path} alt="" width={28} height={28} className="size-7 rounded-full" />
                {p.provider_name}
              </li>
            ))}
          </ul>
        </div>
      ))}
      {datos?.link && (
        <a href={datos.link} target="_blank" rel="noopener" className="inline-block text-sm text-luz-suave underline underline-offset-4 hover:text-luz">
          Ver enlaces en TMDB →
        </a>
      )}
    </div>
  );
}
