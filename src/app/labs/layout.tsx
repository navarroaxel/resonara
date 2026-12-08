import type { Metadata } from "next";
import { LabNav } from "@/labs/components/ui/LabNav";

export const metadata: Metadata = {
  title: "Laboratorios — Electrotecnia",
  description:
    "Trabajos prácticos de Electrotécnica I (UTN FRBA): mediciones, curvas teóricas, informes y el analizador Fluke 435.",
};

export default function LabsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <LabNav />
      {children}
    </>
  );
}
