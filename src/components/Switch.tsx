type SwitchProps = {
  checked: boolean;
  label: string;
  onChange: (checked: boolean) => void;
};

export const Switch = ({ checked, label, onChange }: SwitchProps) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={() => onChange(!checked)}
    className={`h-[30px] w-[52px] flex-none rounded-full p-[3px] transition-colors duration-300 ${checked ? "bg-lavender-600" : "bg-ink-100"}`}
  >
    <span
      className={`block size-6 rounded-full bg-white shadow-[0_2px_6px_rgb(20_26_58/0.18)] transition-transform duration-300 ease-soft ${checked ? "translate-x-[22px]" : ""}`}
    />
  </button>
);
