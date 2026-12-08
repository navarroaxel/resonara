"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUI } from "@/store/ui-store";
import { t, type TKey } from "@/lib/i18n";
import { GitHubLink } from "@/components/ui/GitHubLink";
import { SettingsPanel } from "@/components/ui/SettingsPanel";

export const SECTIONS: { href: string; labelKey: TKey }[] = [
  { href: "/notes", labelKey: "siteNotes" },
  { href: "/exams", labelKey: "siteExams" },
  { href: "/solved", labelKey: "siteSolved" },
  { href: "/labs", labelKey: "siteLabs" },
  { href: "/simulators", labelKey: "siteSims" },
];

/** Barra superior común a todo el sitio: marca, secciones, ajustes. */
export function SiteHeader() {
  const {
    state: { lang },
  } = useUI();
  const pathname = usePathname() ?? "/";

  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white/90 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/90">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link href="/" className="flex items-baseline gap-2">
            <span className="text-lg font-bold tracking-tight text-blue-600">
              Electrotecnia
            </span>
            <span className="hidden text-xs text-neutral-500 sm:inline dark:text-neutral-400">
              {t(lang, "siteTagline")}
            </span>
          </Link>
          <nav
            aria-label={t(lang, "siteMenu")}
            className="flex flex-wrap items-center gap-1"
          >
            {SECTIONS.map(({ href, labelKey }) => {
              const active =
                pathname === href || pathname.startsWith(href + "/");
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
                      : "rounded-lg px-3 py-1.5 text-sm font-medium text-neutral-600 transition-colors hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
                  }
                >
                  {t(lang, labelKey)}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <GitHubLink />
          <SettingsPanel />
        </div>
      </div>
    </header>
  );
}
