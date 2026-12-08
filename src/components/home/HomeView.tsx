"use client";
import Link from "next/link";
import { useUI } from "@/store/ui-store";
import { t, type TKey } from "@/lib/i18n";

const SECTIONS = (
  unitCount: number,
  examCount: number,
  solvedCount: number,
): {
  href: string;
  titleKey: TKey;
  descKey: TKey;
  countKey: TKey;
  count: number;
}[] => [
  {
    href: "/notes",
    titleKey: "siteNotes",
    descKey: "homeNotesDesc",
    countKey: "homeUnits",
    count: unitCount,
  },
  {
    href: "/exams",
    titleKey: "homeExercisesTitle",
    descKey: "homeExercisesDesc",
    countKey: "homeExamsCount",
    count: examCount,
  },
  {
    href: "/solved",
    titleKey: "siteSolved",
    descKey: "homeSolvedDesc",
    countKey: "homeSolvedCount",
    count: solvedCount,
  },
  {
    href: "/labs",
    titleKey: "siteLabs",
    descKey: "homeLabsDesc",
    countKey: "homeLabsCount",
    count: 4,
  },
  {
    href: "/simulators",
    titleKey: "siteSims",
    descKey: "homeSimsDesc",
    countKey: "homeSimsCount",
    count: 7,
  },
];

export function HomeView({
  unitCount,
  examCount,
  solvedCount,
}: {
  unitCount: number;
  examCount: number;
  solvedCount: number;
}) {
  const {
    state: { lang },
  } = useUI();

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-10 max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight">
          {t(lang, "homeHeading")}
        </h1>
        <p className="mt-3 text-neutral-600 dark:text-neutral-300">
          {t(lang, "homeIntro")}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SECTIONS(unitCount, examCount, solvedCount).map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="rounded-xl border border-neutral-200 bg-white p-5 transition-colors hover:border-blue-400 hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-blue-600"
          >
            <span className="text-xs font-semibold tracking-wide text-blue-600 uppercase">
              {s.count} {t(lang, s.countKey)}
            </span>
            <h2 className="mt-2 text-xl font-semibold">
              {t(lang, s.titleKey)}
            </h2>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
              {t(lang, s.descKey)}
            </p>
          </Link>
        ))}
      </div>

      <Link
        href="/labs/poliarmonicas/simulator"
        className="mt-6 flex flex-col gap-1 rounded-xl border border-blue-200 bg-blue-50 p-5 transition-colors hover:bg-blue-100 sm:flex-row sm:items-center sm:justify-between sm:gap-6 dark:border-blue-900 dark:bg-blue-950/40 dark:hover:bg-blue-950"
      >
        <div>
          <h2 className="text-lg font-semibold text-blue-800 dark:text-blue-200">
            {t(lang, "homeFlukeTitle")}
          </h2>
          <p className="mt-1 text-sm text-blue-900/80 dark:text-blue-100/70">
            {t(lang, "homeFlukeDesc")}
          </p>
        </div>
        <span className="shrink-0 text-sm font-medium text-blue-700 dark:text-blue-300">
          {t(lang, "homeFlukeCta")} →
        </span>
      </Link>

      <Link
        href="/casio-programs"
        className="mt-4 flex flex-col gap-1 rounded-xl border border-neutral-200 bg-white p-5 transition-colors hover:border-blue-400 sm:flex-row sm:items-center sm:justify-between sm:gap-6 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-blue-600"
      >
        <div>
          <h2 className="text-lg font-semibold">{t(lang, "homeCasioTitle")}</h2>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
            {t(lang, "homeCasioDesc")}
          </p>
        </div>
        <span className="shrink-0 text-sm font-medium text-blue-700 dark:text-blue-300">
          {t(lang, "homeCasioCta")} →
        </span>
      </Link>
    </main>
  );
}
