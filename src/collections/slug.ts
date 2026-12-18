import type { FieldHook } from "payload";
import { slugify } from "../lib/slug.ts";

/** Si el slug está vacío, sale del nombre o del título. */
export const rellenarSlug: FieldHook = ({ value, siblingData }) => {
  if (typeof value === "string" && value.trim()) return slugify(value);
  const origen = siblingData?.nombre ?? siblingData?.titulo;
  if (typeof origen === "string" && origen.trim()) return slugify(origen);
  return value;
};
