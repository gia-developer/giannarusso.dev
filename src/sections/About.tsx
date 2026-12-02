import { Avatar } from "../components/Avatar";
import { Reveal } from "../components/Reveal";
import { SectionHeader } from "../components/SectionHeader";
import { AWARDS } from "../constants";
import { useLanguage } from "../i18n/LanguageContext";

export const About = () => {
  const { t } = useLanguage();
  const copy = t.about;

  return (
    <section id="about" className="pt-18 lg:pt-28">
      <div className="mx-auto grid max-w-[1288px] grid-cols-1 gap-10 px-6 lg:grid-cols-[1fr_minmax(0,560px)] lg:gap-16">
        <div>
          <SectionHeader index="01" eyebrow={copy.eyebrow} title={copy.title} accent={copy.accent} />
          <Reveal className="mt-7 flex flex-col gap-5 sm:flex-row sm:gap-6">
            <Avatar className="size-24 border-4 border-lavender-100 lg:size-28" />
            <p className="text-base text-ink-600 lg:text-xl">{copy.bio}</p>
          </Reveal>
        </div>
        <Reveal className="flex flex-col gap-4" delay={0.1}>
          <p className="label-mono text-ink-600">{copy.awardsLabel}</p>
          {AWARDS.map((award) => {
            const item = copy.awards[award.id];
            return (
              <article
                key={award.id}
                className="flex items-center gap-3.5 rounded-3xl bg-ink-50 px-4 py-5 transition-transform duration-300 ease-soft hover:translate-x-2 lg:gap-5 lg:pl-5 lg:pr-6"
              >
                <i className={`grid size-12 flex-none place-items-center rounded-2xl text-xl not-italic ${award.badge}`}>★</i>
                <div className="grow">
                  <h3 className="text-lg font-semibold leading-snug">{item.title}</h3>
                  <p className="text-sm text-ink-600">{item.org}</p>
                </div>
                <span className="label-mono text-ink-600">{item.tag}</span>
              </article>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
};
