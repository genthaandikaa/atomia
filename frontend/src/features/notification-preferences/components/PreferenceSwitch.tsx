interface PreferenceSwitchProps {
  label: string;
  checked: boolean;
  saving: boolean;
  onToggle: () => void;
}

export function PreferenceSwitch({ label, checked, saving, onToggle }: PreferenceSwitchProps) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-canvas px-3 py-2.5">
      <span className="text-sm font-medium text-ink">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={saving}
        onClick={onToggle}
        className={
          checked
            ? 'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full bg-brand transition-colors disabled:opacity-60'
            : 'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full bg-ink-muted transition-colors disabled:opacity-60'
        }
      >
        <span
          aria-hidden="true"
          className={
            checked
              ? 'inline-block size-5 translate-x-5 rounded-full bg-white transition-transform'
              : 'inline-block size-5 translate-x-0.5 rounded-full bg-white transition-transform'
          }
        />
      </button>
    </div>
  );
}
