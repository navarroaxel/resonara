"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SubBar } from "@/components/ui/SubBar";
import { useLanguage } from "@/labs/i18n/LanguageContext";

const HOME_LINK = { href: "/labs", labelKey: "lab.nav.all" } as const;

const GROUPS: Record<string, { href: string; labelKey: string }[]> = {
  "/labs/resonancia": [
    { href: "/labs/resonancia", labelKey: "common.nav.theory" },
    { href: "/labs/resonancia/part-a", labelKey: "common.nav.partA" },
    { href: "/labs/resonancia/part-b", labelKey: "common.nav.partB" },
    { href: "/labs/resonancia/simulator", labelKey: "resim.nav" },
    {
      href: "/labs/resonancia/questionnaire",
      labelKey: "common.nav.quiz",
    },
  ],
  "/labs/circuitos-acoplados": [
    {
      href: "/labs/circuitos-acoplados",
      labelKey: "common.nav.theory",
    },
    {
      href: "/labs/circuitos-acoplados/part-a",
      labelKey: "common.nav.partA",
    },
    {
      href: "/labs/circuitos-acoplados/part-b",
      labelKey: "common.nav.partB",
    },
    { href: "/labs/circuitos-acoplados/simulator", labelKey: "acopl.sim.nav" },
  ],
  "/labs/trifasica": [
    { href: "/labs/trifasica", labelKey: "common.nav.theory" },
    { href: "/labs/trifasica/ensayos", labelKey: "tri.nav.ensayos" },
    { href: "/labs/trifasica/simulator", labelKey: "tri.nav.simulador" },
    {
      href: "/labs/trifasica/cuestionario",
      labelKey: "tri.nav.cuestionario",
    },
  ],
  "/labs/poliarmonicas": [
    { href: "/labs/poliarmonicas", labelKey: "common.nav.theory" },
    {
      href: "/labs/poliarmonicas/ensayos",
      labelKey: "poli.nav.ensayos",
    },
    {
      href: "/labs/poliarmonicas/simulator",
      labelKey: "poli.nav.simulador",
    },
  ],
};

/** Sub-navegación de la sección Laboratorios: índice + páginas del TP activo. */
export function LabNav() {
  const pathname = usePathname() ?? "";
  const { t } = useLanguage();

  const activeGroup = Object.keys(GROUPS).find((base) =>
    pathname.startsWith(base),
  );
  // En el índice de laboratorios no hay a dónde volver.
  if (!activeGroup) return null;
  const links = GROUPS[activeGroup];

  return (
    <SubBar backHref={HOME_LINK.href} backLabel={t(HOME_LINK.labelKey)}>
      {links.map((link) => {
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={
              active
                ? "rounded-lg bg-neutral-900 px-3 py-1 text-sm font-medium text-white dark:bg-neutral-100 dark:text-neutral-900"
                : "rounded-lg px-3 py-1 text-sm font-medium text-neutral-600 transition-colors hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
            }
          >
            {t(link.labelKey)}
          </Link>
        );
      })}
    </SubBar>
  );
}
