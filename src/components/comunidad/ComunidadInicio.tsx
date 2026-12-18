import Link from "next/link";
import { publicacionesPublicas } from "@/lib/contenido";
import { PhotoPlaceholder, Pill, SectionTitle } from "@/components/ui";

export function ComunidadInicio({ posts }: { posts: { titulo: string; href: string; categoria: string }[] }) {
  return (
    <section className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pb-24">
      <SectionTitle
        eyebrow="Comunidad"
        title="Consejos, jornadas y eventos"
        action={
          <Link href="/comunidad" className="font-bold">
            Más información
          </Link>
        }
      />
      <div className="grid gap-6 md:grid-cols-3">
        {posts.map((p) => (
          <Link key={p.titulo} href={p.href} className="flex flex-col gap-3 text-azul no-underline">
            <PhotoPlaceholder label={p.titulo} className="aspect-[16/10] rounded-3xl" />
            <Pill className="text-sm">{p.categoria}</Pill>
            <span className="text-[1.375rem] leading-snug font-bold">{p.titulo}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export async function ComunidadDesdePayload() {
  const posts = (await publicacionesPublicas()).slice(0, 3);
  return <ComunidadInicio posts={posts} />;
}
