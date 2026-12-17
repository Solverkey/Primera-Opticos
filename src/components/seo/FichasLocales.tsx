import { centros, contacto } from "@/lib/data";

/** Fichas de los tres centros para que Google las relacione con las de Business Profile. */
export function FichasLocales() {
  const datos = {
    "@context": "https://schema.org",
    "@graph": centros.map((centro) => ({
      "@type": "Optician",
      name: `primera Ópticos ${centro.localidad}`,
      url: `https://primeraopticoslarioja.es/centros/${centro.slug}`,
      telephone: centro.tel,
      email: centro.email,
      sameAs: contacto.redes.map((red) => red.href),
      address: {
        "@type": "PostalAddress",
        streetAddress: centro.direccion.replace(`, ${centro.cp} ${centro.localidad}`, ""),
        postalCode: centro.cp,
        addressLocality: centro.localidad,
        addressRegion: "La Rioja",
        addressCountry: "ES",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: centro.coords.lat,
        longitude: centro.coords.lng,
      },
    })),
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos) }} />;
}
