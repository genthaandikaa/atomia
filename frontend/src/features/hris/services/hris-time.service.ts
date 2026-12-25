import { AttendanceAction, type AttendanceActionType } from '@/features/hris/constants/work-modes';
import type { AttendanceRecord } from '@/features/hris/types/hris.type';

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function formatAttendanceTime(isoTime: string | null): string {
  if (!isoTime) return '-';

  const time = new Date(isoTime).toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Jakarta',
  });
  return `${time} WIB`;
}

export function resolveNextAttendanceAction(record: AttendanceRecord): AttendanceActionType | null {
  if (record.check_in_at === null) return AttendanceAction.CheckIn;
  if (record.check_out_at === null) return AttendanceAction.CheckOut;
  return null;
}

export function countLeaveDays(startDate: string, endDate: string): number {
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  return Math.round((end.getTime() - start.getTime()) / MS_PER_DAY) + 1;
}

export function toMinutes(time: string): number {
  const [hours = 0, minutes = 0] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

export function formatDuration(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes} menit`;
  if (minutes === 0) return `${hours} jam`;
  return `${hours} jam ${minutes} menit`;
}
