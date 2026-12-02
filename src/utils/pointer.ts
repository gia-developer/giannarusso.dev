import type { PointerEvent as ReactPointerEvent } from "react";

const DRAG_THRESHOLD = 4;

export const trackPointer = (
  event: ReactPointerEvent<HTMLElement>,
  onMove: (dx: number, dy: number) => void,
  onEnd: (moved: boolean) => void,
) => {
  const target = event.currentTarget;
  const startX = event.clientX;
  const startY = event.clientY;
  let moved = false;

  target.setPointerCapture(event.pointerId);

  const handleMove = (moveEvent: PointerEvent) => {
    const dx = moveEvent.clientX - startX;
    const dy = moveEvent.clientY - startY;
    if (Math.abs(dx) + Math.abs(dy) > DRAG_THRESHOLD) moved = true;
    if (moved) onMove(dx, dy);
  };

  const handleEnd = () => {
    target.removeEventListener("pointermove", handleMove);
    target.removeEventListener("pointerup", handleEnd);
    target.removeEventListener("pointercancel", handleEnd);
    onEnd(moved);
  };

  target.addEventListener("pointermove", handleMove);
  target.addEventListener("pointerup", handleEnd);
  target.addEventListener("pointercancel", handleEnd);
};

export const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
