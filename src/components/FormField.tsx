import type { ChangeEvent } from "react";
import type { ContactField } from "../types";

type FormFieldProps = {
  name: ContactField;
  label: string;
  placeholder: string;
  value: string;
  error?: string;
  disabled: boolean;
  maxLength: number;
  multiline?: boolean;
  type?: string;
  autoComplete?: string;
  onChange: (name: ContactField, value: string) => void;
};

const BASE =
  "rounded-2xl border bg-ink-50 px-4 py-3.5 font-sans text-base normal-case tracking-normal text-ink-900 outline-none transition placeholder:text-ink-400 disabled:opacity-60";

const TONES = {
  ok: "border-ink-100 focus:border-lavender-600 focus:shadow-[0_0_0_4px_var(--color-lavender-100)]",
  error: "border-rose-600 bg-rose-50 focus:shadow-[0_0_0_4px_var(--color-rose-50)]",
};

export const FormField = ({
  name,
  label,
  placeholder,
  value,
  error,
  disabled,
  maxLength,
  multiline = false,
  type = "text",
  autoComplete,
  onChange,
}: FormFieldProps) => {
  const id = `contact-${name}`;
  const errorId = `${id}-error`;
  const className = `${BASE} ${error ? TONES.error : TONES.ok} ${multiline ? "resize-none" : ""}`;
  const shared = {
    id,
    name,
    value,
    placeholder,
    disabled,
    maxLength,
    className,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : undefined,
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(name, event.target.value),
  };

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="label-mono text-ink-600">
        {label}
      </label>
      {multiline ? <textarea rows={4} {...shared} /> : <input type={type} autoComplete={autoComplete} {...shared} />}
      {error && (
        <p id={errorId} className="flex animate-pop items-center gap-1.5 text-sm text-rose-600">
          <span aria-hidden className="grid size-4 place-items-center rounded-full bg-rose-600 text-[10px] font-bold text-white">
            !
          </span>
          {error}
        </p>
      )}
    </div>
  );
};
