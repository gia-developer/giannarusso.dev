import type { ReactNode } from "react";
import { CHIP_TONES } from "../constants/chip";
import type { ChipTone } from "../types";

type ChipProps = {
  children: ReactNode;
  className?: string;
  tone?: ChipTone;
};

export const Chip = ({ children, className = "", tone = "light" }: ChipProps) => (
  <span
    className={`label-mono inline-flex whitespace-nowrap rounded-full border px-3 py-1.5 ${CHIP_TONES[tone]} ${className}`}
  >
    {children}
  </span>
);
