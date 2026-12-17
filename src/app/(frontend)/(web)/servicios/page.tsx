import type { Metadata } from "next";
import Link from "next/link";
import { servicios } from "@/lib/data";
import { ArrowIcon, BrandIcon, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Óptica, lentillas y audiología",
  description:
    "Revisión visual, gafas graduadas, gafas de sol, lentes de contacto, control de miopía infantil y audiología en Logroño, Calahorra y Arnedo.",
  alternates: { canonical: "/servicios" },
};

export default function ServiciosPage() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 pt-12 pb-24">
      <div className="grid items-end gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-3">
          <Eyebrow>Servicios</Eyebrow>
          <h1 className="text-[2.25rem] leading-tight font-bold sm:text-5xl md:text-[3.25rem]">Óptica y audiología en La Rioja</h1>
        </div>
        <p className="text-lg text-gris">
          primera Ópticos cuida la vista y el oído en el mismo centro. La cita se pide en Logroño, en el C.C. Parque Rioja, en Calahorra o en Arnedo.
        </p>
      </div>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {servicios.map((s) => (
          <li key={s.slug}>
            <Link href={`/servicios/${s.slug}`} className="flex min-h-60 flex-col gap-3.5 rounded-3xl bg-hielo p-7 text-azul no-underline">
              <BrandIcon name={s.icono} />
              <span className="text-[1.375rem] leading-tight font-bold">{s.nombre}</span>
              <span className="text-gris">{s.descripcion}</span>
              <span className="mt-auto flex items-center gap-2 font-bold">
                Más información <ArrowIcon />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
