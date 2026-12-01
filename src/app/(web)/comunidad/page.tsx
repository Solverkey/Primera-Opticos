import type { Metadata } from "next";
import Link from "next/link";
import { contacto } from "@/lib/data";
import { ButtonLink, Eyebrow, PhotoPlaceholder } from "@/components/ui";
import { CommunityFeed } from "@/components/comunidad/CommunityFeed";

export const metadata: Metadata = {
  title: "Comunidad",
  description: "Consejos de salud visual y auditiva, jornadas y eventos de primera Ópticos en La Rioja.",
};

export default function ComunidadPage() {
  return (
    <>
      <section className="mx-auto flex max-w-7xl flex-col gap-6 px-6 pt-14 pb-8">
        <Eyebrow>Comunidad</Eyebrow>
        <h1 className="text-5xl leading-none font-bold md:text-[3.75rem]">Consejos, jornadas y eventos</h1>
        <p className="max-w-2xl text-lg text-gris">
          Lo que pasa en nuestros centros de Logroño, Calahorra y Arnedo, y todo lo que te ayuda a cuidar tu vista y tu oído.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16">
        <Link href="#" className="grid overflow-hidden rounded-[2rem] border border-linea text-azul no-underline md:grid-cols-2">
          <PhotoPlaceholder label="Foto · jornada en tienda" className="min-h-90 border-0" />
          <div className="flex flex-col justify-center gap-4 bg-azul p-11 text-white">
            <Eyebrow light>Destacado</Eyebrow>
            <strong className="text-[2.5rem] leading-tight">[NOMBRE DE LA JORNADA]</strong>
            <span className="text-lg">
              <strong>[DÍA] de [MES]</strong> · [CENTRO] · [HORARIO]
            </span>
            <span className="inline-flex min-h-12 items-center self-start rounded-full bg-white px-6 font-bold text-azul">Más información</span>
          </div>
        </Link>
      </section>

      <CommunityFeed />

      <section className="bg-hielo">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-18">
          <div className="flex max-w-2xl flex-col gap-2">
            <h2 className="text-4xl leading-tight font-bold">¿Quieres organizar una jornada con nosotros?</h2>
            <p className="text-lg text-gris">Colegios, empresas y asociaciones de La Rioja.</p>
          </div>
          <ButtonLink href={`mailto:${contacto.email}`}>Escríbenos</ButtonLink>
        </div>
      </section>
    </>
  );
}
