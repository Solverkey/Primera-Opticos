import type { CollectionConfig } from "payload";
import { lecturaPublica, soloEquipo } from "./acceso.ts";
import { rellenarSlug } from "./slug.ts";

export const Marcas: CollectionConfig = {
  slug: "marcas",
  labels: { singular: "Marca", plural: "Marcas" },
  admin: {
    group: "Web",
    useAsTitle: "nombre",
    defaultColumns: ["nombre", "updatedAt"],
    description: "Cada marca abre su ficha en /marcas/nombre.",
  },
  access: {
    read: lecturaPublica,
    create: soloEquipo,
    update: soloEquipo,
    delete: soloEquipo,
  },
  versions: { drafts: true },
  fields: [
    { name: "nombre", type: "text", required: true },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: { position: "sidebar", description: "Se rellena con el nombre si lo dejas vacío." },
      hooks: { beforeValidate: [rellenarSlug] },
    },
    {
      name: "texto",
      type: "textarea",
      label: "Texto de la ficha",
      admin: { description: "Lo que se lee al entrar en la marca. Si está vacío, la ficha solo dice que está en los tres centros." },
    },
  ],
};
