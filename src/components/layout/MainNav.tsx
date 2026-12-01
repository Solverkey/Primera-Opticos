"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/lib/data";

export function MainNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav aria-label="Principal" className="order-last w-full md:order-none md:w-auto">
      <button
        type="button"
        className="flex min-h-11 cursor-pointer items-center gap-2 font-bold md:hidden"
        aria-expanded={open}
        aria-controls="menu-principal"
        onClick={() => setOpen((v) => !v)}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
        Menú
      </button>
      <ul
        id="menu-principal"
        className={`${open ? "flex" : "hidden"} flex-col gap-1 pt-2 text-[1.0625rem] font-bold md:flex md:flex-row md:flex-wrap md:gap-7 md:pt-0`}
      >
        {nav.map((item) => {
          const active = item.href !== "/#servicios" && pathname.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`inline-block py-2.5 underline-offset-[6px] decoration-celeste decoration-[3px] ${active ? "underline" : "no-underline hover:underline"}`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
