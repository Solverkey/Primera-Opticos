import type { MetadataRoute } from "next";

const BASE = "https://primeraopticoslarioja.es";

/** Las landings ocultas (/l/…) no se incluyen a propósito. */
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/centros", "/pide-cita", "/club", "/sorteos", "/comunidad", "/accesibilidad"].map((p) => ({ url: `${BASE}${p}` }));
}
