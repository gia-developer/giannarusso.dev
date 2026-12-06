import { Reveal } from "./Reveal";

type SectionHeaderProps = {
  index: string;
  eyebrow: string;
  title: string;
  accent: string;
  lead?: string;
};

export const SectionHeader = ({ index, eyebrow, title, accent, lead }: SectionHeaderProps) => (
  <Reveal>
    <p className="label-mono mb-5 text-lavender-700">
      {index} - {eyebrow}
    </p>
    <h2 className="font-display text-[clamp(32px,10.5vw,40px)] leading-[1.06] tracking-[-0.015em] lg:text-[72px] lg:leading-[1.04]">
      {title} <em className="text-lavender-600">{accent}</em>
    </h2>
    {lead && <p className="mt-5 max-w-[640px] text-base text-ink-600 lg:text-xl">{lead}</p>}
  </Reveal>
);
