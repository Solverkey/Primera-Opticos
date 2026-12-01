const gafas: {
  width: number;
  turn: number;
  shape: "redondas" | "cuadradas";
  className: string;
  style: React.CSSProperties;
}[] = [
  { width: 220, turn: -16, shape: "redondas", className: "text-celeste/80 animate-flotar-a", style: { top: "2%", left: "-2%", animationDuration: "15s", animationDelay: "-2s" } },
  { width: 130, turn: 12, shape: "cuadradas", className: "text-azul/35 animate-flotar-b", style: { top: "16%", right: "4%", animationDuration: "12s", animationDelay: "-4s" } },
  { width: 78, turn: 8, shape: "redondas", className: "text-celeste animate-flotar-c", style: { top: "58%", left: "-3%", animationDuration: "9s", animationDelay: "-1s" } },
  { width: 56, turn: -8, shape: "cuadradas", className: "text-azul/70 animate-flotar-a", style: { top: "18%", left: "46%", animationDuration: "11s", animationDelay: "-6s" } },
  { width: 180, turn: 18, shape: "redondas", className: "text-azul/25 animate-flotar-c", style: { bottom: "6%", right: "10%", animationDuration: "17s", animationDelay: "-3s" } },
  { width: 110, turn: -12, shape: "cuadradas", className: "text-celeste/70 animate-flotar-b", style: { bottom: "20%", left: "12%", animationDuration: "13s", animationDelay: "-5s" } },
  { width: 64, turn: 20, shape: "redondas", className: "text-azul/50 animate-flotar-a", style: { top: "64%", right: "24%", animationDuration: "10s", animationDelay: "-7s" } },
  { width: 160, turn: -6, shape: "cuadradas", className: "text-celeste/45 animate-flotar-c", style: { bottom: "-4%", left: "-2%", animationDuration: "16s", animationDelay: "-2s" } },
];

function Marco({ shape }: { shape: "redondas" | "cuadradas" }) {
  if (shape === "cuadradas") {
    return (
      <svg viewBox="0 0 128 48" fill="none" className="h-auto w-full">
        <rect x="10" y="12" width="38" height="26" rx="7" stroke="currentColor" strokeWidth="4" fill="currentColor" fillOpacity="0.14" />
        <rect x="80" y="12" width="38" height="26" rx="7" stroke="currentColor" strokeWidth="4" fill="currentColor" fillOpacity="0.14" />
        <path d="M48 25h32" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        <path d="M10 18H3M118 18h7" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 128 48" fill="none" className="h-auto w-full">
      <circle cx="28" cy="26" r="15" stroke="currentColor" strokeWidth="4" fill="currentColor" fillOpacity="0.14" />
      <circle cx="100" cy="26" r="15" stroke="currentColor" strokeWidth="4" fill="currentColor" fillOpacity="0.14" />
      <path d="M43 26h42" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M13 20c-8 2-11 8-8 13M115 20c8 2 11 8 8 13" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

/** Gafas de marca que flotan detrás del contenido. No reciben clics. */
export function FloatingGlasses() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {gafas.map((g) => (
        <span
          key={`${g.width}-${g.style.top ?? g.style.bottom}-${g.style.left ?? g.style.right}`}
          className={`absolute motion-reduce:animate-none ${g.className}`}
          style={{ width: g.width, ...g.style }}
        >
          <span className="block" style={{ transform: `rotate(${g.turn}deg)` }}>
            <Marco shape={g.shape} />
          </span>
        </span>
      ))}
    </div>
  );
}
