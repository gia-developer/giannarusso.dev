import { useState } from "react";
import { TryPanel } from "../components/TryPanel";
import { PIPELINE_STAGES } from "../constants";
import { useLanguage } from "../i18n/LanguageContext";

type LogEntry = {
  stage: (typeof PIPELINE_STAGES)[number];
  minutes: number;
};

const INITIAL_LOG: LogEntry[] = [
  { stage: "packed", minutes: 42 },
  { stage: "picked", minutes: 31 },
  { stage: "received", minutes: 5 },
];

const INITIAL_STEP = 2;
const MAX_LOG = 3;
const MINUTES_STEP = 13;

const formatTime = (minutes: number) => `10:${String(minutes).padStart(2, "0")}`;

export const OrderPipeline = () => {
  const { t } = useLanguage();
  const copy = t.work.beeping.demo;
  const [step, setStep] = useState(INITIAL_STEP);
  const [log, setLog] = useState<LogEntry[]>(INITIAL_LOG);

  const last = PIPELINE_STAGES.length - 1;
  const done = step === last;
  const current = PIPELINE_STAGES[step];

  const advance = () => {
    if (done) {
      setStep(0);
      setLog([{ stage: "received", minutes: 5 }]);
      return;
    }
    const next = step + 1;
    setStep(next);
    setLog((entries) => [{ stage: PIPELINE_STAGES[next], minutes: Math.min(59, entries[0].minutes + MINUTES_STEP) }, ...entries].slice(0, MAX_LOG));
  };

  return (
    <TryPanel label={copy.label}>
      <div className="flex items-center gap-3">
        <div className="grow">
          <b className="font-semibold">{copy.order}</b>
          <small className="block text-sm text-ink-600">{copy.orderNote}</small>
        </div>
        <span className="label-mono rounded-full bg-lavender-100 px-3 py-1 text-navy-800">{copy.stages[current].name}</span>
      </div>
      <ol className="grid grid-cols-4 gap-1 min-[360px]:gap-1.5">
        {PIPELINE_STAGES.map((stage, index) => (
          <li
            key={stage}
            className={`flex min-w-0 flex-col gap-2 text-[10px] font-semibold tracking-tighter min-[360px]:text-[11px] min-[360px]:tracking-normal min-[400px]:text-[13px] transition-colors duration-300 sm:text-sm ${index <= step ? "text-ink-900" : "text-ink-600"}`}
          >
            <i className={`h-1.5 rounded-full transition-colors duration-500 ease-soft ${index <= step ? "bg-lavender-600" : "bg-ink-100"}`} />
            {copy.stages[stage].name}
          </li>
        ))}
      </ol>
      <ul className="flex min-h-28 flex-col gap-3">
        {log.map((entry) => (
          <li key={`${entry.stage}-${entry.minutes}`} className="flex animate-pop items-center gap-3 text-sm">
            <i className="size-2.5 flex-none rounded-full bg-neon-600" />
            <span className="grow">{copy.stages[entry.stage].log}</span>
            <em className="label-mono not-italic text-ink-600">{formatTime(entry.minutes)}</em>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={advance}
        className="flex w-full items-center justify-between gap-3 rounded-[28px] bg-ink-900 px-5 py-3.5 text-left text-sm font-semibold text-white transition-transform duration-200 active:scale-[0.98]"
      >
        <span>{done ? copy.done : copy.next(copy.stages[PIPELINE_STAGES[step + 1]].name)}</span>
        <b className="whitespace-nowrap font-semibold text-neon-400">{done ? copy.restart : copy.advance}</b>
      </button>
    </TryPanel>
  );
};
