import { useLanguage } from "../i18n/LanguageContext";
import type { Locale } from "../types";

const LOCALES: Locale[] = ["en", "es"];

export const LanguageSwitch = () => {
  const { t, locale, toggleLocale } = useLanguage();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={locale === "es"}
      aria-label={t.nav.language}
      onClick={toggleLocale}
      className="relative grid grid-cols-2 rounded-full border border-ink-100 bg-white p-1 text-sm font-semibold"
    >
      <span
        aria-hidden
        className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-ink-900 transition-transform duration-400 ease-soft ${locale === "es" ? "translate-x-full" : ""}`}
      />
      {LOCALES.map((item) => (
        <span
          key={item}
          className={`relative px-3 py-1.5 uppercase transition-colors duration-300 ${locale === item ? "text-white" : "text-ink-600"}`}
        >
          {item}
        </span>
      ))}
    </button>
  );
};
