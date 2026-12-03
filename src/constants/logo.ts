import type { LogoTheme } from "../types";

export const LOGO_VIEWBOX = 120;

export const LOGO_G_PATH =
  "M92.53 27.47 A46 46 0 1 0 105.6 54 H60 V72 H83.07 A26 26 0 1 1 78.38 41.62 Z";

export const LOGO_SUN = { cx: 60, cy: 60, r: 26.4 };

export const LOGO_THEMES: Record<
  LogoTheme,
  { sun: string; from: string; fromOpacity: number; to: string; toOpacity: number; shadow: number }
> = {
  light: { sun: "#d9f56a", from: "#9b8aff", fromOpacity: 0.62, to: "#ffb2f7", toOpacity: 0.42, shadow: 0.22 },
  glass: { sun: "#e3fc87", from: "#ffffff", fromOpacity: 0.62, to: "#ffffff", toOpacity: 0.3, shadow: 0.2 },
};
