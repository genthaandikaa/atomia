import type { PairingCodeDisplayProps } from '@/features/pairing/types/pairing-components.type';

export function PairingCodeDisplay({ code, instruction }: PairingCodeDisplayProps) {
  return (
    <div className="mt-4 rounded-lg border border-brand bg-brand-soft p-4">
      <p className="text-xs font-semibold text-ink-secondary">Kode pairing</p>
      <p
        aria-label={`Kode pairing ${code.split('').join(' ')}`}
        className="mt-1 font-mono text-3xl font-semibold tracking-[0.3em] tabular-nums text-ink"
      >
        {code}
      </p>
      <p className="mt-2 text-sm text-ink-secondary">{instruction}</p>
    </div>
  );
}
