import { DCProvider } from "@/store/dc-store";

export default function DCLayout({ children }: { children: React.ReactNode }) {
  return <DCProvider>{children}</DCProvider>;
}
