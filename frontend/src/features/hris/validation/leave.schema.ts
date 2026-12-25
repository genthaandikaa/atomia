import { z } from 'zod';
import { MIN_REASON_LENGTH, REASON_TOO_SHORT_MESSAGE } from '@/features/hris/constants/hris-messages';
import {
  ATTACHMENT_MIME_TYPES,
  LeaveType,
  MAX_ATTACHMENT_BYTES,
  MAX_ATTACHMENT_MB,
} from '@/features/hris/constants/leave-types';
import { countLeaveDays } from '@/features/hris/services/hris-time.service';

const LEAVE_TYPE_VALUES = [LeaveType.Annual, LeaveType.Sick, LeaveType.Permit] as const;

export function createLeaveSchema(remainingDays: number | null) {
  return z
    .object({
      leaveType: z.string().refine(
        (val) => LEAVE_TYPE_VALUES.includes(val as (typeof LEAVE_TYPE_VALUES)[number]),
        { message: 'Pilih jenis cuti.' },
      ),
      startDate: z.string().min(1, 'Pilih tanggal mulai.'),
      endDate: z.string().min(1, 'Pilih tanggal selesai.'),
      reason: z
        .string()
        .refine((val) => val.trim().length >= MIN_REASON_LENGTH, { message: REASON_TOO_SHORT_MESSAGE }),
      attachment: z.custom<File | null>((val) => val === null || val instanceof File),
    })
    .superRefine((data, ctx) => {
      if (data.startDate && data.endDate && data.endDate < data.startDate) {
        ctx.addIssue({
          code: 'custom',
          path: ['endDate'],
          message: 'Tanggal selesai harus sama dengan atau setelah tanggal mulai.',
        });
      } else if (
        data.leaveType === LeaveType.Annual &&
        data.startDate &&
        data.endDate &&
        remainingDays !== null
      ) {
        const totalDays = countLeaveDays(data.startDate, data.endDate);
        if (totalDays > remainingDays) {
          ctx.addIssue({
            code: 'custom',
            path: ['endDate'],
            message: `Sisa cuti tidak cukup. Kamu mengajukan ${totalDays} hari, sisa ${remainingDays} hari.`,
          });
        }
      }

      if (data.leaveType === LeaveType.Sick && data.attachment === null) {
        ctx.addIssue({
          code: 'custom',
          path: ['attachment'],
          message: 'Lampirkan surat dokter untuk cuti sakit.',
        });
      } else if (
        data.attachment !== null &&
        (!ATTACHMENT_MIME_TYPES.includes(data.attachment.type) || data.attachment.size > MAX_ATTACHMENT_BYTES)
      ) {
        ctx.addIssue({
          code: 'custom',
          path: ['attachment'],
          message: `Gunakan file PDF, JPG, atau PNG, maksimal ${MAX_ATTACHMENT_MB} MB.`,
        });
      }
    });
}

export type LeaveFormValues = z.infer<ReturnType<typeof createLeaveSchema>>;
