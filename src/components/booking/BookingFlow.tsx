"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { centros, horasCita, servicios } from "@/lib/data";
import { Field, Check } from "@/components/ui/forms";
import { Calendar, formatLong } from "./Calendar";

const STEPS = ["Servicio", "Centro", "Día y hora", "Tus datos"] as const;
const MESES_CORTOS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

const optionClass = (selected: boolean) =>
  `cursor-pointer rounded-2xl border-2 text-left text-azul ${selected ? "border-azul bg-hielo" : "border-linea bg-white hover:border-azul"}`;

export function BookingFlow({ initialServicio, initialCentro }: { initialServicio?: string; initialCentro?: string }) {
  const [step, setStep] = useState(1);
  const [servicio, setServicio] = useState(() => Math.max(0, servicios.findIndex((s) => s.slug === initialServicio)));
  const [centro, setCentro] = useState(() => Math.max(0, centros.findIndex((c) => c.slug === initialCentro)));
  const [dia, setDia] = useState<Date | null>(null);
  const [hora, setHora] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const s = servicios[servicio];
  const c = centros[centro];

  function go(n: number) {
    setError(null);
    setStep(n);
    // Mover el foco al título del paso para lectores de pantalla
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  function next() {
    if (step === 3 && (!dia || !hora)) {
      setError("Elige un día y una hora para continuar.");
      return;
    }
    if (step === 4) {
      if (!formRef.current?.reportValidity()) return;
      // TODO: enviar la cita (servicio, centro, dia, hora, datos) al backend.
    }
    go(step + 1);
  }

  const cuando = useMemo(() => (dia && hora ? `${formatLong(dia)} · ${hora}` : "Por elegir"), [dia, hora]);
  const cuandoCorto = dia && hora ? `${dia.getDate()} ${MESES_CORTOS[dia.getMonth()]} · ${hora}` : null;

  /** Lo elegido solo sustituye al nombre del paso después de pulsar Continuar. */
  function elegido(n: number): string | null {
    if (step <= n) return null;
    if (n === 1) return s.nombre;
    if (n === 2) return c.nombreCorto;
    if (n === 3) return cuandoCorto;
    return null;
  }

  return (
    <>
      <ol aria-label="Pasos de la reserva" className="flex flex-wrap gap-2">
        {STEPS.map((label, i) => {
          const n = i + 1;
          const current = step === n;
          const done = step > n;
          const choice = elegido(n);
          return (
            <li
              key={label}
              aria-current={current ? "step" : undefined}
              className={`flex items-center gap-2.5 rounded-full py-2.5 pr-4 pl-2.5 font-bold ${current ? "bg-azul text-white" : "bg-white text-azul"}`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm ${current ? "bg-white text-azul" : "bg-hielo text-azul"}`}
              >
                {done ? "✓" : n}
              </span>
              {choice ? (
                <>
                  <span className="sr-only">{label}: </span>
                  {choice}
                </>
              ) : (
                label
              )}
              {done && <span className="sr-only"> (completado)</span>}
            </li>
          );
        })}
      </ol>

      <div className="flex flex-wrap items-start gap-6">
        <section className="flex min-w-0 flex-[999_1_560px] flex-col gap-6 rounded-3xl bg-white p-6 md:p-8">
          {step === 1 && (
            <>
              <StepTitle ref={headingRef}>¿Qué servicio necesitas?</StepTitle>
              <div className="grid gap-3 sm:grid-cols-2">
                {servicios.map((sv, i) => (
                  <button key={sv.slug} type="button" aria-pressed={servicio === i} onClick={() => setServicio(i)} className={`${optionClass(servicio === i)} flex min-h-30 flex-col gap-1.5 p-4.5`}>
                    <span className="text-[1.0625rem] font-bold">{sv.nombre}</span>
                    <span className="text-sm text-gris">{sv.resumenCita}</span>
                    <span className="mt-auto text-[0.9375rem] font-bold">{sv.duracion} min</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <StepTitle ref={headingRef}>Elige tu centro</StepTitle>
              <div className="flex flex-col gap-2.5">
                {centros.map((ct, i) => (
                  <button key={ct.slug} type="button" aria-pressed={centro === i} onClick={() => setCentro(i)} className={`${optionClass(centro === i)} flex flex-wrap items-center justify-between gap-2 px-4.5 py-4`}>
                    <span className="flex flex-col">
                      <strong>{ct.nombre}</strong>
                      <span className="text-sm text-gris">{ct.direccion}</span>
                    </span>
                    <span className="font-bold">{ct.telefono}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <StepTitle ref={headingRef}>Día y hora</StepTitle>
              <div className="flex flex-wrap items-start gap-7">
                <Calendar
                  selected={dia}
                  onSelect={(d) => {
                    setDia(d);
                    setHora(null);
                    setError(null);
                  }}
                />
                <div className="flex flex-[1_1_300px] flex-col gap-2.5">
                  <span aria-live="polite" className="text-lg font-bold">
                    {dia ? formatLong(dia) : "Elige un día en el calendario"}
                  </span>
                  {dia && (
                    <>
                      <Slots label="Mañana" horas={horasCita.manana} hora={hora} onPick={setHora} />
                      <Slots label="Tarde" horas={horasCita.tarde} hora={hora} onPick={setHora} />
                    </>
                  )}
                </div>
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <StepTitle ref={headingRef}>Tus datos</StepTitle>
              <form ref={formRef} aria-label="Tus datos" className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); next(); }}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field name="nombre" label="Nombre y apellidos" autoComplete="name" />
                  <Field name="telefono" label="Teléfono" type="tel" autoComplete="tel" />
                  <Field name="email" label="Email" type="email" autoComplete="email" />
                  <Field name="comentarios" label="Comentarios" required={false} />
                </div>
                <Check name="club">Quiero unirme al Club Primera y recibir sus ventajas</Check>
                <Check name="privacidad" required>
                  He leído y acepto la <Link href="/privacidad">política de privacidad</Link>
                </Check>
              </form>
            </>
          )}

          {step === 5 && (
            <div className="flex flex-col items-center gap-4 py-6 text-center">
              <span aria-hidden="true" className="flex h-18 w-18 items-center justify-center rounded-full bg-hielo">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </span>
              <StepTitle ref={headingRef}>Así se confirma la cita</StepTitle>
              <p className="max-w-md text-gris">En este borrador la cita no se guarda ni se envía al centro. Cuando esté conectada, aquí aparecerá la confirmación.</p>
              <button type="button" onClick={() => { setDia(null); setHora(null); go(1); }} className="min-h-12 cursor-pointer rounded-full border border-linea bg-white px-5 font-bold">
                Pide cita
              </button>
            </div>
          )}

          {error && (
            <p role="alert" className="font-bold">
              {error}
            </p>
          )}

          {step < 5 && (
            <div className="flex justify-between gap-3 border-t border-linea pt-5">
              <button type="button" onClick={() => go(step - 1)} className={`min-h-12 cursor-pointer rounded-full border border-linea bg-white px-5 font-bold ${step === 1 ? "invisible" : ""}`}>
                ← Atrás
              </button>
              <button type="button" onClick={next} className="min-h-12 cursor-pointer rounded-full bg-azul px-7 font-bold text-white hover:bg-azul-hover">
                {step === 4 ? "Confirmar cita" : "Continuar →"}
              </button>
            </div>
          )}
        </section>

        <aside aria-label="Resumen de tu cita" className="flex flex-[1_1_300px] flex-col gap-4.5 rounded-3xl bg-azul p-7 text-white">
          <h2 className="text-xl font-bold">{step > 1 ? s.nombre : "Tu cita"}</h2>
          {step === 1 ? (
            <p>Cuando pulses Continuar, aquí aparecerá el servicio que has elegido.</p>
          ) : (
            <dl className="flex flex-col gap-3.5">
              <Summary label="Duración" value={`${s.duracion} min`} />
              <Summary label="Centro" value={step > 2 ? c.nombre : "Por elegir"} />
              <Summary label="Día y hora" value={step > 3 && dia && hora ? cuando : "Por elegir"} />
            </dl>
          )}
          {step > 2 && (
            <p className="border-t border-white/30 pt-4 text-sm">
              ¿Prefieres llamar? Llámanos al{" "}
              <a href={`tel:${c.tel}`} className="font-bold text-white hover:text-white">
                {c.telefono}
              </a>
            </p>
          )}
        </aside>
      </div>
    </>
  );
}

function StepTitle({ children, ref }: { children: React.ReactNode; ref: React.Ref<HTMLHeadingElement> }) {
  return (
    <h2 ref={ref} tabIndex={-1} className="text-2xl font-bold outline-none">
      {children}
    </h2>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm">{label}</dt>
      <dd className="font-bold">{value}</dd>
    </div>
  );
}

function Slots({ label, horas, hora, onPick }: { label: string; horas: string[]; hora: string | null; onPick: (h: string) => void }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="font-bold">{label}</span>
      <div role="group" aria-label={`Horas de ${label.toLowerCase()}`} className="flex flex-wrap gap-2">
        {horas.map((h) => {
          const on = hora === h;
          return (
            <button
              key={h}
              type="button"
              aria-pressed={on}
              onClick={() => onPick(h)}
              className={`min-h-11 min-w-21 cursor-pointer rounded-xl border-2 font-bold ${on ? "border-azul bg-azul text-white" : "border-linea bg-white text-azul hover:border-azul"}`}
            >
              {h}
            </button>
          );
        })}
      </div>
    </div>
  );
}
