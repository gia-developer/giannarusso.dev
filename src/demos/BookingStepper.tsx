import { motion } from "motion/react";
import { useState } from "react";
import { TryPanel } from "../components/TryPanel";
import { EASE_SOFT, STEPPER_LIMITS } from "../constants";
import { useLanguage } from "../i18n/LanguageContext";
import { clamp } from "../utils/pointer";

export const BookingStepper = () => {
  const { t } = useLanguage();
  const copy = t.work.motelnow.demo;
  const [hours, setHours] = useState(STEPPER_LIMITS.initial);
  const [booked, setBooked] = useState(false);

  const change = (delta: number) => {
    setHours((current) => clamp(current + delta, STEPPER_LIMITS.min, STEPPER_LIMITS.max));
    setBooked(false);
  };

  return (
    <TryPanel label={copy.label}>
      <p className="text-center text-sm text-ink-600">{copy.question}</p>
      <div className="flex items-center justify-center gap-3.5 sm:gap-7">
        <button
          type="button"
          aria-label={copy.less}
          onClick={() => change(-1)}
          className="size-14 flex-none rounded-full bg-ink-50 text-[28px] font-semibold transition-transform duration-150 active:scale-90"
        >
          −
        </button>
        <motion.output
          key={hours}
          initial={{ y: -10, scale: 1.08 }}
          animate={{ y: 0, scale: 1 }}
          transition={{ duration: 0.3, ease: EASE_SOFT }}
          className="block min-w-[90px] text-center font-display text-[40px] leading-none sm:min-w-[150px] sm:text-[72px]"
        >
          {hours} {copy.unit}
        </motion.output>
        <button
          type="button"
          aria-label={copy.more}
          onClick={() => change(1)}
          className="size-14 flex-none rounded-full bg-lavender-600 text-[28px] font-semibold text-white transition-transform duration-150 active:scale-90"
        >
          +
        </button>
      </div>
      <button
        type="button"
        onClick={() => setBooked(true)}
        className="flex w-full items-center justify-between gap-3 rounded-[28px] bg-ink-900 px-5 py-3.5 text-left text-sm font-semibold text-white transition-transform duration-200 active:scale-[0.98]"
      >
        <span>{booked ? copy.booked(hours) : copy.selected(hours)}</span>
        <b className="whitespace-nowrap font-semibold text-neon-400">{booked ? "✓" : copy.book}</b>
      </button>
    </TryPanel>
  );
};
