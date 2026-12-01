"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "po-cookies";

/** Aviso de cookies. Aceptar y rechazar pesan lo mismo. */
export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    if (!visible) return;
    const prev = document.body.style.paddingBottom;
    document.body.style.paddingBottom = "8.5rem";
    return () => {
      document.body.style.paddingBottom = prev;
    };
  }, [visible]);

  function elegir(valor: "aceptadas" | "rechazadas") {
    try {
      localStorage.setItem(KEY, valor);
    } catch {}
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-4 pb-4">
      <div
        role="dialog"
        aria-labelledby="cookies-titulo"
        aria-describedby="cookies-texto"
        className="mx-auto flex max-w-4xl flex-col gap-4 rounded-3xl border-2 border-azul bg-white p-5 text-azul shadow-[0_16px_36px_rgba(0,75,135,0.16)] sm:flex-row sm:items-center"
      >
        <div className="flex flex-col gap-1">
          <p id="cookies-titulo" className="font-bold">
            Cookies
          </p>
          <p id="cookies-texto" className="text-gris">
            Usamos una cookie técnica para recordar esta elección y el tamaño del texto. No usamos cookies de publicidad.{" "}
            <Link href="/cookies" className="font-bold">
              Política de cookies
            </Link>
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => elegir("rechazadas")} className="min-h-12 cursor-pointer rounded-xl border-2 border-azul bg-white px-4 font-bold text-azul">
            Rechazar
          </button>
          <button type="button" onClick={() => elegir("aceptadas")} className="min-h-12 cursor-pointer rounded-xl bg-azul px-4 font-bold text-white hover:bg-azul-hover">
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
}
