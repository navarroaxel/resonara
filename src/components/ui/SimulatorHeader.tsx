import type { ReactNode } from "react";
import { SimulatorNav } from "@/components/ui/SimulatorNav";

/** Sub-header de la sección Simuladores: subtítulo + selector de simulador. */
export function SimulatorHeader({ children }: { children: ReactNode }) {
  return (
    <header className="flex flex-col gap-2 border-b border-neutral-200 px-6 py-3 sm:flex-row sm:items-center sm:justify-between dark:border-neutral-800">
      <div>{children}</div>
      <SimulatorNav />
    </header>
  );
}
