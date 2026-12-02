import { MAIN_ID } from "../constants";
import { useLanguage } from "../i18n/LanguageContext";

export const SkipLink = () => {
  const { t } = useLanguage();

  return (
    <a
      href={`#${MAIN_ID}`}
      className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-full bg-ink-900 px-5 py-3 text-sm font-semibold text-white transition-transform focus:translate-y-0"
    >
      {t.nav.skip}
    </a>
  );
};
