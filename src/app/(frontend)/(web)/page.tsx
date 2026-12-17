import Image from "next/image";
import Link from "next/link";
import { centros, equipo, lonasMarca, posts, preguntas, servicios } from "@/lib/data";
import { ArrowIcon, BrandIcon, ButtonLink, Eyebrow, PhotoPlaceholder, Pill, SectionTitle } from "@/components/ui";
import { BrandLona } from "@/components/home/BrandLona";
import { QuickBooking } from "@/components/home/QuickBooking";

/** Cada línea es un trozo de la frase, de grande a pequeño, para que se lea. */
const FILAS: ({ texto: string; tamano: string; cifra: string } | { raya: "celeste" | "azul" })[] = [
  { texto: "MIRA", tamano: "text-[3.25rem] sm:text-[5rem] md:text-[8rem]", cifra: "0.1" },
  { texto: "LA VIDA", tamano: "text-[2rem] sm:text-[2.75rem] md:text-[4.75rem]", cifra: "0.2" },
  { raya: "celeste" },
  { texto: "EN PRIMERA", tamano: "text-[1.6rem] md:text-[2.35rem]", cifra: "0.4" },
  { raya: "azul" },
  { texto: "FILA", tamano: "text-[1.15rem] md:text-[1.4rem]", cifra: "0.7" },
];

/** Una fila de relleno, debajo de la frase, con el logo. */
const RELLENO = { n: 8, alto: "0.8rem", cifra: "1" };

function EyeChart() {
  return (
    <span aria-hidden="true" className="inline-grid max-w-full grid-cols-[minmax(0,min(78vw,34rem))_auto] items-center gap-x-3 gap-y-1 font-bold text-azul sm:gap-x-4 md:gap-x-8 md:gap-y-2">
      {FILAS.map((fila) => {
        if ("raya" in fila) {
          return (
            <span key={fila.raya} className="contents">
              <span className={`my-2 h-1.5 ${fila.raya === "celeste" ? "bg-celeste" : "bg-azul"}`} />
              <span />
            </span>
          );
        }
        return (
          <span key={fila.texto} className="contents">
            <span className={`flex items-center justify-center leading-none ${fila.tamano}`} style={{ gap: "0.55em" }}>
              {fila.texto.split(" ").map((palabra) => (
                <span key={palabra} className="inline-flex" style={{ gap: "0.18em" }}>
                  {palabra.split("").map((letra, i) => (
                    <span key={`${palabra}-${i}`}>{letra}</span>
                  ))}
                </span>
              ))}
            </span>
            <span className="text-lg font-bold text-gris tabular-nums">{fila.cifra}</span>
          </span>
        );
      })}
      <span className="contents">
        <span className="flex items-center justify-center" style={{ gap: "0.35em" }}>
          {Array.from({ length: RELLENO.n }, (_, i) => (
            <Image key={i} src="/brand/po.png" alt="" width={121} height={100} className="w-auto" style={{ height: RELLENO.alto }} />
          ))}
        </span>
        <span className="text-lg font-bold text-gris tabular-nums">{RELLENO.cifra}</span>
      </span>
    </span>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-6 pt-14">
          <h1 className="w-fit">
            <span className="sr-only">Mira la vida en primera fila.</span>
            <EyeChart />
          </h1>
          <p className="max-w-lg text-center text-xl">
            Óptica y audiología en Logroño, Calahorra y Arnedo. Revisión, gafas y lentillas, con cita.
          </p>
        </div>
        <div className="mx-auto w-full max-w-7xl px-6 pt-10 pb-16">
          <div className="relative">
            <Image
              src="/brand/cuno-1996-301.svg"
              alt="Desde 1996, primera Ópticos"
              width={132}
              height={132}
              priority
              className="absolute -top-10 right-2 z-10 h-20 w-20 rounded-full bg-white md:-top-14 md:right-6 md:h-24 md:w-24"
            />
            <QuickBooking />
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-3">
              <Eyebrow>Desde 1996</Eyebrow>
              <h2 className="max-w-3xl text-[2rem] leading-tight font-bold sm:text-4xl">Primeros en salud visual y auditiva</h2>
            </div>
            <Link href="/servicios" className="shrink-0 font-bold">
              Más información
            </Link>
          </div>
          <ul className="grid gap-x-10 gap-y-8 md:grid-cols-3">
            <li className="flex flex-col gap-3">
              <span className="text-4xl font-bold">1996</span>
              <p className="text-lg">
                Abrimos el primero de los tres centros. Hoy estamos en Arnedo, en Calahorra y en el C.C. Parque Rioja de Logroño.
              </p>
            </li>
            <li className="flex flex-col gap-3">
              <span className="text-4xl font-bold">24.000</span>
              <p className="text-lg">
                Personas que confían la vista y el oído al equipo. La graduación, las lentes y la audición se miran en persona.
              </p>
            </li>
            <li className="flex flex-col gap-3">
              <span className="text-4xl font-bold">3.000</span>
              <p className="text-lg">
                Monturas de sol y graduado, el surtido más amplio de La Rioja, y lentes de contacto adaptadas a cada caso.
              </p>
            </li>
          </ul>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="scroll-mt-4 bg-celeste/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-24">
          <SectionTitle eyebrow="Servicios" title="Todo para tu vista y tu oído" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {servicios.map((s) => (
              <article key={s.slug} className="flex min-h-60 flex-col gap-3.5 rounded-3xl bg-white p-7 text-azul">
                <BrandIcon name={s.icono} />
                <Link href={`/servicios/${s.slug}`} className="text-[1.375rem] leading-tight font-bold no-underline">
                  {s.nombre}
                </Link>
                <p>{s.descripcion}</p>
                <Link href={`/pide-cita?servicio=${s.slug}`} className="mt-auto flex items-center gap-2 font-bold no-underline">
                  Pide cita <ArrowIcon />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Marcas */}
      <section id="marcas" aria-label="Marcas con las que trabajamos" className="scroll-mt-4 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 pt-16 pb-10">
          <SectionTitle
            eyebrow="Marcas"
            title="Las gafas que buscas, en el centro"
            action={<ButtonLink href="/marcas">Más información</ButtonLink>}
          />
          <p className="max-w-2xl text-lg">
            Más de 3.000 monturas de sol y graduado, el surtido más amplio de La Rioja.
          </p>
        </div>
        <BrandLona lonas={lonasMarca} />
      </section>

      {/* Equipo */}
      <section id="equipo" className="scroll-mt-4 bg-celeste/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-24">
          <SectionTitle eyebrow="Equipo" title="Profesionales en los tres centros" />
          <p className="max-w-2xl text-lg">
            Más de 24.000 personas confían en el equipo de ópticos-optometristas y audiología. Formación continua, trato personal, y la red solidaria Ruta de la Luz.
          </p>
          <ul className="grid gap-5 md:grid-cols-3">
            {equipo.map((area) => (
              <li key={area.titulo} className="flex flex-col gap-3 rounded-3xl bg-white p-7">
                <BrandIcon name={area.icono} />
                <h3 className="text-[1.375rem] leading-tight font-bold">{area.titulo}</h3>
                <p>{area.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Centros */}
      <section className="bg-azul text-white">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 py-24 lg:grid-cols-2">
          <div className="flex flex-col gap-5">
            <Eyebrow light>Nuestros centros</Eyebrow>
            <h2 className="text-4xl leading-tight font-bold md:text-[2.75rem]">Tres centros en La Rioja. Siempre hay una Primera cerca.</h2>
            <p className="text-lg">Ven a vernos o llámanos: te atendemos en persona y sin prisas.</p>
            <ButtonLink href="/centros" variant="light" className="self-start">
              Ven a vernos
            </ButtonLink>
          </div>
          <ul className="flex flex-col gap-3">
            {centros.map((c) => (
              <li key={c.slug} className="flex flex-wrap items-center justify-between gap-3.5 rounded-2xl bg-white px-6 py-5 text-azul">
                <div className="flex items-center gap-4">
                  <span aria-hidden="true" className="flex h-12 w-12 flex-none items-center justify-center rounded-full border-3 border-celeste">
                    <span className="h-3 w-3 rounded-full bg-azul" />
                  </span>
                  <div className="flex flex-col">
                    <Link href={`/centros/${c.slug}`} className="text-xl font-bold no-underline">
                      {c.nombreCorto}
                    </Link>
                    <span>{c.direccion}</span>
                    <a href={`tel:${c.tel}`} className="font-bold">
                      {c.telefono}
                    </a>
                  </div>
                </div>
                <ButtonLink href={`/pide-cita?centro=${c.slug}`} className="min-h-11 px-4.5">
                  Pide cita
                </ButtonLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Club + Sorteo */}
      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-24 lg:grid-cols-2">
        <div className="relative flex flex-col gap-5 overflow-hidden rounded-[2rem] bg-azul p-7 text-white sm:p-11">
          <div aria-hidden="true" className="absolute -right-15 -bottom-15 h-55 w-55 rounded-full border-[28px] border-celeste" />
          <Image src="/brand/club-fondo-oscuro.png" alt="Club primera Ópticos La Rioja" width={170} height={112} className="relative" />
          <h2 className="relative max-w-md text-4xl leading-tight font-bold">Hazte socio gratis y disfruta de ventajas en cada visita</h2>
          <ul className="relative flex max-w-md list-disc flex-col gap-2 pl-5 text-[1.0625rem]">
            <li>Alta gratis, en tienda o desde la web</li>
            <li>Válido en Logroño, Calahorra y Arnedo</li>
            <li>Sorteos exclusivos para socios</li>
          </ul>
          <ButtonLink href="/club" variant="light" className="relative self-start">
            Más información
          </ButtonLink>
        </div>
        <div className="flex flex-col gap-5 rounded-[2rem] bg-celeste/10 p-7 sm:p-11">
          <Eyebrow>Sorteos</Eyebrow>
          <h2 className="text-4xl leading-tight font-bold">Sorteos para los socios del Club</h2>
          <p className="text-[1.0625rem]">El premio y las fechas se confirman con el equipo antes de publicar.</p>
          <div className="mt-auto flex flex-wrap items-center gap-4">
            <ButtonLink href="/sorteos">Más información</ButtonLink>
            <Link href="/sorteos#bases" className="font-bold">
              Bases legales
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-6 px-6 pb-16 sm:pb-20">
        <h2 className="text-[2rem] leading-tight font-bold sm:text-4xl">Preguntas frecuentes</h2>
        <div className="grid md:grid-cols-2 md:gap-x-12">
          {preguntas.map((f) => (
            <details key={f.q} className="border-b border-linea py-4">
              <summary className="min-h-8 cursor-pointer text-lg font-bold sm:text-xl">{f.q}</summary>
              <p className="mt-2.5">{f.a}</p>
            </details>
          ))}
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: preguntas.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            }),
          }}
        />
      </section>

      {/* Comunidad */}
      <section className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pb-24">
        <SectionTitle
          eyebrow="Comunidad"
          title="Consejos, jornadas y eventos"
          action={
            <Link href="/comunidad" className="font-bold">
              Más información
            </Link>
          }
        />
        <div className="grid gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <Link key={p.titulo} href={p.href} className="flex flex-col gap-3 text-azul no-underline">
              <PhotoPlaceholder label={p.imagenAlt} className="aspect-[16/10] rounded-3xl" />
              <Pill className="text-sm">{p.categoria}</Pill>
              <span className="text-[1.375rem] leading-snug font-bold">{p.titulo}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
