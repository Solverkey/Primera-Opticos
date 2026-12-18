import type { CollectionConfig } from "payload";
import { lecturaPublica, soloEquipo } from "./acceso.ts";
import { rellenarSlug } from "./slug.ts";

export const Sorteos: CollectionConfig = {
  slug: "sorteos",
  labels: { singular: "Sorteo", plural: "Sorteos" },
  admin: {
    group: "Web",
    useAsTitle: "titulo",
    defaultColumns: ["titulo", "activo", "updatedAt"],
    description: "El sorteo marcado como activo es el que sale en la página. El premio y las fechas se escriben aquí cuando estén cerrados.",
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
    { name: "premio", type: "text", label: "Premio" },
    { name: "hasta", type: "text", label: "Fecha límite" },
    { name: "bases", type: "textarea", label: "Bases" },
    { name: "ganador", type: "text", label: "Ganador" },
    {
      name: "activo",
      type: "checkbox",
      label: "Sorteo en la página",
      defaultValue: false,
      admin: { position: "sidebar", description: "Solo uno debe estar marcado. Es el que se enseña en /sorteos." },
    },
  ],
};
