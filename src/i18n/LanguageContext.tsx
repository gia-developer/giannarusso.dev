import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { en } from "../locales/en";
import { es } from "../locales/es";
import type { Dictionary, Locale } from "../types";

type LanguageValue = {
  locale: Locale;
  t: Dictionary;
  toggleLocale: () => void;
};

const STORAGE_KEY = "locale";

const dictionaries: Record<Locale, Dictionary> = { en, es };

const readInitialLocale = (): Locale => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "es") return stored;
  } catch {
    return "en";
  }
  return "en";
};

const LanguageContext = createContext<LanguageValue | null>(null);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocale] = useState<Locale>(readInitialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      return;
    }
  }, [locale]);

  const value = useMemo<LanguageValue>(
    () => ({
      locale,
      t: dictionaries[locale],
      toggleLocale: () => setLocale((current) => (current === "en" ? "es" : "en")),
    }),
    [locale],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = (): LanguageValue => {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
};
