import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { marcas as marcasEstaticas } from "@/lib/data";
import { marcaPublica, marcasPublicas } from "@/lib/contenido";
import { slugify } from "@/lib/slug";
import { ButtonLink, Eyebrow } from "@/components/ui";

export async function generateStaticParams() {
  const lista = await marcasPublicas();
  return lista.map((marca) => ({ marca: marca.slug }));
}

export async function generateMetadata(props: PageProps<"/marcas/[marca]">): Promise<Metadata> {
  const { marca: slug } = await props.params;
  const marca = await marcaPublica(slug);
  if (!marca) return { title: "Marcas" };
  return {
    title: `${marca.nombre} en La Rioja`,
    description: `Monturas de ${marca.nombre} en los centros de primera Ópticos en Logroño, Calahorra y Arnedo.`,
    alternates: { canonical: `/marcas/${marca.slug}` },
  };
}

export default function MarcaPage(props: PageProps<"/marcas/[marca]">) {
  return (
    <Suspense>
      <MarcaFicha {...props} />
    </Suspense>
  );
}

async function MarcaFicha(props: PageProps<"/marcas/[marca]">) {
  const { marca: slug } = await props.params;
  const marca = (await marcaPublica(slug)) ?? marcasEstaticas.map((nombre) => ({ nombre, slug: slugify(nombre), texto: "" })).find((item) => item.slug === slug);
  if (!marca) notFound();

  return (
    <article className="mx-auto flex max-w-7xl flex-col gap-6 px-6 pt-12 pb-24">
      <p>
        <Link href="/marcas" className="font-bold">
          Marcas
        </Link>
      </p>
      <Eyebrow>En los tres centros</Eyebrow>
      <h1 className="text-[2.25rem] leading-tight font-bold sm:text-5xl md:text-[3.25rem]">{marca.nombre}</h1>
      <p className="max-w-2xl text-lg">{marca.texto || `Monturas de ${marca.nombre} en Logroño, Calahorra y Arnedo.`}</p>
      <ButtonLink href="/pide-cita" className="self-start">
        Pide cita
      </ButtonLink>
    </article>
  );
}
