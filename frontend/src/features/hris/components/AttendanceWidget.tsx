import { useState } from 'react';
import { AttendanceModal } from '@/features/hris/components/AttendanceModal';
import { AttendanceAction, type AttendanceActionType } from '@/features/hris/constants/work-modes';
import { useTodayAttendance } from '@/features/hris/hooks/useAttendance';
import {
  formatAttendanceTime,
  resolveNextAttendanceAction,
} from '@/features/hris/services/hris-time.service';
import type { AttendanceRecord } from '@/features/hris/types/hris.type';
import { Button } from '@/shared/components/ui/Button';
import { ButtonVariant } from '@/shared/components/ui/button-variants';
import { Spinner } from '@/shared/components/ui/Spinner';

interface AttendanceSummaryProps {
  record: AttendanceRecord;
  onAction: (action: AttendanceActionType) => void;
}

function AttendanceSummary({ record, onAction }: AttendanceSummaryProps) {
  const nextAction = resolveNextAttendanceAction(record);

  return (
    <>
      <dl className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <dt className="text-xs text-ink-secondary">Jam masuk</dt>
          <dd className="mt-1 font-mono text-lg font-semibold tabular-nums text-ink">
            {formatAttendanceTime(record.check_in_at)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-ink-secondary">Jam pulang</dt>
          <dd className="mt-1 font-mono text-lg font-semibold tabular-nums text-ink">
            {formatAttendanceTime(record.check_out_at)}
          </dd>
        </div>
      </dl>
      <div className="mt-5">
        {nextAction === AttendanceAction.CheckIn && (
          <Button onClick={() => onAction(AttendanceAction.CheckIn)}>Catat Jam Masuk</Button>
        )}
        {nextAction === AttendanceAction.CheckOut && (
          <Button onClick={() => onAction(AttendanceAction.CheckOut)}>Catat Jam Pulang</Button>
        )}
        {nextAction === null && (
          <p className="text-sm text-ink-secondary">Jam masuk dan jam pulang hari ini sudah tercatat.</p>
        )}
      </div>
    </>
  );
}

export function AttendanceWidget() {
  const [modalAction, setModalAction] = useState<AttendanceActionType | null>(null);
  const { data: record, isPending, isError, refetch } = useTodayAttendance();

  return (
    <article className="rounded-[10px] border border-border bg-surface p-6">
      <h3 className="text-base font-semibold text-ink">Absensi Hari Ini</h3>

      {isPending && (
        <div className="mt-4">
          <Spinner label="Memuat absensi..." />
        </div>
      )}

      {isError && (
        <div className="mt-4 flex flex-col items-start gap-3">
          <p className="text-sm text-danger">Data belum bisa ditampilkan. Muat ulang untuk mencoba lagi.</p>
          <Button variant={ButtonVariant.Secondary} onClick={() => void refetch()}>
            Muat Ulang Data
          </Button>
        </div>
      )}

      {!isPending && !isError && record && (
        <AttendanceSummary record={record} onAction={setModalAction} />
      )}

      <AttendanceModal action={modalAction} onClose={() => setModalAction(null)} />
    </article>
  );
}
