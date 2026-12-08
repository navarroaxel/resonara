"use client";

import { useSyncExternalStore } from "react";

/**
 * Tema para los gráficos de los laboratorios. El tema real lo maneja el sitio
 * (clase `.dark` en <html>, ver SettingsPanel); acá solo se observa esa clase
 * para que los canvas se redibujen al cambiarlo.
 */
type Theme = "light" | "dark";

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => mo.disconnect();
}

const getTheme = (): Theme =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

export function useUI(): { state: { theme: Theme } } {
  const theme = useSyncExternalStore<Theme>(subscribe, getTheme, () => "light");
  return { state: { theme } };
}
