import type { ReactNode } from "react";
import { useLanguage } from "../i18n/LanguageContext";

type TryPanelProps = {
  label: string;
  children: ReactNode;
  className?: string;
};

export const TryPanel = ({ label, children, className = "" }: TryPanelProps) => {
  const { t } = useLanguage();

  return (
    <div
      className={`flex min-w-0 flex-col gap-[18px] rounded-[22px] border border-ink-100 bg-white px-3 py-5 shadow-soft sm:rounded-[28px] sm:p-7 ${className}`}
    >
      <div className="label-mono flex items-center justify-between gap-3 text-right text-ink-400">
        <span className="inline-flex flex-none items-center gap-2 whitespace-nowrap rounded-full bg-neon-400 py-[5px] pl-2.5 pr-3 text-ink-900">
          <i className="size-2 animate-blink rounded-full bg-ink-900" />
          {t.work.tryIt}
        </span>
        {label}
      </div>
      {children}
    </div>
  );
};
