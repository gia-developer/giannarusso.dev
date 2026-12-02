import { useCallback, useState } from "react";
import { CanvasBoard } from "../components/CanvasBoard";
import { PreviewModal } from "../components/PreviewModal";
import { Reveal } from "../components/Reveal";
import { SectionHeader } from "../components/SectionHeader";
import { useLanguage } from "../i18n/LanguageContext";
import type { DesignFrame } from "../types";
import { useMediaQuery } from "../utils/useMediaQuery";

export const UiDesign = () => {
  const { t } = useLanguage();
  const copy = t.uiDesign;
  const desktop = useMediaQuery("(min-width: 1024px)");
  const [preview, setPreview] = useState<DesignFrame | null>(null);
  const closePreview = useCallback(() => setPreview(null), []);

  return (
    <section id="ui-design" className="bg-periwinkle-50 py-18 lg:py-28">
      <div className="mx-auto max-w-[1288px] px-6">
        <SectionHeader index="05" eyebrow={copy.eyebrow} title={copy.title} accent={copy.accent} lead={copy.lead} />
        <Reveal>
          <CanvasBoard key={desktop ? "desktop" : "mobile"} desktop={desktop} onOpen={setPreview} />
        </Reveal>
      </div>
      <PreviewModal frame={preview} onClose={closePreview} />
    </section>
  );
};
