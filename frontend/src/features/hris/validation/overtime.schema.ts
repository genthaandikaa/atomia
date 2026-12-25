import { z } from 'zod';
import { MIN_REASON_LENGTH, REASON_TOO_SHORT_MESSAGE } from '@/features/hris/constants/hris-messages';
import { toMinutes } from '@/features/hris/services/hris-time.service';

export const overtimeSchema = z
  .object({
    workDate: z.string().min(1, 'Pilih tanggal lembur.'),
    startTime: z.string().min(1, 'Isi jam mulai.'),
    endTime: z.string().min(1, 'Isi jam selesai.'),
    reason: z
      .string()
      .refine((val) => val.trim().length >= MIN_REASON_LENGTH, { message: REASON_TOO_SHORT_MESSAGE }),
  })
  .superRefine((data, ctx) => {
    if (data.startTime && data.endTime && toMinutes(data.endTime) <= toMinutes(data.startTime)) {
      ctx.addIssue({
        code: 'custom',
        path: ['endTime'],
        message: 'Jam selesai harus setelah jam mulai.',
      });
    }
  });

export type OvertimeFormValues = z.infer<typeof overtimeSchema>;
