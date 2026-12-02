import { MotionConfig } from "motion/react";
import { Nav } from "./components/Nav";
import { SkipLink } from "./components/SkipLink";
import { MAIN_ID } from "./constants";
import { LanguageProvider } from "./i18n/LanguageContext";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Experience } from "./sections/Experience";
import { Hero } from "./sections/Hero";
import { Stack } from "./sections/Stack";
import { UiDesign } from "./sections/UiDesign";
import { Work } from "./sections/Work";

export const App = () => (
  <LanguageProvider>
    <MotionConfig reducedMotion="user">
      <SkipLink />
      <Nav />
      <main id={MAIN_ID} tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Work />
        <Experience />
        <Stack />
        <UiDesign />
        <Contact />
      </main>
    </MotionConfig>
  </LanguageProvider>
);
