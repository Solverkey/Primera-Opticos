import Link from "next/link";
import type { Landing } from "@/lib/data";
import { PhotoPlaceholder, Pill } from "@/components/ui";
import { CentroSelect, Check, DemoForm, Field, selectClass } from "@/components/ui/forms";

/**
 * Guía §6: una pieza, una promoción, una acción. Círculo 306/301 = ventaja económica
 * (máx. 18 % del ancho, uno por pieza). Precio actual en Bold 301; anterior tachado en
 * gris a la mitad con "precio anterior". Condiciones con asterisco.
 */
export function LandingView({ landing: l }: { landing: Landing }) {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-start gap-12 px-6 pt-14 pb-18 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <Pill>{l.etiqueta}</Pill>
          <h1 className="text-5xl leading-none font-bold md:text-[3.5rem]">{l.titulo}</h1>
          <p className="text-[1.1875rem] text-gris">{l.intro}</p>

          {l.precio && (
            <div className="flex flex-wrap items-baseline gap-4">
              <span className="text-[1.375rem] font-bold">Desde</span>
              <strong className="text-6xl leading-none">{l.precio.desde} €*</strong>
              <span className="text-[2rem] text-gris">
                <span className="sr-only">Precio anterior: </span>
                <s>{l.precio.anterior} €</s> <span className="text-[0.9375rem]">precio anterior</span>
              </span>
            </div>
          )}

          <ul className="flex flex-col gap-2.5 text-lg">
            {l.puntos.map((p) => (
              <li key={p} className="flex items-center gap-3">
                <span aria-hidden="true" className="h-5.5 w-5.5 flex-none rounded-full border-3 border-celeste" />
                {p}
              </li>
            ))}
          </ul>

          <DemoForm
            label="Pide cita"
            className="flex flex-col gap-3.5 rounded-3xl border-2 border-azul p-6"
            success={
              <div className="rounded-3xl border-2 border-azul p-6">
                <h2 className="text-2xl font-bold">Recibido</h2>
                <p className="text-gris">Te llamamos en breve para confirmar tu cita.</p>
              </div>
            }
          >
            <input type="hidden" name="origen" value={l.slug} />
            <div className="grid gap-3.5 sm:grid-cols-2">
              <Field name="nombre" label="Nombre" autoComplete="name" />
              <Field name="telefono" label="Teléfono" type="tel" autoComplete="tel" />
              <CentroSelect />
              {l.campoExtra === "codigo" && <Field name="codigo" label="Código del folleto" required={false} />}
              {l.campoExtra === "turno" && (
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="turno" className="text-[0.9375rem] font-bold">
                    Turno
                  </label>
                  <select id="turno" name="turno" className={selectClass}>
                    <option>[DÍA] · mañana</option>
                    <option>[DÍA] · tarde</option>
                  </select>
                </div>
              )}
            </div>
            <Check name="privacidad" required>
              He leído y acepto la <Link href="/privacidad">política de privacidad</Link>
            </Check>
            <button type="submit" className="min-h-13 cursor-pointer self-start rounded-full bg-azul px-7 font-bold text-white hover:bg-azul-hover">
              Pide cita
            </button>
          </DemoForm>
        </div>

        <div className="relative">
          <PhotoPlaceholder label={l.fotoAlt} className="aspect-[4/5] rounded-[2rem]" />
          {l.badge && (
            <div className="absolute top-6 right-6 flex aspect-square w-[18%] min-w-24 items-center justify-center rounded-full bg-celeste text-center text-3xl leading-none font-bold text-azul">
              {l.badge}
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 rounded-b-[2rem] bg-azul px-6 py-5 text-lg font-bold text-white">{l.faldon}</div>
        </div>
      </section>
      <p className="mx-auto max-w-6xl px-6 pb-10 text-[0.8125rem] text-gris">{l.legal}</p>
    </>
  );
}
