import {
  LETTERS_EMPTY,
  LETTERS_ERROR,
  LETTERS_HEADING,
  WARNING_LEVEL_LABEL,
} from '@/features/points/constants/points-messages';
import { useWarningLetters } from '@/features/points/hooks/usePoints';
import { formatLedgerDate, visibleLetters } from '@/features/points/services/points.service';
import { Button } from '@/shared/components/ui/Button';
import { ButtonVariant } from '@/shared/components/ui/button-variants';
import { Spinner } from '@/shared/components/ui/Spinner';

export function WarningLettersList() {
  const { data, isPending, isError, refetch } = useWarningLetters();

  return (
    <section
      aria-labelledby="letters-heading"
      className="rounded-[10px] border border-border bg-surface p-6"
    >
      <h2 id="letters-heading" className="text-base font-semibold text-ink">
        {LETTERS_HEADING}
      </h2>

      {isPending && (
        <div className="mt-4">
          <Spinner label="Memuat surat peringatan..." />
        </div>
      )}

      {isError && (
        <div className="mt-4 flex flex-col items-start gap-3">
          <p className="text-sm text-danger">{LETTERS_ERROR}</p>
          <Button variant={ButtonVariant.Secondary} onClick={() => void refetch()}>
            Muat Ulang Data
          </Button>
        </div>
      )}

      {!isPending && !isError && visibleLetters(data).length === 0 && (
        <p className="mt-3 text-sm text-ink-secondary">{LETTERS_EMPTY}</p>
      )}

      {!isPending && !isError && visibleLetters(data).length > 0 && (
        <ul className="mt-4 flex flex-col gap-3">
          {visibleLetters(data).map((letter) => (
            <li key={letter.id} className="rounded-lg border border-border bg-canvas p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-ink">{WARNING_LEVEL_LABEL[letter.level]}</p>
                <p className="text-xs font-medium text-ink-secondary">
                  {letter.acknowledged_at ? 'Sudah diakui' : 'Menunggu pengakuan'}
                </p>
              </div>
              <p className="mt-1 text-xs text-ink-secondary">
                Terbit {formatLedgerDate(letter.issued_at)}
                {letter.acknowledged_at && ` · Diakui ${formatLedgerDate(letter.acknowledged_at)}`}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
