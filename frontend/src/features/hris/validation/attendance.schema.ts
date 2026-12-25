import { z } from 'zod';
import { MAX_NOTE_LENGTH } from '@/features/hris/constants/hris-messages';
import { WorkMode } from '@/features/hris/constants/work-modes';

const WORK_MODE_VALUES = [WorkMode.Office, WorkMode.Remote, WorkMode.Field] as const;

export function createAttendanceSchema(isCheckIn: boolean) {
  return z
    .object({
      workMode: z.string(),
      note: z.string().superRefine((val, ctx) => {
        if (val.length > MAX_NOTE_LENGTH) {
          ctx.addIssue({
            code: 'custom',
            message: `Catatan maksimal ${MAX_NOTE_LENGTH} karakter. Kurangi ${val.length - MAX_NOTE_LENGTH} karakter.`,
          });
        }
      }),
    })
    .superRefine((data, ctx) => {
      if (isCheckIn && !WORK_MODE_VALUES.includes(data.workMode as (typeof WORK_MODE_VALUES)[number])) {
        ctx.addIssue({
          code: 'custom',
          path: ['workMode'],
          message: 'Pilih lokasi kerja.',
        });
      }
    });
}

export type AttendanceFormValues = z.infer<ReturnType<typeof createAttendanceSchema>>;
