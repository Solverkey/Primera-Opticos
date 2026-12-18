import { cache } from "react";
import { connection } from "next/server";
import { getPayload } from "payload";
import config from "@payload-config";
import { marcas as marcasEstaticas, posts as postsEstaticos } from "@/lib/data";
import { slugify } from "@/lib/slug";
import type { MarcaPublica, PublicacionPublica, SorteoPublico } from "@/lib/contenido-tipos";

export type { MarcaPublica, PublicacionPublica, SorteoPublico };

const categorias = new Set(["Consejos", "Jornadas", "Eventos", "Club"]);

function esCategoria(value: string): value is PublicacionPublica["categoria"] {
  return categorias.has(value);
}

function marcasDeReserva(): MarcaPublica[] {
  return marcasEstaticas.map((nombre) => ({ nombre, slug: slugify(nombre), texto: "" }));
}

function publicacionesDeReserva(): PublicacionPublica[] {
  return postsEstaticos.map((post) => ({
    titulo: post.titulo,
    slug: slugify(post.titulo),
    categoria: post.categoria,
    resumen: post.meta,
    cuerpo: "",
    href: post.href,
  }));
}

async function cms() {
  return getPayload({ config });
}

export const marcasPublicas = cache(async (): Promise<MarcaPublica[]> => {
  // Payload usa Date.now(). Con Cache Components eso no puede ocurrir en el prerender.
  await connection();
  try {
    const payload = await cms();
    const { docs } = await payload.find({ collection: "marcas", limit: 200, pagination: false });
    if (docs.length === 0) return marcasDeReserva();
    return docs
      .map((doc) => ({
        nombre: doc.nombre,
        slug: doc.slug,
        texto: doc.texto ?? "",
      }))
      .sort((a, b) => a.nombre.localeCompare(b.nombre, "es", { sensitivity: "base" }));
  } catch {
    return marcasDeReserva();
  }
});

export const marcaPublica = cache(async (slug: string): Promise<MarcaPublica | null> => {
  const lista = await marcasPublicas();
  return lista.find((marca) => marca.slug === slug) ?? null;
});

export const publicacionesPublicas = cache(async (): Promise<PublicacionPublica[]> => {
  await connection();
  try {
    const payload = await cms();
    const { docs } = await payload.find({ collection: "comunidad", limit: 100, sort: "-createdAt", pagination: false });
    if (docs.length === 0) return publicacionesDeReserva();
    return docs.flatMap((doc) => {
      if (!esCategoria(doc.categoria)) return [];
      return [
        {
          titulo: doc.titulo,
          slug: doc.slug,
          categoria: doc.categoria,
          resumen: doc.resumen ?? "",
          cuerpo: doc.cuerpo ?? "",
          href: doc.enlace?.trim() || `/comunidad/${doc.slug}`,
        },
      ];
    });
  } catch {
    return publicacionesDeReserva();
  }
});

export const publicacionPublica = cache(async (slug: string): Promise<PublicacionPublica | null> => {
  const lista = await publicacionesPublicas();
  return lista.find((post) => post.slug === slug) ?? null;
});

export const sorteosPublicos = cache(async (): Promise<{ actual: SorteoPublico | null; anteriores: SorteoPublico[] }> => {
  await connection();
  try {
    const payload = await cms();
    const { docs } = await payload.find({ collection: "sorteos", limit: 50, sort: "-createdAt", pagination: false });
    const lista = docs.map((doc) => ({
      titulo: doc.titulo,
      premio: doc.premio ?? "",
      hasta: doc.hasta ?? "",
      bases: doc.bases ?? "",
      ganador: doc.ganador ?? "",
      activo: Boolean(doc.activo),
    }));
    const actual = lista.find((sorteo) => sorteo.activo) ?? null;
    const anteriores = lista.filter((sorteo) => sorteo.ganador && sorteo !== actual);
    return { actual, anteriores };
  } catch {
    return { actual: null, anteriores: [] };
  }
});
