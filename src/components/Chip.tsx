import type { ReactNode } from "react";

type ChipProps = {
  children: ReactNode;
  className?: string;
};

export const Chip = ({ children, className = "" }: ChipProps) => (
  <span
    className={`label-mono inline-flex whitespace-nowrap rounded-full border border-ink-100 bg-white/80 px-3 py-1.5 text-ink-600 ${className}`}
  >
    {children}
  </span>
);
