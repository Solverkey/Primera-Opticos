"use client";

import Link from "next/link";
import { useState } from "react";
import type { PublicacionPublica } from "@/lib/contenido-tipos";
import { PhotoPlaceholder, Pill } from "@/components/ui";

const CATS = ["Todo", "Consejos", "Jornadas", "Eventos", "Club"] as const;

export function CommunityFeed({ posts }: { posts: PublicacionPublica[] }) {
  const [cat, setCat] = useState<(typeof CATS)[number]>("Todo");
  const list = cat === "Todo" ? posts : posts.filter((p) => p.categoria === cat);

  return (
    <section className="mx-auto flex max-w-7xl flex-col gap-7 px-6 pb-22" aria-labelledby="publicaciones">
      <h2 id="publicaciones" className="sr-only">
        Publicaciones
      </h2>
      <div role="group" aria-label="Filtrar publicaciones" className="flex flex-wrap gap-2">
        {CATS.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={`min-h-11 cursor-pointer rounded-full border-2 border-azul px-4.5 font-bold ${cat === c ? "bg-azul text-white" : "bg-white text-azul"}`}
          >
            {c}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {list.length} publicaciones
      </p>
      {list.length === 0 && <p className="text-gris">Todavía no hay publicaciones en esta categoría.</p>}
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <Link key={p.titulo} href={p.href} className="flex flex-col gap-3 text-azul no-underline">
            <PhotoPlaceholder label={p.titulo} className="aspect-[16/10] rounded-3xl" />
            <Pill className="text-sm">{p.categoria}</Pill>
            <strong className="text-[1.375rem] leading-snug">{p.titulo}</strong>
            {p.resumen && <span>{p.resumen}</span>}
          </Link>
        ))}
      </div>
    </section>
  );
}
