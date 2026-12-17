"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "po-cookies";
const GA4 = process.env.NEXT_PUBLIC_GA4_ID ?? "";
const PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";

function cargarMedicion() {
  if (/^G-[A-Z0-9]+$/.test(GA4) && !document.getElementById("ga4")) {
    const carga = document.createElement("script");
    carga.id = "ga4";
    carga.async = true;
    carga.src = `https://www.googletagmanager.com/gtag/js?id=${GA4}`;
    document.head.appendChild(carga);
    const inicio = document.createElement("script");
    inicio.id = "ga4-config";
    inicio.text = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA4}');`;
    document.head.appendChild(inicio);
  }
  if (/^\d{8,20}$/.test(PIXEL) && !document.getElementById("meta-pixel")) {
    const pixel = document.createElement("script");
    pixel.id = "meta-pixel";
    pixel.text = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL}');fbq('track','PageView');`;
    document.head.appendChild(pixel);
  }
}

/** Aviso de cookies. Aceptar y rechazar pesan lo mismo. */
export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const guardada = localStorage.getItem(KEY);
      if (guardada === "aceptadas") cargarMedicion();
      else if (guardada !== "rechazadas") setVisible(true);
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
    if (valor === "aceptadas") cargarMedicion();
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
            Guardamos una cookie técnica para recordar esta elección y el tamaño del texto. Si aceptas, medimos las visitas con Google Analytics y con el píxel de Meta.{" "}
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
