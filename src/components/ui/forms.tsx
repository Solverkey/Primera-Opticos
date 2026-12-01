"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { centros } from "@/lib/data";

export const inputClass =
  "min-h-12 w-full rounded-xl border border-linea bg-white px-3.5 text-azul placeholder:text-gris";

/** Mismo cajetín en los dos: Safari si no, pinta el primero con su borde azul y el otro gris. */
export const selectClass = `${inputClass} appearance-none bg-[length:0.7rem] bg-[position:right_0.9rem_center] bg-no-repeat pr-10 bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2016%2016%27%3E%3Cpath%20d=%27M4%206l4%204%204-4%27%20fill=%27none%27%20stroke=%27%23004b87%27%20stroke-width=%272%27%20stroke-linecap=%27round%27%20stroke-linejoin=%27round%27/%3E%3C/svg%3E')]`;

export function Field({
  label,
  type = "text",
  autoComplete,
  required = true,
  name,
}: {
  label: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  name: string;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[0.9375rem] font-bold">
        {label}
        {!required && <span className="font-normal text-gris"> (opcional)</span>}
      </label>
      <input id={id} name={name} type={type} autoComplete={autoComplete} required={required} className={inputClass} />
    </div>
  );
}

export function CentroSelect({ name = "centro", label = "Tu centro" }: { name?: string; label?: string }) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[0.9375rem] font-bold">
        {label}
      </label>
      <select id={id} name={name} className={selectClass}>
        {centros.map((c) => (
          <option key={c.slug} value={c.slug}>
            {c.nombre}
          </option>
        ))}
      </select>
    </div>
  );
}

export function Check({ children, name, required = false }: { children: ReactNode; name: string; required?: boolean }) {
  return (
    <label className="flex items-start gap-2.5 text-[0.9375rem]">
      <input type="checkbox" name={name} required={required} className="mt-0.5 h-5.5 w-5.5 flex-none accent-azul" />
      <span>{children}</span>
    </label>
  );
}

/**
 * Formulario sin backend todavía: valida en el navegador y muestra el mensaje
 * de confirmación. Sustituir onSubmit por la llamada real (Payload / API).
 */
export function DemoForm({
  label,
  children,
  success,
  className = "",
}: {
  label: string;
  children: ReactNode;
  success: ReactNode;
  className?: string;
}) {
  const [sent, setSent] = useState(false);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: enviar FormData(e.currentTarget) al endpoint cuando exista.
    setSent(true);
  }
  if (sent) {
    return (
      <div role="status" className={`flex flex-col gap-2 ${className}`}>
        {success}
      </div>
    );
  }
  return (
    <form aria-label={label} onSubmit={onSubmit} className={className}>
      {children}
    </form>
  );
}
