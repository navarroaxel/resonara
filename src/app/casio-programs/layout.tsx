import type { Metadata } from "next";

const title = "Programas para la calculadora Casio — Electrotecnia";
const description =
  "Tres programas en Basic compatibles con las Casio fx-9860G, fx-9750GII y otros modelos de la misma familia: circuitos poliarmónicos (POLIARM), sistemas trifásicos con banco de capacitores, fasorial y vatímetros (TRIFAS) y trifásicos con armónicas (POLITRI). Descarga de los .g1m y ejemplos resueltos.";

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
