import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { marcas as marcasEstaticas } from "@/lib/data";
import { marcasPublicas } from "@/lib/contenido";
import type { MarcaPublica } from "@/lib/contenido-tipos";
import { slugify } from "@/lib/slug";
import { ButtonLink, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Marcas de gafas en La Rioja",
  description:
    "Más de 3.000 monturas de sol y graduado en Logroño, Calahorra y Arnedo: Ray-Ban, Gucci, Tous, Oakley, Tom Ford y el resto del surtido.",
  alternates: { canonical: "/marcas" },
};

const reserva: MarcaPublica[] = marcasEstaticas.map((nombre) => ({ nombre, slug: slugify(nombre), texto: "" }));

export default function MarcasPage() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 pt-12 pb-24">
      <div className="flex flex-col gap-4">
        <Eyebrow>Marcas</Eyebrow>
        <h1 className="text-[2.25rem] leading-tight font-bold sm:text-5xl md:text-[3.25rem]">Las gafas que buscas, en el centro</h1>
        <p className="max-w-3xl text-lg">
          Más de 3.000 monturas de sol y graduado, el surtido más amplio de La Rioja. El modelo se elige en Logroño, Calahorra o Arnedo.
        </p>
      </div>
      <Suspense fallback={<RejillaMarcas marcas={reserva} />}>
        <RejillaDesdePayload />
      </Suspense>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          ["Creativo", "Montura media o grande, con la forma y el color que te apetezca."],
          ["Sofisticado", "Elegante. Una maxigafa negra da el toque sobre lo básico."],
          ["Ejecutivo", "Metal ligero, titanio o montura al aire, en negro, blanco o neutro."],
          ["Práctico", "Formas sencillas y colores neutros, para cualquier momento."],
          ["Tendencia", "El diseño de la temporada, pastel o negro, también en la varilla."],
        ].map(([titulo, texto]) => (
          <li key={titulo} className="flex flex-col gap-1 rounded-3xl bg-celeste/10 p-6">
            <strong className="text-xl">{titulo}</strong>
            <span>{texto}</span>
          </li>
        ))}
      </ul>
      <ButtonLink href="/pide-cita" className="self-start">
        Pide cita
      </ButtonLink>
    </div>
  );
}

function RejillaMarcas({ marcas }: { marcas: MarcaPublica[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {marcas.map((marca) => (
        <li key={marca.slug} className="flex">
          <Link
            href={`/marcas/${marca.slug}`}
            className="flex h-full min-h-28 w-full items-center justify-center rounded-3xl border-2 border-azul px-6 py-5 text-center text-xl font-bold no-underline hover:bg-celeste/10"
          >
            {marca.nombre}
          </Link>
        </li>
      ))}
    </ul>
  );
}

async function RejillaDesdePayload() {
  return <RejillaMarcas marcas={await marcasPublicas()} />;
}
