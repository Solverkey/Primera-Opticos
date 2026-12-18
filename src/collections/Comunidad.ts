import type { CollectionConfig } from "payload";
import { lecturaPublica, soloEquipo } from "./acceso.ts";
import { rellenarSlug } from "./slug.ts";

export const Comunidad: CollectionConfig = {
  slug: "comunidad",
  labels: { singular: "Publicación", plural: "Comunidad" },
  admin: {
    group: "Web",
    useAsTitle: "titulo",
    defaultColumns: ["titulo", "categoria", "updatedAt"],
    description: "Consejos, jornadas y eventos de la página Comunidad.",
  },
  access: {
    read: lecturaPublica,
    create: soloEquipo,
    update: soloEquipo,
    delete: soloEquipo,
  },
  versions: { drafts: true },
  fields: [
    { name: "titulo", type: "text", required: true },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: { position: "sidebar", description: "Se rellena con el título si lo dejas vacío." },
      hooks: { beforeValidate: [rellenarSlug] },
    },
    {
      name: "categoria",
      type: "select",
      required: true,
      options: ["Consejos", "Jornadas", "Eventos", "Club"],
    },
    { name: "resumen", type: "text", label: "Resumen" },
    { name: "cuerpo", type: "textarea", label: "Texto" },
    {
      name: "enlace",
      type: "text",
      label: "Enlace",
      admin: { description: "Si lo rellenas, la tarjeta abre esta dirección. Si no, abre /comunidad/slug." },
    },
  ],
};
