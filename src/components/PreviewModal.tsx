import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import { EASE_SOFT } from "../constants";
import { useLanguage } from "../i18n/LanguageContext";
import type { DesignFrame } from "../types";
import { Button, LinkButton } from "./Button";

type PreviewModalProps = {
  frame: DesignFrame | null;
  onClose: () => void;
};

export const PreviewModal = ({ frame, onClose }: PreviewModalProps) => {
  const { t } = useLanguage();
  const copy = t.uiDesign;
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!frame) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialogRef.current?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      opener?.focus();
    };
  }, [frame, onClose]);

  return (
    <AnimatePresence>
      {frame && (
        <motion.div
          ref={dialogRef}
          tabIndex={-1}
          role="dialog"
          aria-modal
          aria-label={copy.frames[frame.id]}
          className="fixed inset-0 z-[100] grid place-items-center bg-ink-900/35 outline-none p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-[880px] rounded-[32px] bg-white p-5 text-center shadow-float lg:p-8"
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 10 }}
            transition={{ duration: 0.4, ease: EASE_SOFT }}
            onClick={(event) => event.stopPropagation()}
          >
            <p className="label-mono text-lavender-600">{copy.frames[frame.id]}</p>
            <img
              src={frame.image}
              alt={copy.frames[frame.id]}
              className="mx-auto my-5 block max-h-[64vh] max-w-full rounded-[20px] shadow-soft"
            />
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              {frame.link && (
                <LinkButton href={frame.link.href} target="_blank" rel="noreferrer">
                  {copy.viewOn[frame.link.source]}
                </LinkButton>
              )}
              <Button variant="secondary" icon="×" onClick={onClose}>
                {copy.close}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
