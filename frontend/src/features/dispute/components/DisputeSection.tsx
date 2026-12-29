import { useState } from 'react';
import { DisputeList } from '@/features/dispute/components/DisputeList';
import { DisputeModal } from '@/features/dispute/components/DisputeModal';
import {
  DISPUTE_EMPTY_BODY,
  DISPUTE_EMPTY_TITLE,
  DISPUTE_LOAD_FAILED_MESSAGE,
} from '@/features/dispute/constants/dispute-messages';
import { useDisputes } from '@/features/dispute/hooks/useDispute';
import { Button } from '@/shared/components/ui/Button';
import { ButtonVariant } from '@/shared/components/ui/button-variants';
import { Spinner } from '@/shared/components/ui/Spinner';

export function DisputeSection() {
  const [open, setOpen] = useState(false);
  const { data, isPending, isError, refetch } = useDisputes();

  return (
    <section aria-labelledby="dispute-heading" className="mt-10 border-t border-border pt-10">
      <h2 id="dispute-heading" className="mb-5 text-sm font-semibold uppercase tracking-wider text-ink-secondary">
        Banding
      </h2>
      <article className="rounded-[10px] border border-border bg-surface p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-ink">Banding Pelanggaran</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Ajukan banding dalam 48 jam sejak pelanggaran dicatat. HRD yang memutuskan hasilnya.
            </p>
          </div>
          <Button onClick={() => setOpen(true)}>Ajukan Banding</Button>
        </div>

        {isPending && (
          <div className="mt-4">
            <Spinner label="Memuat daftar banding..." />
          </div>
        )}

        {isError && (
          <div className="mt-4 flex flex-col items-start gap-3">
            <p className="text-sm text-danger">{DISPUTE_LOAD_FAILED_MESSAGE}</p>
            <Button variant={ButtonVariant.Secondary} onClick={() => void refetch()}>
              Muat Ulang Data
            </Button>
          </div>
        )}

        {!isPending && !isError && data.length === 0 && (
          <div className="mt-4">
            <p className="text-sm font-semibold text-ink">{DISPUTE_EMPTY_TITLE}</p>
            <p className="mt-1 text-sm text-ink-secondary">{DISPUTE_EMPTY_BODY}</p>
          </div>
        )}

        {!isPending && !isError && data.length > 0 && <DisputeList items={data} />}
      </article>
      <DisputeModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
