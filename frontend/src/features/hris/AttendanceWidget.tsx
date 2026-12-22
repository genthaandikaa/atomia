import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { fetchTodayAttendance, type AttendanceRecord } from '@/services/hris';
import { AttendanceModal, type AttendanceAction } from './AttendanceModal';

type TodayState =
  | { status: 'loading' }
  | { status: 'ready'; record: AttendanceRecord }
  | { status: 'failed' };

function formatTime(isoTime: string | null): string {
  if (!isoTime) return '-';

  const time = new Date(isoTime).toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Jakarta',
  });
  return `${time} WIB`;
}

function nextAttendanceAction(record: AttendanceRecord): AttendanceAction | null {
  if (record.check_in_at === null) return 'check-in';
  if (record.check_out_at === null) return 'check-out';
  return null;
}

interface AttendanceSummaryProps {
  record: AttendanceRecord;
  onAction: (action: AttendanceAction) => void;
}

function AttendanceSummary({ record, onAction }: AttendanceSummaryProps) {
  const nextAction = nextAttendanceAction(record);

  return (
    <>
      <dl className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <dt className="text-xs text-ink-secondary">Jam masuk</dt>
          <dd className="mt-1 font-mono text-lg font-semibold tabular-nums text-ink">
            {formatTime(record.check_in_at)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-ink-secondary">Jam pulang</dt>
          <dd className="mt-1 font-mono text-lg font-semibold tabular-nums text-ink">
            {formatTime(record.check_out_at)}
          </dd>
        </div>
      </dl>
      <div className="mt-5">
        {nextAction === 'check-in' && <Button onClick={() => onAction('check-in')}>Catat Jam Masuk</Button>}
        {nextAction === 'check-out' && <Button onClick={() => onAction('check-out')}>Catat Jam Pulang</Button>}
        {nextAction === null && (
          <p className="text-sm text-ink-secondary">Jam masuk dan jam pulang hari ini sudah tercatat.</p>
        )}
      </div>
    </>
  );
}

export function AttendanceWidget() {
  const [today, setToday] = useState<TodayState>({ status: 'loading' });
  const [reloadCount, setReloadCount] = useState(0);
  const [modalAction, setModalAction] = useState<AttendanceAction | null>(null);

  useEffect(() => {
    let active = true;

    fetchTodayAttendance()
      .then((record) => {
        if (active) setToday({ status: 'ready', record });
      })
      .catch(() => {
        if (active) setToday({ status: 'failed' });
      });

    return () => {
      active = false;
    };
  }, [reloadCount]);

  function handleReload() {
    setToday({ status: 'loading' });
    setReloadCount((count) => count + 1);
  }

  return (
    <article className="rounded-[10px] border border-border bg-surface p-6">
      <h3 className="text-base font-semibold text-ink">Absensi Hari Ini</h3>

      {today.status === 'loading' && <p className="mt-4 text-sm text-ink-secondary">Memuat absensi...</p>}

      {today.status === 'failed' && (
        <div className="mt-4 flex flex-col items-start gap-3">
          <p className="text-sm text-danger">Data belum bisa ditampilkan. Muat ulang untuk mencoba lagi.</p>
          <Button variant="secondary" onClick={handleReload}>
            Muat Ulang Data
          </Button>
        </div>
      )}

      {today.status === 'ready' && <AttendanceSummary record={today.record} onAction={setModalAction} />}

      <AttendanceModal
        action={modalAction}
        onClose={() => setModalAction(null)}
        onRecorded={(record) => setToday({ status: 'ready', record })}
      />
    </article>
  );
}
