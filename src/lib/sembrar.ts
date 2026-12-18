import type { Payload } from "payload";
import { marcas, posts } from "./data.ts";
import { slugify } from "./slug.ts";

/** Carga las marcas y las publicaciones que ya están en la web, solo si la colección está vacía. */
export async function sembrar(payload: Payload) {
  const marcasHechas = await payload.count({ collection: "marcas" });
  if (marcasHechas.totalDocs === 0) {
    for (const nombre of marcas) {
      await payload.create({
        collection: "marcas",
        draft: false,
        data: { nombre, slug: slugify(nombre) },
      });
    }
  }

  const publicaciones = await payload.count({ collection: "comunidad" });
  if (publicaciones.totalDocs === 0) {
    for (const post of posts) {
      await payload.create({
        collection: "comunidad",
        draft: false,
        data: {
          titulo: post.titulo,
          slug: slugify(post.titulo),
          categoria: post.categoria,
          resumen: post.meta,
          enlace: post.href,
        },
      });
    }
  }
}
