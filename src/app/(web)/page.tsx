import Image from "next/image";
import Link from "next/link";
import { centros, posts, servicios } from "@/lib/data";
import { ArrowIcon, ButtonLink, Eyebrow, EyeIcon, PhotoPlaceholder, Pill, SectionTitle } from "@/components/ui";
import { QuickBooking } from "@/components/home/QuickBooking";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div aria-hidden="true" className="absolute -top-30 -right-45 hidden h-180 w-180 rounded-full bg-celeste lg:block" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pt-20 pb-24 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <Pill className="text-sm tracking-[0.1em]">CALAHORRA · ARNEDO · LOGROÑO</Pill>
            <h1 className="text-5xl leading-[0.98] font-bold tracking-tight md:text-[4.25rem]">
              Mira la vida
              <br />
              en primera fila.
            </h1>
            <p className="max-w-lg text-xl text-gris">
              Revisiones completas, gafas y lentillas a tu medida y un equipo cercano en tres centros de La Rioja.
            </p>
            <QuickBooking />
          </div>
          <div className="relative">
            <Image
              src="/img/fachada.jpg"
              alt="Fachada de primera Ópticos: óptica y audiología"
              width={1672}
              height={941}
              priority
              sizes="(min-width: 1024px) 600px, 100vw"
              className="aspect-[4/5] max-h-145 w-full rounded-[2rem] object-cover"
            />
            <div className="absolute -top-6 -left-4 h-28 w-28 rounded-full bg-white p-1.5 shadow-[0_10px_30px_rgba(0,75,135,0.18)] md:-top-9 md:-left-9 md:h-33 md:w-33">
              <Image src="/brand/cuno-1996-301.svg" alt="Desde 1996, primera Ópticos" width={132} height={132} className="h-full w-full" />
            </div>
            <div className="absolute bottom-8 left-4 flex items-center gap-3.5 rounded-2xl bg-white px-5 py-4 shadow-[0_10px_30px_rgba(0,75,135,0.18)] md:-left-6">
              <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full bg-azul">
                <span className="h-3.5 w-3.5 rounded-full bg-celeste" />
              </span>
              <span>
                <strong className="block">Club Primera</strong>
                <Link href="/club" className="text-[0.9375rem]">
                  Más información
                </Link>
              </span>
            </div>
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
