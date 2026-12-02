import { Fragment } from "react";
import { Chip } from "../components/Chip";
import { Reveal } from "../components/Reveal";
import { SectionHeader } from "../components/SectionHeader";
import { JOBS } from "../constants";
import { useLanguage } from "../i18n/LanguageContext";

export const Experience = () => {
  const { t } = useLanguage();
  const copy = t.experience;

  return (
    <section id="experience" className="bg-lavender-50 py-18 lg:py-28">
      <div className="mx-auto max-w-[1288px] px-6">
        <SectionHeader index="03" eyebrow={copy.eyebrow} title={copy.title} accent={copy.accent} />
        <Reveal className="mt-9 overflow-hidden rounded-[32px] bg-white shadow-float lg:mt-14">
          {JOBS.map((job) => {
            const item = copy.jobs[job.id];
            return (
              <article
                key={job.id}
                className="group grid gap-3 border-t border-ink-100 px-5 py-6 transition-[background-color,padding] duration-300 ease-soft first:border-t-0 lg:grid-cols-[48px_1fr_auto] lg:items-center lg:gap-6 lg:px-9 lg:py-7 lg:hover:bg-lavender-50 lg:hover:pl-12"
              >
                <i className={`hidden size-12 rounded-full lg:block ${job.dot}`} />
                <div>
                  <h3 className="text-xl font-semibold leading-snug tracking-[-0.01em]">{item.role}</h3>
                  <p className="text-sm font-semibold text-lavender-600">{item.company}</p>
                  <p className="max-w-[640px] text-sm text-ink-600">{item.description}</p>
                  {item.steps && (
                    <ol className="mt-2.5 flex flex-col items-start gap-1.5 sm:flex-row sm:flex-wrap sm:items-center">
                      {item.steps.map((step, index) => {
                        const isLast = index === item.steps!.length - 1;
                        return (
                          <Fragment key={step.date}>
                            <li
                              className={`inline-flex items-center gap-2 rounded-full border py-[5px] pl-2.5 pr-3 text-sm font-semibold transition-transform duration-300 ease-soft group-hover:-translate-y-0.5 ${isLast ? "border-bubblegum-100 bg-bubblegum-100" : "border-ink-100 bg-white"}`}
                            >
                              <span className="label-mono whitespace-nowrap text-[11px] text-ink-600">{step.date}</span>
                              {step.role}
                            </li>
                            {!isLast && (
                              <li aria-hidden className="hidden text-ink-400 sm:block">
                                →
                              </li>
                            )}
                          </Fragment>
                        );
                      })}
                    </ol>
                  )}
                </div>
                <div className="flex flex-col items-start gap-2 font-medium lg:items-end">
                  {item.period}
                  <Chip className={job.current ? "border-neon-400 bg-neon-400 text-ink-900" : ""}>{item.badge}</Chip>
                </div>
              </article>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
};
