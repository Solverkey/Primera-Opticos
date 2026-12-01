"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const STEPS = [100, 112.5, 125, 137.5];
const KEY = "po-text-scale";

/** A− / A+ : escala todo el sitio cambiando el tamaño raíz (todo está en rem). */
export function TextSizeControls() {
  const [i, setI] = useState(0);
  const [abierto, setAbierto] = useState(false);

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
      <button
        type="button"
        className={btn}
        onClick={() => {
          if (i === 0) setAbierto(true);
          setI((v) => Math.min(STEPS.length - 1, v + 1));
        }}
        disabled={i === STEPS.length - 1}
        aria-label="Aumentar tamaño de texto"
      >
        A+
      </button>
      {abierto &&
        createPortal(
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-azul/40 px-6" role="presentation" onClick={() => setAbierto(false)}>
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="aviso-cita"
              className="flex w-full max-w-md flex-col items-center gap-5 rounded-3xl bg-white px-8 py-9 text-center text-azul"
              onClick={(e) => e.stopPropagation()}
            >
              <svg viewBox="0 0 64 56" className="h-16 w-16 animate-parpadeo text-azul motion-reduce:animate-none" aria-hidden="true">
                <path fill="currentColor" d="M32 4 62 54H2L32 4z" />
                <path fill="white" d="M30 22h4v16h-4zM30 42h4v4h-4z" />
              </svg>
              <p id="aviso-cita" className="text-xl leading-snug font-bold">
                Si te ayuda ver la letra más grande, te recomendamos pedir cita con nosotros.
              </p>
              <Link href="/pide-cita" onClick={() => setAbierto(false)} className="inline-flex min-h-12 items-center rounded-xl bg-azul px-5 font-bold text-white no-underline hover:bg-azul-hover hover:text-white">
                Pide cita
              </Link>
              <button type="button" className="cursor-pointer font-bold text-azul" onClick={() => setAbierto(false)}>
                Seguir mirando
              </button>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
