"use client";

import { useUI } from "@/store/ui-store";
import { t, type TKey } from "@/lib/i18n";

/** Título e introducción de un índice (apuntes, exámenes, resueltos), según el idioma. */
export function IndexHeader({
  titleKey,
  introKey,
}: {
  titleKey: TKey;
  introKey: TKey;
}) {
  const {
    state: { lang },
  } = useUI();
  return (
    <div className="mb-8 max-w-2xl">
      <h1 className="text-3xl font-bold tracking-tight">{t(lang, titleKey)}</h1>
      <p className="mt-3 text-neutral-600 dark:text-neutral-300">
        {t(lang, introKey)}
      </p>
    </div>
  );
}

/** "Unidad N" / "Unit N" */
export function UnitTag({ n }: { n: number | string }) {
  const {
    state: { lang },
  } = useUI();
  return (
    <span className="text-xs font-semibold tracking-wide text-blue-600 uppercase">
      {t(lang, "unitLabel")} {n}
    </span>
  );
}
