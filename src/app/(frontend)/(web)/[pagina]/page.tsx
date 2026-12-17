import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { centros, contacto } from "@/lib/data";

/** Páginas de texto (legales y accesibilidad). Contenido pendiente del cliente. */
const paginas: Record<string, { titulo: string; cuerpo: React.ReactNode }> = {
  accesibilidad: {
    titulo: "Declaración de accesibilidad",
    cuerpo: (
      <>
        <p>
          primera Ópticos quiere que su web pueda usarla todo el mundo. Está diseñada siguiendo las pautas WCAG 2.2 nivel AA: contraste
          suficiente, navegación completa con teclado, textos alternativos, formularios etiquetados y control del tamaño de texto (A− / A+).
        </p>
        <p>
          Si encuentras alguna barrera, escríbenos a <a href={`mailto:${contacto.email}`}>{contacto.email}</a> o llámanos al{" "}
          <a href={`tel:${contacto.telefonoPrincipal.tel}`}>{contacto.telefonoPrincipal.telefono}</a>.
        </p>
        <p>La fecha de la última revisión se pondrá antes de publicar.</p>
      </>
    ),
  },
  privacidad: {
    titulo: "Política de privacidad",
    cuerpo: <p>Este texto se cierra con el asesoramiento legal antes de publicar la web. Mientras, los formularios solo sirven para enseñar el borrador y no envían datos.</p>,
  },
  cookies: {
    titulo: "Política de cookies",
    cuerpo: (
      <>
        <p>Esta web guarda en tu navegador una preferencia para recordar si aceptas o rechazas las cookies, y otra si cambias el tamaño del texto con A− / A+.</p>
        <p>
          Si aceptas, medimos las visitas con Google Analytics y con el píxel de Meta. Si rechazas, esas mediciones no se cargan. El mapa de Centros carga los planos de OpenStreetMap al visitar esa página.
        </p>
        <p>
          Puedes borrarlas desde la configuración de tu navegador. Si tienes alguna duda, escríbenos a <a href={`mailto:${contacto.email}`}>{contacto.email}</a>.
        </p>
      </>
    ),
  },
  "aviso-legal": {
    titulo: "Aviso legal",
    cuerpo: (
      <>
        <p>primera Ópticos es el nombre comercial de ALSERSAN S.L., NIF B99420150. Correo: {contacto.email}.</p>
        <ul>
          {centros.map((centro) => (
            <li key={centro.slug}>
              {centro.localidad}. {centro.direccion}. Teléfono {centro.telefono}.
            </li>
          ))}
        </ul>
        <p>El resto de este aviso se cierra con el asesoramiento legal antes de publicar la web.</p>
      </>
    ),
  },
  "bases-sorteo": {
    titulo: "Bases legales del sorteo",
    cuerpo: <p>Las bases se redactan cuando estén cerrados el premio, las fechas y la mecánica. Hasta entonces el formulario del sorteo no envía la participación.</p>,
  },
};

export function generateStaticParams() {
  return Object.keys(paginas).map((pagina) => ({ pagina }));
}

export async function generateMetadata(props: PageProps<"/[pagina]">): Promise<Metadata> {
  const { pagina } = await props.params;
  return { title: paginas[pagina]?.titulo };
}

export default async function TextoPage(props: PageProps<"/[pagina]">) {
  const { pagina } = await props.params;
  const p = paginas[pagina];
  if (!p) notFound();
  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-5 px-6 py-16 text-lg [&_p]:text-gris">
      <h1 className="text-5xl leading-tight font-bold">{p.titulo}</h1>
      {p.cuerpo}
    </article>
  );
}
