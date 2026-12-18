import type { Metadata } from "next";
import Image from "next/image";
import { equipo, miembros } from "@/lib/data";
import { BrandIcon, ButtonLink, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Equipo de óptica y audiología",
  description:
    "Ópticos-optometristas y audiología de primera Ópticos en Logroño, Calahorra y Arnedo. Formación continua y trato personal desde 1996.",
  alternates: { canonical: "/equipo" },
};

export default function EquipoPage() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-14 px-6 pt-12 pb-24">
      <div className="flex flex-col gap-4">
        <Eyebrow>Equipo</Eyebrow>
        <h1 className="max-w-4xl text-[2.25rem] leading-tight font-bold sm:text-5xl md:text-[3.25rem]">
          Profesionales en los tres centros
        </h1>
        <p className="max-w-2xl text-lg">
          Más de 24.000 personas confían en el equipo de ópticos-optometristas y audiología. Formación continua, trato personal, y la red solidaria Ruta de la Luz.
        </p>
      </div>

      {miembros.length > 0 && (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {miembros.map((persona) => (
            <li key={persona.nombre} className="flex flex-col gap-4 rounded-3xl border-2 border-azul bg-white p-5">
              {persona.foto ? (
                <Image
                  src={persona.foto}
                  alt=""
                  width={800}
                  height={1000}
                  className="aspect-[4/5] w-full rounded-2xl object-cover"
                />
              ) : (
                <span className="flex aspect-[4/5] w-full items-center justify-center rounded-2xl bg-celeste/10 text-sm font-bold">
                  Foto
                </span>
              )}
              <div className="flex flex-col gap-1">
                <h2 className="text-[1.375rem] leading-tight font-bold">{persona.nombre}</h2>
                <p className="font-bold">{persona.oficio}</p>
                <p>{persona.centro}</p>
                {persona.texto && <p className="pt-2">{persona.texto}</p>}
              </div>
            </li>
          ))}
        </ul>
      )}

      <ul className="grid gap-5 md:grid-cols-3">
        {equipo.map((area) => (
          <li key={area.titulo} className="flex flex-col gap-3 rounded-3xl bg-celeste/10 p-7">
            <BrandIcon name={area.icono} />
            <h2 className="text-[1.375rem] leading-tight font-bold">{area.titulo}</h2>
            <p>{area.texto}</p>
          </li>
        ))}
      </ul>

      <ButtonLink href="/pide-cita" className="self-start">
        Pide cita
      </ButtonLink>
    </div>
  );
}
