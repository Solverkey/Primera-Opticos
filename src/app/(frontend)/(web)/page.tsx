import Image from "next/image";
import Link from "next/link";
import { centros, equipo, marcas, posts, servicios } from "@/lib/data";
import { ArrowIcon, ButtonLink, Eyebrow, EyeIcon, PhotoPlaceholder, Pill, SectionTitle } from "@/components/ui";
import { BrandMarquee } from "@/components/home/BrandMarquee";
import { QuickBooking } from "@/components/home/QuickBooking";

/** Una sola vez, de grande a pequeño: 1+2+3+4+6+7 = 23 letras de la frase. */
const FILAS: ({ letras: number; tamano: string; cifra: string } | { raya: "celeste" | "azul" })[] = [
  { letras: 1, tamano: "text-[9rem] md:text-[13rem]", cifra: "0.1" },
  { letras: 2, tamano: "text-[5.5rem] md:text-[7.5rem]", cifra: "0.2" },
  { letras: 3, tamano: "text-[3.75rem] md:text-[5.25rem]", cifra: "0.3" },
  { raya: "celeste" },
  { letras: 4, tamano: "text-[2.75rem] md:text-[3.75rem]", cifra: "0.4" },
  { letras: 6, tamano: "text-[1.85rem] md:text-[2.5rem]", cifra: "0.6" },
  { raya: "azul" },
  { letras: 7, tamano: "text-[1.5rem] md:text-[2rem]", cifra: "0.7" },
];

/** Una fila de relleno, debajo de la frase, con el logo. */
const RELLENO = { n: 8, alto: "1.15rem", cifra: "1" };

function EyeChart() {
  const letras = "MIRALAVIDAENPRIMERAFILA".split("");
  let cursor = 0;

  return (
    <span aria-hidden="true" className="inline-grid grid-cols-[min(78vw,30rem)_auto] items-center gap-x-4 gap-y-1 font-bold text-azul md:gap-x-8 md:gap-y-2">
      {FILAS.map((fila, indice) => {
        if ("raya" in fila) {
          return (
            <span key={fila.raya} className="contents">
              <span className={`my-2 h-1.5 ${fila.raya === "celeste" ? "bg-celeste" : "bg-azul"}`} />
              <span />
            </span>
          );
        }
        const trozo = letras.slice(cursor, cursor + fila.letras);
        cursor += fila.letras;
        return (
          <span key={indice} className="contents">
            <span className={`flex items-center justify-center leading-none ${fila.tamano}`} style={{ gap: "0.28em" }}>
              {trozo.map((letra, i) => (
                <span key={i}>{letra}</span>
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
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-6 pt-14 pb-20">
          <h1 className="relative w-fit">
            <span className="sr-only">Mira la vida en primera fila.</span>
            <EyeChart />
            <Image
              src="/brand/cuno-1996-301.svg"
              alt="Desde 1996, primera Ópticos"
              width={132}
              height={132}
              priority
              className="absolute top-4 left-0 h-20 w-20 -translate-x-[85%] bg-white md:top-6 md:h-32 md:w-32 md:-translate-x-[108%]"
            />
          </h1>
          <p className="max-w-lg text-center text-xl text-gris">
            Revisiones completas, gafas y lentillas a tu medida y un equipo cercano en tres centros de La Rioja.
          </p>
          <div className="w-full">
            <QuickBooking />
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="scroll-mt-4 bg-hielo">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-24">
          <SectionTitle eyebrow="Servicios" title="Todo para tu vista y tu oído" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {servicios.map((s) => (
              <Link
                key={s.slug}
                href={`/pide-cita?servicio=${s.slug}`}
                className="flex min-h-60 flex-col gap-3.5 rounded-3xl bg-white p-7 text-azul no-underline"
              >
                <EyeIcon />
                <span className="text-[1.375rem] leading-tight font-bold">{s.nombre}</span>
                <span className="text-gris">{s.descripcion}</span>
                <span className="mt-auto flex items-center gap-2 font-bold">
                  Pide cita <ArrowIcon />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Marcas */}
      <section id="marcas" aria-label="Marcas con las que trabajamos" className="scroll-mt-4 border-y border-linea bg-white py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6">
          <SectionTitle eyebrow="Marcas" title="Las gafas que buscas, en el centro" />
          <p className="max-w-2xl text-lg text-gris">
            Más de 3.000 monturas de sol y graduado, el surtido más amplio de La Rioja.
          </p>
        </div>
        <div className="mt-8 text-azul">
          <BrandMarquee marcas={marcas} />
        </div>
      </section>

      {/* Equipo */}
      <section id="equipo" className="scroll-mt-4 bg-hielo">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-24">
          <SectionTitle eyebrow="Equipo" title="Profesionales en los tres centros" />
          <p className="max-w-2xl text-lg text-gris">
            Más de 24.000 personas confían en el equipo de ópticos-optometristas y audiología. Formación continua y un trato personal, sin prisas.
          </p>
          <ul className="grid gap-5 md:grid-cols-3">
            {equipo.map((area) => (
              <li key={area.titulo} className="flex flex-col gap-3 rounded-3xl bg-white p-7">
                <EyeIcon />
                <h3 className="text-[1.375rem] leading-tight font-bold">{area.titulo}</h3>
                <p className="text-gris">{area.texto}</p>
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
                    <span className="text-xl font-bold">{c.nombreCorto}</span>
                    <span className="text-gris">{c.direccion}</span>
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
        <div className="relative flex flex-col gap-5 overflow-hidden rounded-[2rem] bg-azul p-11 text-white">
          <div aria-hidden="true" className="absolute -right-15 -bottom-15 h-55 w-55 rounded-full border-[28px] border-celeste" />
          <Image src="/brand/club-fondo-oscuro.png" alt="Club primera Ópticos La Rioja" width={170} height={112} className="relative" />
          <h2 className="relative max-w-md text-4xl leading-tight font-bold">Hazte socio gratis y disfruta de ventajas en cada visita</h2>
          <ul className="relative flex max-w-md list-disc flex-col gap-2 pl-5 text-[1.0625rem]">
            <li>[VENTAJA 1]</li>
            <li>[VENTAJA 2]</li>
            <li>Sorteos exclusivos para socios</li>
          </ul>
          <ButtonLink href="/club" variant="light" className="relative self-start">
            Más información
          </ButtonLink>
        </div>
        <div className="flex flex-col gap-5 rounded-[2rem] bg-hielo p-11">
          <Eyebrow>Sorteo del mes</Eyebrow>
          <h2 className="text-4xl leading-tight font-bold">Participa y llévate [PREMIO]</h2>
          <Pill>
            Hasta el <strong>[DÍA] de [MES]</strong>
          </Pill>
          <p className="text-[1.0625rem] text-gris">Consulta las bases antes de participar.</p>
          <div className="mt-auto flex flex-wrap items-center gap-4">
            <ButtonLink href="/sorteos">Más información</ButtonLink>
            <Link href="/sorteos#bases" className="font-bold">
              Bases legales
            </Link>
          </div>
        </div>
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
            <Link key={p.titulo} href="/comunidad" className="flex flex-col gap-3 text-azul no-underline">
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
