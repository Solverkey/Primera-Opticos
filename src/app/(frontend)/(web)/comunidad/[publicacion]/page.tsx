import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { posts } from "@/lib/data";
import { publicacionPublica } from "@/lib/contenido";
import { slugify } from "@/lib/slug";
import { ButtonLink, Eyebrow } from "@/components/ui";

export function generateStaticParams() {
  return posts.map((post) => ({ publicacion: slugify(post.titulo) }));
}

export async function generateMetadata(props: PageProps<"/comunidad/[publicacion]">): Promise<Metadata> {
  const { publicacion: slug } = await props.params;
  const post = posts.find((item) => slugify(item.titulo) === slug);
  if (!post) return { title: "Comunidad" };
  return {
    title: post.titulo,
    description: post.meta || `${post.titulo}. Comunidad de primera Ópticos en La Rioja.`,
    alternates: { canonical: `/comunidad/${slug}` },
  };
}

export default function PublicacionPage(props: PageProps<"/comunidad/[publicacion]">) {
  return (
    <Suspense>
      <PublicacionFicha {...props} />
    </Suspense>
  );
}

async function PublicacionFicha(props: PageProps<"/comunidad/[publicacion]">) {
  const { publicacion: slug } = await props.params;
  const post = await publicacionPublica(slug);
  if (!post) notFound();
  const parrafos = post.cuerpo.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

  return (
    <article className="mx-auto flex max-w-7xl flex-col gap-6 px-6 pt-12 pb-24">
      <p>
        <Link href="/comunidad" className="font-bold">
          Comunidad
        </Link>
      </p>
      <Eyebrow>{post.categoria}</Eyebrow>
      <h1 className="max-w-4xl text-[2.25rem] leading-tight font-bold sm:text-5xl">{post.titulo}</h1>
      {post.resumen && <p className="max-w-2xl text-lg">{post.resumen}</p>}
      {parrafos.map((parrafo) => (
        <p key={parrafo} className="max-w-2xl text-lg">
          {parrafo}
        </p>
      ))}
      {post.href.startsWith("/") && post.href !== `/comunidad/${post.slug}` && (
        <ButtonLink href={post.href} className="self-start">
          Más información
        </ButtonLink>
      )}
    </article>
  );
}
