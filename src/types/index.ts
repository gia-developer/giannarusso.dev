export type Locale = "en" | "es";

export type Dictionary = typeof import("../locales/en").en;

export type SectionId = "about" | "work" | "experience" | "stack" | "ui-design" | "contact";

export type JobId = "hpa" | "beeping" | "buydepa" | "motelnow" | "forma" | "freelance" | "utopix";

export type JobMeta = {
  id: JobId;
  dot: string;
  current?: boolean;
};

export type RoleStep = {
  date: string;
  role: string;
};

export type JobCopy = {
  role: string;
  company: string;
  period: string;
  description: string;
  badge: string;
  steps?: RoleStep[];
};

export type AwardMeta = {
  id: "globant" | "davinci100" | "davinci50";
  badge: string;
};

export type LessonSeed = {
  id: "efi" | "engine" | "wiring";
  thumb: string;
  downloaded: boolean;
  watched: number;
};

export type LessonState = LessonSeed & {
  pending: boolean;
  downloading: boolean;
};

export type FramePlacement = {
  x: number;
  y: number;
  rotation: number;
};

export type FrameLinkSource = "behance" | "x";

export type FrameLink = {
  href: string;
  source: FrameLinkSource;
};

export type DesignFrame = {
  id: "mandraCover" | "plumiCheckout" | "peekapayCover" | "peekapayPeek" | "lumoCover";
  image: string;
  link: FrameLink | null;
  width: number;
  height: number;
  desktop: FramePlacement;
  mobile: FramePlacement;
};

export type CanvasTool = "move" | "hand" | "comment";

export type CanvasView = {
  scale: number;
  x: number;
  y: number;
};

export type CanvasPin = {
  id: number;
  x: number;
  y: number;
};

export type ContributionDay = {
  date: string;
  level: number;
};

export type FormStatus = "idle" | "sending" | "sent" | "error";

export type ContactField = "name" | "email" | "message";

export type ContactValues = Record<ContactField, string>;

export type ContactErrors = Partial<Record<ContactField, "required" | "invalid">>;

export type LogoTheme = "light" | "glass";

export type ChipTone = "light" | "dark";
