import { useId } from "react";
import { LOGO_G_PATH, LOGO_THEMES, LOGO_VIEWBOX } from "../constants/logo";
import type { LogoTheme } from "../types";

type LogoProps = {
  theme?: LogoTheme;
  className?: string;
};

export const Logo = ({ theme = "light", className }: LogoProps) => {
  const uid = useId().replace(/:/g, "");
  const palette = LOGO_THEMES[theme];
  const gradientId = `${uid}-glass`;
  const shadowId = `${uid}-shadow`;

  return (
    <svg
      viewBox={`0 0 ${LOGO_VIEWBOX} ${LOGO_VIEWBOX}`}
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
      style={{ overflow: "visible" }}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={palette.from} stopOpacity={palette.fromOpacity} />
          <stop offset="1" stopColor={palette.to} stopOpacity={palette.toOpacity} />
        </linearGradient>
        <filter id={shadowId} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="8" stdDeviation="9" floodColor="#6c5ce7" floodOpacity={palette.shadow} />
        </filter>
      </defs>
      <path
        d={LOGO_G_PATH}
        fill={`url(#${gradientId})`}
        stroke="#ffffff"
        strokeOpacity="0.9"
        strokeWidth="1.5"
        strokeLinejoin="round"
        filter={`url(#${shadowId})`}
      />
    </svg>
  );
};
