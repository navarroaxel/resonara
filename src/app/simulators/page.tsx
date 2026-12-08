"use client";
import Link from "next/link";
import { useUI } from "@/store/ui-store";
import { t, type TKey } from "@/lib/i18n";

const SIMS: { href: string; titleKey: TKey; descKey: TKey }[] = [
  { href: "/simulators/dc", titleKey: "navDcTab", descKey: "simDescDc" },
  { href: "/simulators/rc-dc", titleKey: "navRcDcTab", descKey: "simDescRcDc" },
  { href: "/simulators/ac", titleKey: "navRlcTab", descKey: "simDescRlc" },
  {
    href: "/simulators/kirchhoff-ac",
    titleKey: "navKirchhoffACTab",
    descKey: "simDescKirchhoffAc",
  },
  {
    href: "/simulators/three-phase",
    titleKey: "navThreePhaseTab",
    descKey: "simDescThreePhase",
  },
  {
    href: "/simulators/magnetic",
    titleKey: "navMagneticTab",
    descKey: "simDescMagnetic",
  },
  { href: "/simulators/loci", titleKey: "navLociTab", descKey: "simDescLoci" },
];

export default function SimulatorsIndex() {
  const {
    state: { lang },
  } = useUI();
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight">
          {t(lang, "simsIndexTitle")}
        </h1>
        <p className="mt-3 text-neutral-600 dark:text-neutral-300">
          {t(lang, "simsIndexIntro")}
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SIMS.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="rounded-xl border border-neutral-200 bg-white p-5 transition-colors hover:border-blue-400 hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-blue-600"
          >
            <h2 className="text-lg font-semibold">{t(lang, s.titleKey)}</h2>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
              {t(lang, s.descKey)}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}
