import { CircuitosAProvider } from "@/labs/store/circuitos-a-store";

export default function PartALayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <CircuitosAProvider>{children}</CircuitosAProvider>;
}
