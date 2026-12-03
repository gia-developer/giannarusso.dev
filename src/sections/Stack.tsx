import { Chip } from "../components/Chip";
import { GithubCalendar } from "../components/GithubCalendar";
import { Reveal } from "../components/Reveal";
import { SectionHeader } from "../components/SectionHeader";
import { CODE_STACK, DESIGN_STACK } from "../constants";
import { useLanguage } from "../i18n/LanguageContext";

const CHIP_HOVER = "transition duration-200 ease-soft hover:-translate-y-0.5 hover:-rotate-2 hover:bg-neon-400 hover:text-ink-900";

export const Stack = () => {
  const { t } = useLanguage();
  const copy = t.stack;

  return (
    <section id="stack" className="py-18 lg:py-28">
      <div className="mx-auto max-w-[1288px] px-6">
        <SectionHeader index="04" eyebrow={copy.eyebrow} title={copy.title} accent={copy.accent} />
        <Reveal className="mt-9 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-2">
          <article className="rounded-[28px] border border-ink-100 bg-white px-6 py-7 lg:rounded-[32px] lg:p-10">
            <h3 className="mb-5 flex items-center gap-3 font-display text-[28px] leading-tight lg:text-[44px]">
              <span className="font-mono text-xl text-lavender-600">◐</span>
              {copy.design.name}
            </h3>
            <p className="mb-6 text-ink-600">{copy.design.description}</p>
            <div className="flex flex-wrap gap-2">
              {DESIGN_STACK.map((item) => (
                <Chip key={item} className={CHIP_HOVER}>
                  {item}
                </Chip>
              ))}
            </div>
          </article>
          <article className="rounded-[28px] bg-ink-900 px-6 py-7 text-white lg:rounded-[32px] lg:p-10">
            <h3 className="mb-5 flex items-center gap-3 font-display text-[28px] leading-tight lg:text-[44px]">
              <span className="font-mono text-xl text-neon-400">&lt;/&gt;</span>
              {copy.code.name}
            </h3>
            <p className="mb-6 text-ink-100">{copy.code.description}</p>
            <div className="flex flex-wrap gap-2">
              {CODE_STACK.map((item) => (
                <Chip key={item} tone="dark" className={CHIP_HOVER}>
                  {item}
                </Chip>
              ))}
            </div>
          </article>
        </Reveal>
        <GithubCalendar />
      </div>
    </section>
  );
};
