import { useState } from 'react';
import { BlockerModal } from '@/features/blocker/components/BlockerModal';
import { Button } from '@/shared/components/ui/Button';

export function BlockerSection() {
  const [open, setOpen] = useState(false);

  return (
    <section aria-labelledby="blocker-heading" className="mt-10 border-t border-border pt-10">
      <h2 id="blocker-heading" className="mb-5 text-sm font-semibold uppercase tracking-wider text-ink-secondary">
        Hambatan Kerja
      </h2>
      <article className="rounded-[10px] border border-border bg-surface p-6">
        <h3 className="text-base font-semibold text-ink">Laporkan Blocker</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
          Laporkan hambatan yang menahan pekerjaanmu. Blocker yang dilaporkan melindungi tugasmu dari penalti
          sore.
        </p>
        <div className="mt-5">
          <Button onClick={() => setOpen(true)}>Laporkan Blocker</Button>
        </div>
      </article>
      <BlockerModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
