import type { ReactNode } from "react";
import { Chip } from "../components/Chip";
import { Reveal } from "../components/Reveal";
import { SectionHeader } from "../components/SectionHeader";
import { BookingStepper } from "../demos/BookingStepper";
import { OfflineLessons } from "../demos/OfflineLessons";
import { OrderPipeline } from "../demos/OrderPipeline";
import { useLanguage } from "../i18n/LanguageContext";

type ProjectInfoProps = {
  chips: string[];
  title: string;
  description: string;
  children?: ReactNode;
};

const ProjectInfo = ({ chips, title, description, children }: ProjectInfoProps) => (
  <div className="min-w-0">
    <div className="flex flex-wrap gap-2">
      {chips.map((chip) => (
        <Chip key={chip}>{chip}</Chip>
      ))}
    </div>
    <h3 className="my-5 font-display text-[28px] leading-[1.14] tracking-[-0.01em] lg:text-[44px] lg:leading-[1.1]">{title}</h3>
    <p className="text-ink-600">{description}</p>
    {children}
  </div>
);

const CARD = "rounded-[28px] px-5 py-6 lg:rounded-[40px]";

export const Work = () => {
  const { t } = useLanguage();
  const copy = t.work;

  return (
    <section id="work" className="py-18 lg:py-28">
      <div className="mx-auto max-w-[1288px] px-6">
        <SectionHeader index="02" eyebrow={copy.eyebrow} title={copy.title} accent={copy.accent} lead={copy.lead} />
        <Reveal className={`mt-9 grid grid-cols-1 items-center gap-6 bg-lavender-50 lg:mt-14 lg:grid-cols-[1fr_minmax(0,500px)] lg:gap-12 lg:p-12 ${CARD}`}>
          <ProjectInfo chips={copy.hpa.chips} title={copy.hpa.title} description={copy.hpa.description}>
            <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-4">
              {copy.hpa.facts.map((fact) => (
                <div key={fact.value}>
                  <dt className="text-xl font-semibold">{fact.value}</dt>
                  <dd className="text-sm text-ink-600">{fact.label}</dd>
                </div>
              ))}
            </dl>
          </ProjectInfo>
          <OfflineLessons />
        </Reveal>
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal className={`flex min-w-0 flex-col gap-6 bg-bubblegum-50 lg:gap-8 lg:p-10 ${CARD}`}>
            <ProjectInfo chips={copy.beeping.chips} title={copy.beeping.title} description={copy.beeping.description} />
            <OrderPipeline />
          </Reveal>
          <Reveal className={`flex min-w-0 flex-col gap-6 bg-cloud-50 lg:gap-8 lg:p-10 ${CARD}`} delay={0.1}>
            <ProjectInfo chips={copy.motelnow.chips} title={copy.motelnow.title} description={copy.motelnow.description} />
            <BookingStepper />
          </Reveal>
        </div>
      </div>
    </section>
  );
};
