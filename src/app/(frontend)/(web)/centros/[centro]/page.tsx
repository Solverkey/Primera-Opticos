import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { centros, servicios } from "@/lib/data";
import { ButtonLink, Eyebrow } from "@/components/ui";

export function generateStaticParams() {
  return centros.map((centro) => ({ centro: centro.slug }));
}

export async function generateMetadata(props: PageProps<"/centros/[centro]">): Promise<Metadata> {
  const { centro: slug } = await props.params;
  const centro = centros.find((c) => c.slug === slug);
  if (!centro) return { title: "Centros" };
  return {
    title: `Óptica en ${centro.localidad}`,
    description: `primera Ópticos en ${centro.direccion}. Óptica, lentillas y audiología. Teléfono ${centro.telefono}.`,
    alternates: { canonical: `/centros/${centro.slug}` },
  };
}

export default function CentroPage(props: PageProps<"/centros/[centro]">) {
  return (
    <Suspense>
      <CentroFicha {...props} />
    </Suspense>
  );
}

async function CentroFicha(props: PageProps<"/centros/[centro]">) {
  const { centro: slug } = await props.params;
  const centro = centros.find((c) => c.slug === slug);
  if (!centro) notFound();

  return (
    <article className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pt-12 pb-24">
      <p className="text-gris">
        <Link href="/centros" className="font-bold">
          Centros
        </Link>
      </p>
      <Eyebrow>La Rioja</Eyebrow>
      <h1 className="text-[2.25rem] leading-tight font-bold sm:text-5xl md:text-[3.25rem]">Óptica en {centro.localidad}</h1>
      <div className="grid items-start gap-8 lg:grid-cols-2">
      <p className="text-lg text-gris">{centro.presentacion}</p>
      <dl className="grid gap-4 text-lg sm:grid-cols-2">
        <div>
          <dt className="text-sm font-bold tracking-[0.12em] uppercase text-azul">Dirección</dt>
          <dd>{centro.direccion}</dd>
        </div>
        <div>
          <dt className="text-sm font-bold tracking-[0.12em] uppercase text-azul">Teléfono</dt>
          <dd>
            <a href={`tel:${centro.tel}`} className="font-bold">
              {centro.telefono}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-sm font-bold tracking-[0.12em] uppercase text-azul">Correo</dt>
          <dd>
            <a href={`mailto:${centro.email}`} className="font-bold">
              {centro.email}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-sm font-bold tracking-[0.12em] uppercase text-azul">Horario</dt>
          <dd className="text-gris">{centro.horario}</dd>
        </div>
      </dl>
      </div>
      <h2 className="text-[1.75rem] leading-tight font-bold sm:text-3xl">Servicios en este centro</h2>
      <ul className="grid gap-3 text-lg sm:grid-cols-2 lg:grid-cols-3">
        {servicios.map((servicio) => (
          <li key={servicio.slug}>
            <Link href={`/servicios/${servicio.slug}`} className="font-bold">
              {servicio.nombre}
            </Link>
            <span className="text-gris">. {servicio.descripcion}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-4">
        <ButtonLink href={`/pide-cita?centro=${centro.slug}`}>Pide cita</ButtonLink>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`primera Ópticos ${centro.direccion}`)}`}
          className="font-bold"
          target="_blank"
          rel="noopener"
        >
          Ven a vernos
        </a>
      </div>
    </article>
  );
}
