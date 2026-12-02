import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { clamp, trackPointer } from "../utils/pointer";

type SlideToSayHiProps = {
  label: string;
  onComplete: () => void;
};

const KNOB = 64;
const INSET = 8;
const COMPLETE_RATIO = 0.85;

export const SlideToSayHi = ({ label, onComplete }: SlideToSayHiProps) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [max, setMax] = useState(1);

  const handleDown = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const track = trackRef.current;
    if (!track) return;
    const limit = track.clientWidth - KNOB - INSET * 2;
    let latest = 0;
    setMax(limit);
    setDragging(true);
    trackPointer(
      event,
      (dx) => {
        latest = clamp(dx, 0, limit);
        setOffset(latest);
      },
      () => {
        setDragging(false);
        if (latest > limit * COMPLETE_RATIO) onComplete();
        else setOffset(0);
      },
    );
  };

  const handleKey = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Enter" || event.key === " " || event.key === "ArrowRight") {
      event.preventDefault();
      onComplete();
    }
  };

  const ease = dragging ? "" : "transition-all duration-400 ease-soft";

  return (
    <div ref={trackRef} className="relative h-20 w-full max-w-[480px] select-none overflow-hidden rounded-full bg-ink-900 font-medium text-white touch-none">
      <div className={`absolute inset-y-0 left-0 rounded-full bg-lavender-600/90 ${ease}`} style={{ width: offset + KNOB + INSET * 2 }} />
      <span
        className="pointer-events-none absolute inset-0 grid place-items-center pl-[60px]"
        style={{ opacity: 1 - offset / max }}
      >
        {label}
      </span>
      <button
        type="button"
        aria-label={label}
        onPointerDown={handleDown}
        onKeyDown={handleKey}
        className={`absolute left-2 top-2 grid size-16 cursor-grab place-items-center rounded-full bg-neon-400 text-[22px] text-ink-900 active:cursor-grabbing ${ease}`}
        style={{ transform: `translateX(${offset}px)` }}
      >
        <span className={dragging || offset > 0 ? "" : "animate-nudge"}>→</span>
      </button>
    </div>
  );
};
