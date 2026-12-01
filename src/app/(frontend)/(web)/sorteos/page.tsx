import type { Metadata } from "next";
import Link from "next/link";
import { sorteo } from "@/lib/data";
import { Eyebrow, PhotoPlaceholder, Pill } from "@/components/ui";
import { CentroSelect, Check, DemoForm, Field } from "@/components/ui/forms";

export const metadata: Metadata = {
  title: "Sorteos",
  description: "Participa en el sorteo del mes de primera Ópticos.",
};

export default function SorteosPage() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-start gap-10 px-6 pt-14 pb-22 lg:grid-cols-2">
        <div className="relative">
          <PhotoPlaceholder label="Foto premio · territorio Estilo" className="aspect-square rounded-[2rem]" />
          <div className="absolute right-6 bottom-6 left-6 rounded-2xl bg-azul px-5.5 py-4.5 text-white">
            <strong className="block text-[1.375rem]">{sorteo.premio}</strong>
            <span>
              Valorado en <strong>{sorteo.valor} €</strong>
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <Eyebrow>Sorteo de {sorteo.mes}</Eyebrow>
          <h1 className="text-5xl leading-none font-bold md:text-[3.5rem]">Participa y llévate {sorteo.premio}</h1>
          <Pill>Hasta el {sorteo.hasta}</Pill>
          <p className="text-lg text-gris">Rellena el formulario y ya estás dentro. Anunciamos el resultado en Comunidad y en nuestros centros.</p>
          <DemoForm
            label="Participar en el sorteo"
            className="flex flex-col gap-3.5 rounded-3xl border-2 border-azul p-6"
            success={
              <div className="rounded-3xl border-2 border-azul p-6">
                <h2 className="text-2xl font-bold">Ya estás participando</h2>
                <p className="text-gris">Te avisaremos por email si eres quien gana.</p>
              </div>
            }
          >
            <div className="grid gap-3.5 sm:grid-cols-2">
              <Field name="nombre" label="Nombre y apellidos" autoComplete="name" />
              <Field name="telefono" label="Teléfono" type="tel" autoComplete="tel" />
              <Field name="email" label="Email" type="email" autoComplete="email" />
              <CentroSelect />
            </div>
            <Check name="bases" required>
              Acepto las <a href="#bases">bases legales</a> del sorteo
            </Check>
            <Check name="privacidad" required>
              He leído y acepto la <Link href="/privacidad">política de privacidad</Link>
            </Check>
            <button type="submit" className="min-h-13 cursor-pointer self-start rounded-full bg-azul px-7 font-bold text-white hover:bg-azul-hover">
              Enviar
            </button>
          </DemoForm>
        </div>
      </section>

      <section id="bases" className="scroll-mt-6 bg-hielo">
        <div className="mx-auto flex max-w-3xl flex-col gap-3 px-6 py-16">
          <h2 className="text-[2rem] font-bold">Bases legales</h2>
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-gris">
            <li>Promotor: [RAZÓN SOCIAL], [CIF].</li>
            <li>
              Periodo de participación: del <strong>[FECHA INICIO]</strong> al <strong>[FECHA FIN]</strong>.
            </li>
            <li>Ámbito: centros de Logroño (C.C. Parque Rioja), Calahorra y Arnedo.</li>
            <li>Mecánica, premio y comunicación del ganador: [CONDICIONES].</li>
          </ul>
          <Link href="/bases-sorteo" className="font-bold">
            Más información
          </Link>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-22">
        <div className="flex flex-col gap-2">
          <Eyebrow>Sorteos anteriores</Eyebrow>
          <h2 className="text-4xl font-bold md:text-[2.75rem]">Ya tienen su premio</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {sorteo.anteriores.map((s, i) => (
            <article key={i} className="flex flex-col gap-3">
              <PhotoPlaceholder label="Foto · territorio Vida" className="aspect-[4/3] rounded-3xl" />
              <Pill className="text-sm">{s.cuando}</Pill>
              <strong className="text-[1.375rem]">{s.premio}</strong>
              <span className="text-gris">Ganador/a: {s.ganador}</span>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
