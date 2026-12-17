import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { centros, servicios } from "@/lib/data";
import { BrandIcon, ButtonLink, Eyebrow } from "@/components/ui";

export function generateStaticParams() {
  return servicios.map((servicio) => ({ servicio: servicio.slug }));
}

export async function generateMetadata(props: PageProps<"/servicios/[servicio]">): Promise<Metadata> {
  const { servicio: slug } = await props.params;
  const servicio = servicios.find((s) => s.slug === slug);
  if (!servicio) return { title: "Servicios" };
  return {
    title: `${servicio.nombre} en La Rioja`,
    description: `${servicio.descripcion} En Logroño, Calahorra y Arnedo.`,
    alternates: { canonical: `/servicios/${servicio.slug}` },
  };
}

export default function ServicioPage(props: PageProps<"/servicios/[servicio]">) {
  return (
    <Suspense>
      <ServicioFicha {...props} />
    </Suspense>
  );
}

async function ServicioFicha(props: PageProps<"/servicios/[servicio]">) {
  const { servicio: slug } = await props.params;
  const servicio = servicios.find((s) => s.slug === slug);
  if (!servicio) notFound();

  const datos = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: servicio.nombre,
    description: servicio.cuerpo.join(" "),
    serviceType: servicio.nombre,
    areaServed: { "@type": "AdministrativeArea", name: "La Rioja" },
    provider: {
      "@type": "Optician",
      name: "primera Ópticos",
      url: "https://primeraopticoslarioja.es",
    },
    url: `https://primeraopticoslarioja.es/servicios/${servicio.slug}`,
  };

  return (
    <article className="mx-auto grid max-w-7xl items-start gap-8 px-6 pt-12 pb-24 lg:grid-cols-2 lg:gap-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos) }} />
      <div className="flex flex-col gap-6">
        <p className="text-gris">
          <Link href="/servicios" className="font-bold">
            Servicios
          </Link>
        </p>
        <Eyebrow>La Rioja</Eyebrow>
        <h1 className="text-[2.25rem] leading-tight font-bold sm:text-5xl md:text-[3.25rem]">{servicio.nombre}</h1>
        <BrandIcon name={servicio.icono} />
        <p className="text-lg text-gris">
          Centros:{" "}
          {centros.map((centro, i) => (
            <span key={centro.slug}>
              {i > 0 && " · "}
              <Link href={`/centros/${centro.slug}`} className="font-bold">
                {centro.localidad}
              </Link>
            </span>
          ))}
          .
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <ButtonLink href={`/pide-cita?servicio=${servicio.slug}`}>Pide cita</ButtonLink>
          <Link href="/centros" className="font-bold">
            Ven a vernos
          </Link>
        </div>
      </div>
      <div className="flex flex-col gap-8">
        {servicio.cuerpo.map((parrafo) => (
          <p key={parrafo} className="text-lg text-gris">
            {parrafo}
          </p>
        ))}
        {servicio.apartados?.map((apartado) => (
          <section key={apartado.id} id={apartado.id} className="flex scroll-mt-6 flex-col gap-2">
            <h2 className="text-2xl leading-tight font-bold">{apartado.titulo}</h2>
            <p className="text-lg text-gris">{apartado.texto}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
