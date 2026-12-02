import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { EASE_SOFT, SECTION_IDS } from "../constants";
import { useLanguage } from "../i18n/LanguageContext";

export const Nav = () => {
  const { t, locale, toggleLocale } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-1/2 top-4 z-50 w-[min(1240px,calc(100%-32px))] -translate-x-1/2 lg:top-5">
      <nav className="glass flex items-center justify-between gap-4 rounded-full py-2.5 pl-6 pr-3">
        <a href="#top" className="flex items-center gap-2 text-xl font-semibold tracking-[-0.01em]">
          <i className="size-2.5 rounded-full border-[1.5px] border-ink-900 bg-neon-400" />
          gianna
        </a>
        <ul className="hidden gap-7 text-sm font-semibold text-ink-600 lg:flex">
          {SECTION_IDS.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="relative transition-colors hover:text-ink-900 after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-neon-600 after:transition-transform after:duration-300 after:ease-soft hover:after:scale-x-100"
              >
                {t.nav[id]}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={t.nav.language}
            className="rounded-full border border-ink-100 bg-white px-3.5 py-2.5 text-sm font-semibold"
          >
            <span className={locale === "en" ? "" : "font-normal text-ink-400"}>EN</span>
            <span className="font-normal text-ink-400"> / </span>
            <span className={locale === "es" ? "" : "font-normal text-ink-400"}>ES</span>
          </button>
          <button
            type="button"
            aria-label={t.nav.menu}
            aria-expanded={open}
            onClick={() => setOpen((current) => !current)}
            className="flex size-10 flex-col items-center justify-center gap-1 rounded-full bg-ink-900 lg:hidden"
          >
            <span className={`h-0.5 w-4 rounded-full bg-white transition-transform duration-300 ${open ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`h-0.5 w-4 rounded-full bg-white transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-4 rounded-full bg-white transition-transform duration-300 ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE_SOFT }}
            className="glass mt-2 flex flex-col rounded-[28px] p-3 text-lg font-semibold lg:hidden"
          >
            {SECTION_IDS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 active:bg-white">
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
};
