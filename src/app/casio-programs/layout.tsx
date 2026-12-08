import type { Metadata } from "next";

const title = "Programas para la calculadora Casio — Electrotecnia";
const description =
  "POLIARM, TRIFAS y POLITRI: programas en Basic para las Casio fx-9860G, fx-9750GII y modelos de la misma familia. Poliarmónicas y trifásicos, con descarga y ejemplos resueltos.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
};

export default function CasioProgramsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
