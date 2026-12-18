import type { MetadataRoute } from "next";
import { centros, servicios } from "@/lib/data";
import { marcasPublicas } from "@/lib/contenido";

const BASE = "https://primeraopticoslarioja.es";

/** Las landings ocultas (/l/…) no se incluyen a propósito. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const marcas = await marcasPublicas();
  const rutas = [
    "",
    "/centros",
    ...centros.map((centro) => `/centros/${centro.slug}`),
    "/servicios",
    ...servicios.map((servicio) => `/servicios/${servicio.slug}`),
    "/marcas",
    ...marcas.map((marca) => `/marcas/${marca.slug}`),
    "/equipo",
    "/pide-cita",
    "/club",
    "/sorteos",
    "/comunidad",
    "/accesibilidad",
  ];
  return rutas.map((p) => ({ url: `${BASE}${p}` }));
}
