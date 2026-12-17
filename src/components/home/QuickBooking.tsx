"use client";

import { useRouter } from "next/navigation";
import { useId, type FormEvent } from "react";
import { centros, servicios } from "@/lib/data";
import { selectClass } from "@/components/ui/forms";

/** Reserva rápida del hero: lleva al flujo de cita con servicio y centro preseleccionados. */
export function QuickBooking() {
  const router = useRouter();
  const sId = useId();
  const cId = useId();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const q = new URLSearchParams({ servicio: String(data.get("servicio")), centro: String(data.get("centro")) });
    router.push(`/pide-cita?${q}`);
  }

  return (
    <form
      aria-label="Reserva rápida"
      onSubmit={onSubmit}
      className="grid items-end gap-3 rounded-3xl border-2 border-azul bg-white p-4 sm:p-4.5 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]"
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor={sId} className="text-sm font-bold">
          ¿Qué necesitas?
        </label>
        <select id={sId} name="servicio" className={selectClass}>
          {servicios.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.nombre}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={cId} className="text-sm font-bold">
          Centro
        </label>
        <select id={cId} name="centro" className={selectClass}>
          {centros.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.nombre}
            </option>
          ))}
        </select>
      </div>
      <button type="submit" className="min-h-12 cursor-pointer rounded-xl bg-azul px-5 font-bold whitespace-nowrap text-white hover:bg-azul-hover md:col-span-2 lg:col-span-1">
        Pide cita
      </button>
    </form>
  );
}
