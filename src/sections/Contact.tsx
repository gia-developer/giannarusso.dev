import { useState } from "react";
import { Chip } from "../components/Chip";
import { ContactForm } from "../components/ContactForm";
import { Landscape } from "../components/Landscape";
import { SlideToSayHi } from "../components/SlideToSayHi";
import { LINKS } from "../constants";
import { useLanguage } from "../i18n/LanguageContext";

const SOCIALS = [
  { label: "X", href: LINKS.x },
  { label: "GitHub", href: LINKS.github },
  { label: "LinkedIn", href: LINKS.linkedin },
  { label: "Behance", href: LINKS.behance },
];

export const Contact = () => {
  const { t } = useLanguage();
  const copy = t.contact;
  const [open, setOpen] = useState(false);

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-linear-to-b from-white via-periwinkle-50 via-35% to-bubblegum-50 px-6 pb-[280px] pt-20 text-center lg:pb-[220px] lg:pt-[140px]"
    >
      <Landscape />
      <div className="relative z-10 mx-auto flex max-w-[1240px] flex-col items-center gap-7 lg:gap-9">
        <p className="label-mono text-lavender-600">06 - {copy.eyebrow}</p>
        <h2 className="font-display text-[clamp(42px,14vw,52px)] leading-none tracking-[-0.02em] lg:text-[112px] lg:leading-[0.96]">
          <span className="block">{copy.titleLine1}</span>
          <em className="block text-lavender-600">{copy.titleLine2}</em>
        </h2>
        {open ? <ContactForm /> : <SlideToSayHi label={copy.slide} onComplete={() => setOpen(true)} />}
        <div className="flex flex-col items-center gap-3 text-ink-600">
          {copy.findMe}
          <ul className="flex flex-wrap justify-center gap-2">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noreferrer">
                  <Chip className="transition-colors duration-200 hover:bg-neon-400 hover:text-ink-900">{social.label}</Chip>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="label-mono absolute inset-x-6 bottom-6 z-10 text-ink-600">{t.footer}</p>
    </section>
  );
};
