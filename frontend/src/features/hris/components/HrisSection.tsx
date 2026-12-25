import { useState } from 'react';
import { AttendanceWidget } from '@/features/hris/components/AttendanceWidget';
import { LeaveModal } from '@/features/hris/components/LeaveModal';
import { OvertimeModal } from '@/features/hris/components/OvertimeModal';
import { Button } from '@/shared/components/ui/Button';
import { ButtonVariant } from '@/shared/components/ui/button-variants';

export function HrisSection() {
  const [leaveOpen, setLeaveOpen] = useState(false);
  const [overtimeOpen, setOvertimeOpen] = useState(false);

  return (
    <section aria-labelledby="hris-heading" className="mt-10 border-t border-border pt-10">
      <h2 id="hris-heading" className="mb-5 text-sm font-semibold uppercase tracking-wider text-ink-secondary">
        Kehadiran
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <AttendanceWidget />
        <article className="rounded-[10px] border border-border bg-surface p-6">
          <h3 className="text-base font-semibold text-ink">Pengajuan</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            Ajukan cuti atau lembur. Atasan akan meninjau pengajuanmu.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button onClick={() => setLeaveOpen(true)}>Ajukan Cuti</Button>
            <Button variant={ButtonVariant.Secondary} onClick={() => setOvertimeOpen(true)}>
              Ajukan Lembur
            </Button>
          </div>
        </article>
      </div>

      <LeaveModal open={leaveOpen} onClose={() => setLeaveOpen(false)} />
      <OvertimeModal open={overtimeOpen} onClose={() => setOvertimeOpen(false)} />
    </section>
  );
}
