import { useEffect, useState } from "react";
import { CONTRIBUTIONS_URL, CONTRIBUTION_LEVELS, GITHUB_USER, LINKS } from "../constants";
import { useLanguage } from "../i18n/LanguageContext";
import type { ContributionDay } from "../types";
import { Reveal } from "./Reveal";

type ContributionsResponse = {
  contributions?: { date: string; level: number }[];
};

const WEEKS = 53;
const DAYS = WEEKS * 7;

export const GithubCalendar = () => {
  const { t } = useLanguage();
  const copy = t.stack.github;
  const [days, setDays] = useState<ContributionDay[] | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(CONTRIBUTIONS_URL, { signal: controller.signal })
      .then((response) => (response.ok ? (response.json() as Promise<ContributionsResponse>) : Promise.reject(response.status)))
      .then((data) => {
        const list = data.contributions ?? [];
        if (list.length) setDays(list.slice(-DAYS).map(({ date, level }) => ({ date, level })));
      })
      .catch(() => setDays(null));
    return () => controller.abort();
  }, []);

  if (!days) return null;

  return (
    <Reveal className="mt-6 rounded-[28px] border border-ink-100 bg-white px-5 py-6 lg:p-8">
      <p className="label-mono mb-1.5 text-lavender-600">
        {copy.eyebrow} · @{GITHUB_USER}
      </p>
      <h3 className="text-[28px] font-semibold leading-tight tracking-[-0.015em]">{copy.title}</h3>
      <p className="text-sm text-ink-600">
        {copy.note}{" "}
        <a href={LINKS.github} target="_blank" rel="noreferrer" className="font-semibold text-lavender-600">
          {copy.profile}
        </a>
      </p>
      <div className="mb-3 mt-6 flex justify-end overflow-hidden">
        <div className="grid flex-none grid-flow-col grid-rows-7 gap-1">
          {days.map((day) => (
            <i
              key={day.date}
              title={day.date}
              className={`size-[18px] rounded ${CONTRIBUTION_LEVELS[Math.min(day.level, CONTRIBUTION_LEVELS.length - 1)]}`}
            />
          ))}
        </div>
      </div>
      <p className="label-mono flex items-center gap-1.5 text-ink-400">
        {copy.less}
        {CONTRIBUTION_LEVELS.map((level) => (
          <i key={level} className={`size-3 rounded-[3px] ${level}`} />
        ))}
        {copy.more}
      </p>
    </Reveal>
  );
};
