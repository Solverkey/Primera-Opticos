import type { Metadata } from "next";
import { lonasMarca, marcas } from "@/lib/data";
import { BrandLona } from "@/components/home/BrandLona";
import { ButtonLink, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Marcas de gafas en La Rioja",
  description:
    "Más de 3.000 monturas de sol y graduado en Logroño, Calahorra y Arnedo: Ray-Ban, Gucci, Tous, Oakley, Tom Ford y el resto del surtido.",
  alternates: { canonical: "/marcas" },
};

export default function MarcasPage() {
  return (
    <>
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 pt-12 pb-12">
        <Eyebrow>Marcas</Eyebrow>
        <h1 className="text-[2.25rem] leading-tight font-bold sm:text-5xl md:text-[3.25rem]">Las gafas que buscas, en el centro</h1>
        <p className="max-w-3xl text-lg text-gris">
          Más de 3.000 monturas de sol y graduado, el surtido más amplio de La Rioja. El modelo se elige en Logroño, Calahorra o Arnedo.
        </p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Creativo", "Montura media o grande, con la forma y el color que te apetezca."],
            ["Sofisticado", "Elegante. Una maxigafa negra da el toque sobre lo básico."],
            ["Ejecutivo", "Metal ligero, titanio o montura al aire, en negro, blanco o neutro."],
            ["Práctico", "Formas sencillas y colores neutros, para cualquier momento."],
            ["Tendencia", "El diseño de la temporada, pastel o negro, también en la varilla."],
          ].map(([titulo, texto]) => (
            <li key={titulo} className="flex flex-col gap-1 rounded-3xl bg-hielo p-6">
              <strong className="text-xl">{titulo}</strong>
              <span className="text-gris">{texto}</span>
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          {marcas.map((marca) => (
            <li key={marca} className="font-bold">
              {marca}
            </li>
          ))}
        </ul>
        <ButtonLink href="/pide-cita" className="self-start">
          Pide cita
        </ButtonLink>
      </div>
      <BrandLona lonas={lonasMarca} />
      <div className="h-16" />
    </>
  );
}
