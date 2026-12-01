"use client";

import { useEffect, useState } from "react";

const STEPS = [100, 112.5, 125, 137.5];
const KEY = "po-text-scale";

/** A− / A+ : escala todo el sitio cambiando el tamaño raíz (todo está en rem). */
export function TextSizeControls() {
  const [i, setI] = useState(0);

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(KEY));
      const idx = STEPS.indexOf(saved);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- leer preferencia guardada al montar
      if (idx > 0) setI(idx);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty("--text-scale", `${STEPS[i]}%`);
    try {
      localStorage.setItem(KEY, String(STEPS[i]));
    } catch {}
  }, [i]);

  const btn =
    "min-h-9 min-w-11 cursor-pointer rounded-lg border border-white bg-transparent font-bold text-white disabled:opacity-50";
  return (
    <div className="flex items-center gap-2" role="group" aria-label="Tamaño de texto">
      <span aria-hidden="true">Tamaño de texto</span>
      <button type="button" className={btn} onClick={() => setI((v) => Math.max(0, v - 1))} disabled={i === 0} aria-label="Reducir tamaño de texto">
        A−
      </button>
      <button type="button" className={btn} onClick={() => setI((v) => Math.min(STEPS.length - 1, v + 1))} disabled={i === STEPS.length - 1} aria-label="Aumentar tamaño de texto">
        A+
      </button>
    </div>
  );
}
