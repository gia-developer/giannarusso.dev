import { motion } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";
import { CANVAS_ZOOM, DESIGN_FRAMES, MOBILE_FRAME_SCALE } from "../constants";
import { useLanguage } from "../i18n/LanguageContext";
import type { CanvasPin, CanvasTool, CanvasView, DesignFrame, FramePlacement } from "../types";
import { clamp, trackPointer } from "../utils/pointer";

type CanvasBoardProps = {
  desktop: boolean;
  onOpen: (frame: DesignFrame) => void;
};

type Placements = Record<DesignFrame["id"], FramePlacement>;

const DESKTOP_WIDTH = 1240;
const MOBILE_WIDTH = 342;
const TOOLS: CanvasTool[] = ["move", "hand", "comment"];
const INITIAL_VIEW: CanvasView = { scale: 1, x: 0, y: 0 };
const MAX_TILT = 10;

const initialPlacements = (desktop: boolean) =>
  Object.fromEntries(DESIGN_FRAMES.map((frame) => [frame.id, desktop ? frame.desktop : frame.mobile])) as Placements;

const CursorArrow = ({ fill, stroke }: { fill: string; stroke: string }) => (
  <svg width="22" height="26" viewBox="0 0 22 26" className="block">
    <path d="M3 2V21L8 16L12 24L15 22.5L11 15H18Z" fill={fill} stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

export const CanvasBoard = ({ desktop, onOpen }: CanvasBoardProps) => {
  const { t } = useLanguage();
  const copy = t.uiDesign;
  const boardRef = useRef<HTMLDivElement>(null);
  const youRef = useRef<HTMLDivElement>(null);
  const pinId = useRef(0);
  const [tool, setTool] = useState<CanvasTool>("move");
  const [view, setView] = useState<CanvasView>(INITIAL_VIEW);
  const [fit, setFit] = useState(1);
  const [placements, setPlacements] = useState<Placements>(() => initialPlacements(desktop));
  const [order, setOrder] = useState<DesignFrame["id"][]>(() => DESIGN_FRAMES.map((frame) => frame.id));
  const [dragging, setDragging] = useState<DesignFrame["id"] | null>(null);
  const [panning, setPanning] = useState(false);
  const [pins, setPins] = useState<CanvasPin[]>([]);

  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    const base = desktop ? DESKTOP_WIDTH : MOBILE_WIDTH;
    const observer = new ResizeObserver(([entry]) => setFit(Math.min(desktop ? 1 : 1.5, entry.contentRect.width / base)));
    observer.observe(board);
    return () => observer.disconnect();
  }, [desktop]);

  const zoom = view.scale * fit;
  const frameScale = desktop ? 1 : MOBILE_FRAME_SCALE;

  const handleFrameDown = (event: ReactPointerEvent<HTMLElement>, frame: DesignFrame) => {
    if (tool !== "move") return;
    event.stopPropagation();
    const origin = placements[frame.id];
    setOrder((current) => [...current.filter((id) => id !== frame.id), frame.id]);
    trackPointer(
      event,
      (dx, dy) => {
        setDragging(frame.id);
        setPlacements((current) => ({
          ...current,
          [frame.id]: { x: origin.x + dx / zoom, y: origin.y + dy / zoom, rotation: clamp(dx / 30, -MAX_TILT, MAX_TILT) },
        }));
      },
      (moved) => {
        setDragging(null);
        if (!moved) onOpen(frame);
      },
    );
  };

  const handleFrameKey = (event: ReactKeyboardEvent<HTMLElement>, frame: DesignFrame) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    onOpen(frame);
  };

  const handleBoardDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    const board = boardRef.current;
    if (!board) return;
    if (tool === "hand") {
      const origin = view;
      setPanning(true);
      trackPointer(
        event,
        (dx, dy) => setView({ ...origin, x: origin.x + dx, y: origin.y + dy }),
        () => setPanning(false),
      );
    }
    if (tool === "comment") {
      const rect = board.getBoundingClientRect();
      pinId.current += 1;
      setPins((current) => [
        ...current,
        { id: pinId.current, x: (event.clientX - rect.left - view.x) / zoom, y: (event.clientY - rect.top - view.y) / zoom - 28 },
      ]);
    }
  };

  const handleBoardMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const board = boardRef.current;
    const you = youRef.current;
    if (!board || !you) return;
    const rect = board.getBoundingClientRect();
    you.style.transform = `translate(${event.clientX - rect.left}px, ${event.clientY - rect.top}px)`;
  };

  const changeZoom = (direction: number) =>
    setView((current) => ({
      ...current,
      scale: clamp(Number((current.scale + CANVAS_ZOOM.step * direction).toFixed(2)), CANVAS_ZOOM.min, CANVAS_ZOOM.max),
    }));

  const youLabel = tool === "hand" ? copy.cursors.panning : tool === "comment" ? copy.cursors.commenting : copy.cursors.you;

  return (
    <div
      ref={boardRef}
      onPointerDown={handleBoardDown}
      onPointerMove={handleBoardMove}
      className={`canvas-grid group/board relative mt-9 h-[600px] overflow-hidden rounded-[32px] border border-ink-100 lg:mt-14 lg:h-[680px] lg:cursor-none ${tool === "hand" ? "touch-none" : "touch-pan-y"}`}
    >
      <div
        className={`absolute inset-0 origin-top-left ${panning ? "" : "transition-transform duration-300 ease-soft"}`}
        style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${zoom})` }}
      >
        {DESIGN_FRAMES.map((frame) => {
          const placement = placements[frame.id];
          const isDragging = dragging === frame.id;
          return (
            <div
              key={frame.id}
              role="button"
              tabIndex={0}
              aria-label={copy.frames[frame.id]}
              onPointerDown={(event) => handleFrameDown(event, frame)}
              onKeyDown={(event) => handleFrameKey(event, frame)}
              className={`group/frame absolute w-max select-none touch-none ${isDragging ? "" : "transition-transform duration-300 ease-soft"}`}
              style={{
                left: placement.x,
                top: placement.y,
                zIndex: order.indexOf(frame.id) + 1,
                transform: `rotate(${placement.rotation}deg) scale(${isDragging ? 1.04 : 1})`,
              }}
            >
              <p className="label-mono mb-2 hidden text-ink-600 group-hover/frame:text-lavender-600 lg:block">
                {copy.frames[frame.id]}
              </p>
              <img
                src={frame.image}
                alt=""
                draggable={false}
                width={frame.width * frameScale}
                height={frame.height * frameScale}
                className={`block max-w-none rounded-[20px] object-cover outline-2 outline-transparent transition-shadow duration-300 group-hover/frame:outline-periwinkle-400 ${isDragging ? "shadow-float" : "shadow-soft"}`}
                style={{ width: frame.width * frameScale, height: frame.height * frameScale }}
              />
            </div>
          );
        })}
        {pins.map((pin) => (
          <div
            key={pin.id}
            onPointerDown={(event) => event.stopPropagation()}
            className="absolute z-20 flex animate-pop items-start gap-2"
            style={{ left: pin.x, top: pin.y }}
          >
            <i className="size-7 flex-none rounded-[50%_50%_50%_4px] border-2 border-white bg-lavender-600 shadow-soft" />
            <div
              contentEditable
              suppressContentEditableWarning
              data-placeholder={copy.pinPlaceholder}
              ref={(node) => node?.focus()}
              className="min-w-[130px] max-w-[220px] cursor-text rounded-[14px] border border-ink-100 bg-white px-3 py-2 text-sm shadow-soft outline-none empty:before:text-ink-600 empty:before:content-[attr(data-placeholder)]"
            />
          </div>
        ))}
      </div>

      <p className="pointer-events-none absolute left-3 top-3 z-30 rounded-full bg-neon-400 px-3.5 py-1.5 text-sm font-semibold lg:left-5 lg:top-5">
        {copy.hints[tool]}
      </p>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute z-30"
        animate={{ left: ["22%", "44%", "64%", "32%", "22%"], top: ["73%", "62%", "79%", "82%", "73%"] }}
        transition={{ duration: 12, ease: "easeInOut", repeat: Infinity }}
      >
        <CursorArrow fill="#6C5CE7" stroke="#fff" />
        <span className="absolute left-4 top-[22px] whitespace-nowrap rounded-full bg-lavender-600 px-2.5 py-1 text-sm font-semibold text-white">
          {copy.cursors.gianna}
        </span>
      </motion.div>

      <p className="pointer-events-none absolute bottom-[86px] left-1/4 z-30 hidden rounded-2xl bg-ink-900 px-3.5 py-2.5 text-sm font-semibold text-white lg:block">
        {copy.bubble}
      </p>

      <div
        ref={youRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-40 hidden opacity-0 transition-opacity duration-200 group-hover/board:opacity-100 lg:block"
      >
        <CursorArrow fill="#E3FC87" stroke="#141A3A" />
        <span className="absolute left-4 top-[22px] whitespace-nowrap rounded-full bg-neon-400 px-2.5 py-1 text-sm font-semibold">
          {youLabel}
        </span>
      </div>

      <div
        onPointerDown={(event) => event.stopPropagation()}
        className="absolute bottom-4 left-1/2 z-40 flex -translate-x-1/2 cursor-default items-center gap-1 rounded-full border border-ink-100 bg-white p-1.5 shadow-soft"
      >
        {TOOLS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={tool === item}
            onClick={() => setTool(item)}
            className={`rounded-full px-3.5 py-2 text-sm font-semibold transition-colors duration-200 ${tool === item ? "bg-ink-900 text-white" : "text-ink-600 hover:bg-ink-50"}`}
          >
            {copy.tools[item]}
          </button>
        ))}
        <span className="mx-1 hidden h-5 w-px bg-ink-100 lg:block" />
        <button
          type="button"
          aria-label={copy.zoomOut}
          onClick={() => changeZoom(-1)}
          className="hidden rounded-full px-3.5 py-2 text-sm font-semibold text-ink-600 hover:bg-ink-50 lg:block"
        >
          −
        </button>
        <button
          type="button"
          aria-label={copy.resetView}
          onClick={() => setView(INITIAL_VIEW)}
          className="hidden min-w-[58px] rounded-full px-2 py-2 text-center text-sm font-semibold text-ink-600 hover:bg-ink-50 lg:block"
        >
          {Math.round(view.scale * 100)}%
        </button>
        <button
          type="button"
          aria-label={copy.zoomIn}
          onClick={() => changeZoom(1)}
          className="hidden rounded-full px-3.5 py-2 text-sm font-semibold text-ink-600 hover:bg-ink-50 lg:block"
        >
          +
        </button>
      </div>
    </div>
  );
};
