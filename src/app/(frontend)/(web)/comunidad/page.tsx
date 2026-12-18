import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { contacto, posts } from "@/lib/data";
import { publicacionesPublicas } from "@/lib/contenido";
import type { PublicacionPublica } from "@/lib/contenido-tipos";
import { slugify } from "@/lib/slug";
import { ButtonLink, Eyebrow, PhotoPlaceholder } from "@/components/ui";
import { CommunityFeed } from "@/components/comunidad/CommunityFeed";

export const metadata: Metadata = {
  title: "Comunidad",
  description: "Consejos de salud visual y auditiva, jornadas y eventos de primera Ópticos en La Rioja.",
};

const reserva: PublicacionPublica[] = posts.map((post) => ({
  titulo: post.titulo,
  slug: slugify(post.titulo),
  categoria: post.categoria,
  resumen: post.meta,
  cuerpo: "",
  href: post.href,
}));

export default function ComunidadPage() {
  return (
    <>
      <section className="mx-auto flex max-w-7xl flex-col gap-6 px-6 pt-14 pb-8">
        <Eyebrow>Comunidad</Eyebrow>
        <h1 className="text-5xl leading-none font-bold md:text-[3.75rem]">Consejos, jornadas y eventos</h1>
        <p className="max-w-2xl text-lg">
          Lo que pasa en nuestros centros de Logroño, Calahorra y Arnedo, y todo lo que te ayuda a cuidar tu vista y tu oído.
        </p>
      </section>

      <Suspense fallback={<ComunidadLista posts={reserva} />}>
        <ComunidadDesdePayload />
      </Suspense>

      <section className="bg-celeste/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-18">
          <div className="flex max-w-2xl flex-col gap-2">
            <h2 className="text-4xl leading-tight font-bold">¿Quieres organizar una jornada con nosotros?</h2>
            <p className="text-lg">Colegios, empresas y asociaciones de La Rioja.</p>
          </div>
          <ButtonLink href={`mailto:${contacto.email}`}>Escríbenos</ButtonLink>
        </div>
      </section>
    </>
  );
}

function ComunidadLista({ posts: lista }: { posts: PublicacionPublica[] }) {
  const destacada = lista[0];
  return (
    <>
      {destacada && (
        <section className="mx-auto max-w-7xl px-6 pb-16">
          <Link href={destacada.href} className="grid overflow-hidden rounded-[2rem] border-2 border-azul text-azul no-underline md:grid-cols-2">
            <PhotoPlaceholder label={destacada.titulo} className="min-h-90 border-0" />
            <div className="flex flex-col justify-center gap-4 bg-azul p-11 text-white">
              <Eyebrow light>{destacada.categoria}</Eyebrow>
              <strong className="text-[2.5rem] leading-tight">{destacada.titulo}</strong>
              {destacada.resumen && <span className="text-lg">{destacada.resumen}</span>}
            </div>
          </Link>
        </section>
      )}
      <CommunityFeed posts={lista} />
    </>
  );
}

async function ComunidadDesdePayload() {
  return <ComunidadLista posts={await publicacionesPublicas()} />;
}
