import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import { club } from "@/lib/data";
import { BrandIcon, ButtonLink, Eyebrow } from "@/components/ui";
import { CentroSelect, Check, DemoForm, Field } from "@/components/ui/forms";

export const metadata: Metadata = {
  title: "Club Primera",
  description: "Hazte socio del Club primera Ópticos y disfruta de ventajas en cada visita.",
};

const pasos = [
  ["Hazte socio", "En tienda o con el formulario de esta página."],
  ["Identifícate en cada visita", "Con tu tarjeta o tu teléfono."],
  ["Disfruta de tus ventajas", "La Tarjeta Oro se explica en el centro. Las condiciones aún no están cerradas."],
];

export default function ClubPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-azul text-white">
        <div aria-hidden="true" className="absolute -top-35 -right-35 hidden h-140 w-140 rounded-full border-[70px] border-celeste md:block" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-22 lg:grid-cols-2">
          <div className="flex flex-col gap-5.5">
            <Image src="/brand/club-fondo-oscuro.png" alt="Club primera Ópticos La Rioja" width={230} height={151} priority />
            <h1 className="text-5xl leading-[0.98] font-bold md:text-[4rem]">Ventajas desde tu primera visita.</h1>
            <p className="max-w-lg text-xl">Hazte socio del Club Primera en cualquiera de nuestros centros o aquí mismo, en un minuto.</p>
            <ButtonLink href="#alta" variant="light" className="self-start">
              Más información
            </ButtonLink>
          </div>
          <div className="flex flex-col items-center">
            <div role="img" aria-label="Tarjeta Club Primera" className="flex aspect-[1.586] w-95 max-w-full flex-col justify-between rounded-[1.375rem] bg-white p-6 text-azul shadow-[0_20px_40px_rgba(0,0,0,0.25)]">
              <Image src="/brand/club-fondo-blanco.png" alt="" width={130} height={85} />
              <div className="flex items-end justify-between">
                <strong className="text-[1.375rem]">Club Primera</strong>
                <span className="text-lg font-bold">Nº 0000 0000</span>
              </div>
            </div>
            {/* El oro solo se usa en la Tarjeta Oro (guía §2) */}
            <div role="img" aria-label="Tarjeta Oro del Club Primera" className="-mt-28 flex aspect-[1.586] w-85 max-w-[90%] flex-col justify-end self-end rounded-[1.375rem] bg-oro p-6 text-azul shadow-[0_20px_40px_rgba(0,0,0,0.25)]">
              <strong className="text-[1.75rem] leading-none">Tarjeta Oro</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-9 px-6 py-22">
        <div className="flex flex-col gap-2">
          <Eyebrow>Tus ventajas</Eyebrow>
          <h2 className="text-4xl font-bold md:text-[2.75rem]">Ser socio tiene premio</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {club.ventajas.map((v) => (
            <div key={v.titulo} className="flex flex-col gap-3.5 rounded-3xl bg-hielo p-7">
              <BrandIcon name={v.icono} />
              <strong className="text-[1.375rem] leading-tight">{v.titulo}</strong>
              <span className="text-gris">{v.texto}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pb-4">
        <div className="flex flex-col gap-2">
          <Eyebrow>Garantías</Eyebrow>
          <h2 className="text-[2rem] leading-tight font-bold sm:text-4xl">Lo que cubre el Club</h2>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {club.garantias.map((g) => (
            <li key={g.titulo} className="flex flex-col gap-2 rounded-3xl border border-linea p-6">
              <strong className="text-xl leading-tight">{g.titulo}</strong>
              <span className="text-gris">{g.texto}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-hielo">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-22 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <Eyebrow>Cómo funciona</Eyebrow>
            <h2 className="text-4xl font-bold md:text-[2.75rem]">Tres pasos, ningún papeleo</h2>
            <ol className="flex flex-col gap-4.5">
              {pasos.map(([t, d], i) => (
                <li key={t} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-azul text-xl font-bold text-white">{i + 1}</span>
                  <span>
                    <strong className="block text-xl">{t}</strong>
                    <span className="text-gris">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div id="alta" className="scroll-mt-6 rounded-[1.75rem] bg-white p-8">
            <DemoForm
              label="Alta en el Club Primera"
              className="flex flex-col gap-4"
              success={
                <>
                  <h2 className="text-[1.75rem] font-bold">Así quedará el alta</h2>
                  <p className="text-gris">En este borrador el formulario no envía el alta ni el email.</p>
                </>
              }
            >
              <h2 className="text-[1.75rem] font-bold">Hazte socio</h2>
              <div className="grid gap-3.5 sm:grid-cols-2">
                <Field name="nombre" label="Nombre y apellidos" autoComplete="name" />
                <Field name="telefono" label="Teléfono" type="tel" autoComplete="tel" />
                <Field name="email" label="Email" type="email" autoComplete="email" />
                <CentroSelect />
              </div>
              <Check name="comunicaciones">Quiero recibir las ventajas y sorteos del Club por email</Check>
              <Check name="privacidad" required>
                He leído y acepto la <Link href="/privacidad">política de privacidad</Link>
              </Check>
              <button type="submit" className="min-h-13 cursor-pointer self-start rounded-full bg-azul px-7 font-bold text-white hover:bg-azul-hover">
                Enviar
              </button>
            </DemoForm>
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-3xl flex-col gap-4 px-6 py-22">
        <h2 className="mb-2 text-4xl font-bold">Preguntas frecuentes</h2>
        {club.faq.map((f) => (
          <details key={f.q} className="border-b border-linea py-4">
            <summary className="min-h-8 cursor-pointer text-xl font-bold">{f.q}</summary>
            <p className="mt-2.5 text-gris">{f.a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
