import { cn } from '@/shared/lib/utils';

interface SpinnerProps {
  label?: string;
  className?: string;
}

export function Spinner({ label = 'Memuat data...', className }: SpinnerProps) {
  return (
    <div role="status" aria-live="polite" className={cn('inline-flex items-center gap-2 text-sm text-ink-secondary', className)}>
      <span
        aria-hidden="true"
        className="h-4 w-4 animate-spin rounded-full border-2 border-border border-t-brand"
      />
      <span>{label}</span>
    </div>
  );
}
