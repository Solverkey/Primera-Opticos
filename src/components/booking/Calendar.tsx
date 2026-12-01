"use client";

import { useState } from "react";

const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const CABECERA = [
  ["L", "lunes"],
  ["M", "martes"],
  ["X", "miércoles"],
  ["J", "jueves"],
  ["V", "viernes"],
  ["S", "sábado"],
  ["D", "domingo"],
];

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export const formatLong = (d: Date) => `${cap(DIAS[d.getDay()])} ${d.getDate()} de ${MESES[d.getMonth()]}`;

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const sameDay = (a: Date | null, b: Date) => !!a && a.toDateString() === b.toDateString();

/**
 * Disponibilidad de ejemplo: domingos cerrado y días pasados no disponibles.
 * Sustituir por la agenda real de cada centro.
 */
function isAvailable(d: Date, today: Date) {
  return d.getDay() !== 0 && d >= today;
}

export function Calendar({ selected, onSelect }: { selected: Date | null; onSelect: (d: Date) => void }) {
  const [today] = useState(() => startOfDay(new Date()));
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));

  const y = month.getFullYear();
  const m = month.getMonth();
  const lead = (new Date(y, m, 1).getDay() + 6) % 7; // semana empieza en lunes
  const nDays = new Date(y, m + 1, 0).getDate();
  const canPrev = y > today.getFullYear() || (y === today.getFullYear() && m > today.getMonth());

  const navBtn =
    "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-linea bg-white text-azul disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="flex flex-[1_1_340px] flex-col gap-3.5 rounded-2xl border border-linea p-5">
      <div className="flex items-center justify-between">
        <button type="button" className={navBtn} onClick={() => setMonth(new Date(y, m - 1, 1))} disabled={!canPrev} aria-label="Mes anterior">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </button>
        <span aria-live="polite" className="text-xl font-bold">
          {cap(MESES[m])} {y}
        </span>
        <button type="button" className={navBtn} onClick={() => setMonth(new Date(y, m + 1, 1))} aria-label="Mes siguiente">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1.5 text-center text-sm font-bold text-gris">
        {CABECERA.map(([abbr, full]) => (
          <abbr key={full} title={full} className="no-underline">
            {abbr}
          </abbr>
        ))}
      </div>

      <div role="group" aria-label="Elige día" className="grid grid-cols-7 gap-1.5">
        {Array.from({ length: lead }, (_, i) => (
          <span key={`e${i}`} aria-hidden="true" />
        ))}
        {Array.from({ length: nDays }, (_, i) => {
          const d = new Date(y, m, i + 1);
          const ok = isAvailable(d, today);
          const on = ok && sameDay(selected, d);
          return (
            <button
              key={i}
              type="button"
              disabled={!ok}
              aria-pressed={on}
              aria-label={`${formatLong(d)}${ok ? "" : ", no disponible"}`}
              onClick={() => onSelect(d)}
              className={`aspect-square min-h-11 rounded-full border-2 text-[1.0625rem] font-bold ${
                on
                  ? "border-azul bg-azul text-white"
                  : ok
                    ? "cursor-pointer border-celeste bg-white text-azul hover:bg-hielo"
                    : "cursor-not-allowed border-transparent text-gris line-through"
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-4 text-sm text-gris">
        <span className="flex items-center gap-1.5">
          <span aria-hidden="true" className="h-3.5 w-3.5 rounded-full border-2 border-celeste" />
          Con huecos
        </span>
        <span className="flex items-center gap-1.5">
          <span aria-hidden="true" className="h-3.5 w-3.5 rounded-full bg-azul" />
          Seleccionado
        </span>
        <span className="line-through">Cerrado o completo</span>
      </div>
    </div>
  );
}
