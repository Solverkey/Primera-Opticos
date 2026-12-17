import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui";
import { CentrosExplorer } from "@/components/centros/CentrosExplorer";

export const metadata: Metadata = {
  title: "Ópticas en Logroño, Calahorra y Arnedo",
  description: "Tres centros de primera Ópticos: C.C. Parque Rioja en Logroño, C/ Mártires en Calahorra y C/ Juan Carlos I en Arnedo. Teléfono y cita.",
  alternates: { canonical: "/centros" },
};

export default function CentrosPage() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-7 px-6 pt-12 pb-24">
      <div className="flex flex-col gap-2.5">
        <Eyebrow>Nuestros centros</Eyebrow>
        <h1 className="text-[2.25rem] leading-tight font-bold sm:text-5xl md:text-[3.25rem]">Óptica en Logroño, Calahorra y Arnedo</h1>
        <p className="max-w-2xl text-lg text-gris">
          Tres centros de primera Ópticos en La Rioja. Elige el tuyo, mira la dirección y el teléfono, y pide cita.
        </p>
      </div>
      <CentrosExplorer />
    </div>
  );
}
