import type { MetadataRoute } from "next";
import { centros, servicios } from "@/lib/data";

const BASE = "https://primeraopticoslarioja.es";

/** Las landings ocultas (/l/…) no se incluyen a propósito. */
export default function sitemap(): MetadataRoute.Sitemap {
  const rutas = [
    "",
    "/centros",
    ...centros.map((centro) => `/centros/${centro.slug}`),
    "/servicios",
    ...servicios.map((servicio) => `/servicios/${servicio.slug}`),
    "/marcas",
    "/pide-cita",
    "/club",
    "/sorteos",
    "/comunidad",
    "/accesibilidad",
  ];
  return rutas.map((p) => ({ url: `${BASE}${p}` }));
}
