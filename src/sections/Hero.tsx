import { Avatar } from "../components/Avatar";
import { LinkButton } from "../components/Button";
import { Landscape } from "../components/Landscape";
import { RoleRoller } from "../components/RoleRoller";
import { LINKS } from "../constants";
import { useLanguage } from "../i18n/LanguageContext";

export const Hero = () => {
  const { t, locale } = useLanguage();
  const copy = t.hero;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-linear-to-b from-cloud-50 via-lavender-100 via-40% to-bubblegum-50 px-4 pb-[230px] pt-[120px] text-center lg:min-h-[940px] lg:pb-[220px] lg:pt-[150px]"
    >
      <div className="absolute left-1/2 top-[55%] size-[260px] -translate-x-1/2 animate-sun rounded-full bg-white opacity-95 blur-[36px] lg:top-[430px]" />
      <Landscape withGround />
      <div className="relative z-10 flex flex-col items-center gap-[22px] lg:gap-[26px]">
        <p className="glass inline-flex items-center gap-2 rounded-full py-2 pl-3.5 pr-4 text-sm font-semibold">
          <i className="size-2 animate-pulse-dot rounded-full bg-neon-600" />
          <span>
            {copy.status} <span className="font-normal text-ink-600">{copy.statusNote}</span>
          </span>
        </p>
        <h1 className="font-display text-[clamp(42px,14vw,52px)] leading-none tracking-[-0.02em] lg:text-[112px] lg:leading-[0.96]">
          <span className="block">{copy.titleLine1}</span>
          <em className="block text-lavender-600">{copy.titleLine2}</em>
        </h1>
        <p className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2 text-base lg:text-xl">
          <Avatar className="size-[52px] border-[3px] border-white" />
          <span>{copy.intro}</span>
          <RoleRoller roles={copy.roles} />
        </p>
        <p className="max-w-[640px] px-2 text-base text-ink-600 lg:text-xl">{copy.tagline}</p>
        <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:gap-3">
          <LinkButton href="#work">{copy.primaryCta}</LinkButton>
          <LinkButton href={LINKS.cv[locale]} variant="secondary" download="Gianna-Russo-CV.pdf">
            {copy.secondaryCta}
          </LinkButton>
        </div>
      </div>
    </section>
  );
};
