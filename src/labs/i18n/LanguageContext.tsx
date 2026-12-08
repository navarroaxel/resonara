"use client";

import { useCallback } from "react";
import { useUI } from "@/store/ui-store";
import * as common from "./dict/common";
import * as home from "./dict/home";
import * as theory from "./dict/theory";
import * as parta from "./dict/parta";
import * as partb from "./dict/partb";
import * as quiz from "./dict/quiz";
import * as sim from "./dict/sim";
import * as acoplados from "./dict/acoplados";
import * as poliarmonicas from "./dict/poliarmonicas";
import * as trifasica from "./dict/trifasica";
import * as resim from "./dict/resim";

export type Language = "es" | "en";

const modules = [
  common,
  home,
  theory,
  parta,
  partb,
  quiz,
  sim,
  acoplados,
  poliarmonicas,
  trifasica,
  resim,
];

const translations: Record<Language, Record<string, string>> = {
  es: Object.assign({}, ...modules.map((m) => m.es)),
  en: Object.assign({}, ...modules.map((m) => m.en)),
};

/**
 * Idioma y traducción para los laboratorios. El idioma vive en el store del
 * sitio (`useUI().state.lang`); acá solo se resuelven las claves `lab.*`.
 */
export function useLanguage() {
  const {
    state: { lang },
    dispatch,
  } = useUI();

  const setLanguage = useCallback(
    (next: Language) => dispatch({ type: "SET_LANG", lang: next }),
    [dispatch],
  );
  const toggle = useCallback(
    () => setLanguage(lang === "es" ? "en" : "es"),
    [lang, setLanguage],
  );
  const t = useCallback(
    (key: string): string => translations[lang][key] ?? key,
    [lang],
  );

  return { language: lang, toggle, setLanguage, t };
}
