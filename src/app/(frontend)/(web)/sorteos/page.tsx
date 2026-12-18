import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { sorteosPublicos } from "@/lib/contenido";
import type { SorteoPublico } from "@/lib/contenido-tipos";
import { PhotoPlaceholder } from "@/components/ui";
import { CentroSelect, Check, DemoForm, Field } from "@/components/ui/forms";

export const metadata: Metadata = {
  title: "Sorteos",
  description: "Participa en el sorteo del mes de primera Ópticos.",
};

export default function SorteosPage() {
  return (
    <Suspense fallback={<SorteosVista actual={null} anteriores={[]} />}>
      <SorteosDesdePayload />
    </Suspense>
  );
}

async function SorteosDesdePayload() {
  const { actual, anteriores } = await sorteosPublicos();
  return <SorteosVista actual={actual} anteriores={anteriores} />;
}

function SorteosVista({ actual, anteriores }: { actual: SorteoPublico | null; anteriores: SorteoPublico[] }) {
  const bases = actual?.bases
    ? actual.bases
        .split("\n")
        .map((linea) => linea.trim())
        .filter(Boolean)
    : [
        "Ámbito: centros de Logroño (C.C. Parque Rioja), Calahorra y Arnedo.",
        "El premio, las fechas y la mecánica se cierran antes de publicar el sorteo.",
      ];

  return (
    <>
      <section className="mx-auto grid max-w-7xl items-start gap-10 px-6 pt-14 pb-22 lg:grid-cols-2">
        <div className="relative">
          <PhotoPlaceholder label={actual?.premio ? `Premio: ${actual.premio}` : "Foto del premio del sorteo"} className="aspect-square rounded-[2rem]" />
        </div>
        <div className="flex flex-col gap-5">
          <h1 className="text-5xl leading-none font-bold md:text-[3.5rem]">{actual?.titulo || "Sorteos para los socios del Club"}</h1>
          {actual?.premio && <p className="text-lg font-bold">{actual.premio}</p>}
          {actual?.hasta && <p className="text-lg">Hasta el {actual.hasta}.</p>}
          <p className="text-lg">
            {actual?.premio
              ? "En este borrador el formulario no envía la participación."
              : "El premio, las fechas y el ganador se confirman con el equipo. En este borrador el formulario no envía la participación."}
          </p>
          <DemoForm
            label="Participar en el sorteo"
            className="flex flex-col gap-3.5 rounded-3xl border-2 border-azul p-6"
            success={
              <div className="rounded-3xl border-2 border-azul p-6">
                <h2 className="text-2xl font-bold">Así quedará la participación</h2>
                <p>En este borrador no se envía ni se guarda.</p>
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

      <section id="bases" className="scroll-mt-6 bg-celeste/10">
        <div className="mx-auto flex max-w-3xl flex-col gap-3 px-6 py-16">
          <h2 className="text-[2rem] font-bold">Bases legales</h2>
          <ul className="flex list-disc flex-col gap-1.5 pl-5">
            {bases.map((linea) => (
              <li key={linea}>{linea}</li>
            ))}
          </ul>
          <Link href="/bases-sorteo" className="font-bold">
            Más información
          </Link>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-22">
        <h2 className="text-4xl font-bold md:text-[2.75rem]">Sorteos anteriores</h2>
        {anteriores.length === 0 ? (
          <p className="max-w-2xl text-lg">Los ganadores se publican aquí cuando haya un sorteo cerrado. Todavía no hay nombres que mostrar.</p>
        ) : (
          <ul className="grid gap-4 md:grid-cols-3">
            {anteriores.map((sorteo) => (
              <li key={sorteo.titulo} className="flex flex-col gap-1 rounded-3xl border-2 border-azul p-6">
                <strong className="text-xl">{sorteo.titulo}</strong>
                {sorteo.premio && <span>{sorteo.premio}</span>}
                <span className="font-bold">{sorteo.ganador}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
