import { useEffect, useRef, useState } from "react";
import { Switch } from "../components/Switch";
import { TryPanel } from "../components/TryPanel";
import { LESSONS, LESSON_STEP } from "../constants";
import { useLanguage } from "../i18n/LanguageContext";
import type { LessonState } from "../types";

const DOWNLOAD_MS = 1200;
const SYNC_MS = 600;

const initialLessons = (): LessonState[] => LESSONS.map((lesson) => ({ ...lesson, pending: false, downloading: false }));

export const OfflineLessons = () => {
  const { t } = useLanguage();
  const copy = t.work.hpa.demo;
  const [offline, setOffline] = useState(true);
  const [lessons, setLessons] = useState<LessonState[]>(initialLessons);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), []);

  const update = (id: LessonState["id"], patch: Partial<LessonState>) =>
    setLessons((current) => current.map((lesson) => (lesson.id === id ? { ...lesson, ...patch } : lesson)));

  const schedule = (callback: () => void, delay: number) => {
    timers.current.push(window.setTimeout(callback, delay));
  };

  const play = (lesson: LessonState) => {
    if (!lesson.downloaded && offline) return;
    update(lesson.id, {
      watched: Math.min(100, lesson.watched + LESSON_STEP),
      pending: offline ? true : lesson.pending,
    });
  };

  const download = (lesson: LessonState) => {
    if (offline || lesson.downloaded || lesson.downloading) return;
    update(lesson.id, { downloading: true });
    schedule(() => update(lesson.id, { downloading: false, downloaded: true }), DOWNLOAD_MS);
  };

  const toggleOffline = (next: boolean) => {
    setOffline(next);
    if (next) return;
    lessons
      .filter((lesson) => lesson.pending)
      .forEach((lesson, index) => schedule(() => update(lesson.id, { pending: false }), SYNC_MS * (index + 1)));
  };

  const waiting = lessons.filter((lesson) => lesson.pending).length;

  const statusOf = (lesson: LessonState) => {
    if (lesson.downloading) return { text: copy.downloading, tone: "border-ink-100 text-ink-600" };
    if (!lesson.downloaded && offline) return { text: copy.needsWifi, tone: "border-ink-100 text-ink-600 opacity-50" };
    if (!lesson.downloaded) return { text: copy.download, tone: "border-ink-900 bg-ink-900 text-white cursor-pointer" };
    if (lesson.pending) return { text: copy.savedOnDevice, tone: "border-bubblegum-50 bg-bubblegum-50 text-ink-600" };
    return { text: copy.downloaded, tone: "border-neon-50 bg-neon-50 text-ink-600" };
  };

  const barText = offline
    ? waiting
      ? copy.savedCount(waiting)
      : copy.tapToWatch
    : waiting
      ? copy.syncing
      : copy.synced;

  return (
    <TryPanel label={copy.label}>
      <div className="flex flex-wrap items-center gap-3 rounded-[18px] bg-ink-50 px-4 py-3.5 font-medium">
        <span className="grow">{copy.airplane}</span>
        <span className="label-mono order-last rounded-full bg-neon-50 px-2.5 py-[3px] text-[11px] text-ink-600 sm:order-none">
          {offline ? copy.signedOffline : copy.signedOnline}
        </span>
        <Switch checked={offline} label={copy.airplane} onChange={toggleOffline} />
      </div>
      <ul className="flex flex-col gap-3.5">
        {lessons.map((lesson) => {
          const status = statusOf(lesson);
          const canPlay = lesson.downloaded || !offline;
          const canDownload = !offline && !lesson.downloaded && !lesson.downloading;
          const lessonCopy = copy.lessons[lesson.id];
          return (
            <li key={lesson.id} className="grid grid-cols-[44px_1fr] items-center gap-x-3 gap-y-2 sm:grid-cols-[44px_1fr_auto]">
              <button
                type="button"
                aria-label={`${copy.play} ${lessonCopy.title}`}
                disabled={!canPlay}
                onClick={() => play(lesson)}
                className={`grid size-11 place-items-center rounded-xl text-white transition-transform duration-200 ease-soft active:scale-90 disabled:cursor-not-allowed disabled:opacity-45 ${lesson.thumb}`}
              >
                ▶
              </button>
              <div>
                <b className="block text-sm font-semibold">{lessonCopy.course}</b>
                <small className="block text-xs text-ink-600">
                  {lessonCopy.title} · {lesson.watched}% {copy.watched}
                </small>
                <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-ink-100">
                  <i
                    className="block h-full rounded-full bg-lavender-600 transition-[width] duration-500 ease-soft"
                    style={{ width: `${lesson.watched}%` }}
                  />
                </div>
              </div>
              <button
                type="button"
                disabled={!canDownload}
                onClick={() => download(lesson)}
                className={`col-start-2 justify-self-start whitespace-nowrap rounded-full border px-2.5 py-[5px] font-mono text-[11px] font-medium uppercase tracking-[0.06em] sm:col-start-3 sm:justify-self-end ${status.tone}`}
              >
                {status.text}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="flex items-center justify-between gap-3 rounded-[28px] bg-ink-900 px-5 py-3.5 text-sm font-semibold text-white">
        <span>{barText}</span>
        <b className="font-semibold text-neon-400">{offline ? copy.offline : copy.online}</b>
      </div>
    </TryPanel>
  );
};
