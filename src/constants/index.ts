import type { AwardMeta, DesignFrame, JobMeta, LessonSeed, SectionId } from "../types";

export const MAIN_ID = "main";

export const HERO_MEDIA = {
  video: "/video/hero.mp4",
  poster: "/img/hero-poster.jpg",
};

export const SECTION_IDS: SectionId[] = ["about", "work", "experience", "stack", "ui-design", "contact"];

export const LINKS = {
  x: "https://x.com/airulopoda_GBR",
  github: "https://github.com/gia-developer",
  linkedin: "https://www.linkedin.com/in/gianna-russo/",
  behance: "https://www.behance.net/gianna-russo",
  behancePeekapay: "https://www.behance.net/gallery/258546321/Peekapay-Mobile-App-Brand-Identity",
  behancePlumi: "https://www.behance.net/gallery/258679067/Plumi-Credit-Card-Checkout-Brand-Identity",
  behanceMandra: "https://www.behance.net/gallery/259349817/Mandra-UI-Fintech-UI-kit-for-AI-agent-payments",
  xPeekapayPeek: "https://x.com/airulopoda_GBR/status/2122270505717960987",
  cv: { en: "/cv-en.pdf", es: "/cv-es.pdf" },
};

export const GITHUB_USER = "gia-developer";

export const CONTRIBUTIONS_URL = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`;

export const FORM_ENDPOINT = "/api/contact";

export const FORM_LIMITS = { name: 100, email: 200, message: 5000 };

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ROLE_INTERVAL_MS = 1800;

export const EASE_SOFT = [0.2, 0.8, 0.2, 1] as const;

export const JOBS: JobMeta[] = [
  { id: "hpa", dot: "bg-lavender-400", current: true },
  { id: "beeping", dot: "bg-bubblegum-400" },
  { id: "buydepa", dot: "bg-periwinkle-400" },
  { id: "motelnow", dot: "bg-cloud-400" },
  { id: "forma", dot: "bg-neon-400" },
  { id: "freelance", dot: "bg-lavender-100" },
  { id: "utopix", dot: "bg-ink-100" },
];

export const AWARDS: AwardMeta[] = [
  { id: "globant", badge: "bg-neon-400" },
  { id: "davinci100", badge: "bg-bubblegum-400" },
  { id: "davinci50", badge: "bg-cloud-400" },
];

export const DESIGN_STACK = ["Figma", "UI Design", "Graphic Design", "Illustrator", "Photoshop", "Brand manuals"];

export const CODE_STACK = [
  "React Native",
  "React",
  "JavaScript",
  "TypeScript",
  "HTML",
  "CSS",
  "SASS",
  "Less",
  "Tailwind",
  "Silverstripe",
  "PHP",
  "MySQL",
  "Git",
  "Jira",
  "Scrum",
  "Agile methodologies",
];

export const CONTRIBUTION_LEVELS = ["bg-ink-100", "bg-lavender-100", "bg-lavender-400", "bg-lavender-500", "bg-lavender-600"];

export const LESSONS: LessonSeed[] = [
  { id: "efi", thumb: "bg-lavender-600", downloaded: true, watched: 60 },
  { id: "engine", thumb: "bg-periwinkle-400", downloaded: true, watched: 0 },
  { id: "wiring", thumb: "bg-bubblegum-400", downloaded: false, watched: 0 },
];

export const LESSON_STEP = 35;

export const PIPELINE_STAGES = ["received", "picked", "packed", "shipped"] as const;

export const STEPPER_LIMITS = { min: 1, max: 12, initial: 3 };

export const CANVAS_ZOOM = { min: 0.5, max: 1.5, step: 0.25 };

export const MOBILE_FRAME_SCALE = 0.6;

export const DESIGN_FRAMES: DesignFrame[] = [
  {
    id: "mandraCover",
    image: "/img/mandra-cover.jpg",
    link: { href: LINKS.behanceMandra, source: "behance" },
    width: 380,
    height: 297,
    desktop: { x: 56, y: 72, rotation: -2 },
    mobile: { x: 8, y: 48, rotation: -2 },
  },
  {
    id: "plumiCheckout",
    image: "/img/plumi-checkout.jpg",
    link: { href: LINKS.behancePlumi, source: "behance" },
    width: 300,
    height: 208,
    desktop: { x: 500, y: 96, rotation: 3 },
    mobile: { x: 156, y: 300, rotation: 3 },
  },
  {
    id: "peekapayCover",
    image: "/img/peekapay-cover.jpg",
    link: { href: LINKS.behancePeekapay, source: "behance" },
    width: 260,
    height: 203,
    desktop: { x: 900, y: 64, rotation: -4 },
    mobile: { x: 6, y: 244, rotation: -4 },
  },
  {
    id: "peekapayPeek",
    image: "/img/peekapay-peek.jpg",
    link: { href: LINKS.xPeekapayPeek, source: "x" },
    width: 320,
    height: 180,
    desktop: { x: 900, y: 360, rotation: 5 },
    mobile: { x: 146, y: 532, rotation: 5 },
  },
  {
    id: "lumoCover",
    image: "/img/lumo-cover.jpg",
    link: null,
    width: 300,
    height: 235,
    desktop: { x: 572, y: 340, rotation: -3 },
    mobile: { x: 8, y: 396, rotation: -3 },
  },
];
