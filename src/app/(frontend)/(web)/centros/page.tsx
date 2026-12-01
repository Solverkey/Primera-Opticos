import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui";
import { CentrosExplorer } from "@/components/centros/CentrosExplorer";

export const metadata: Metadata = {
  title: "Centros",
  description: "primera Ópticos en Logroño (C.C. Parque Rioja), Calahorra y Arnedo. Teléfonos, horarios y cita.",
};

export default function CentrosPage() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-7 px-6 pt-12 pb-24">
      <div className="flex flex-col gap-2.5">
        <Eyebrow>Nuestros centros</Eyebrow>
        <h1 className="text-5xl leading-none font-bold md:text-[3.25rem]">Ven a vernos</h1>
        <p className="text-lg text-gris">Logroño, Calahorra y Arnedo. Elige tu centro y pide cita en el momento.</p>
      </div>
      <CentrosExplorer />
    </div>
  );
}
