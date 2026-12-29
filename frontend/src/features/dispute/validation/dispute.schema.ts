import { z } from 'zod';
import {
  DISPUTE_ATTACHMENT_MIME_TYPES,
  DISPUTE_MAX_ATTACHMENT_BYTES,
  DISPUTE_MAX_ATTACHMENT_MB,
} from '@/features/dispute/constants/dispute-options';
import {
  DISPUTE_REASON_MIN_LENGTH,
  DISPUTE_REASON_TOO_SHORT_MESSAGE,
  DISPUTE_URL_INVALID_MESSAGE,
  DISPUTE_VIOLATION_REQUIRED_MESSAGE,
} from '@/features/dispute/constants/dispute-messages';

function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}

export const disputeSchema = z
  .object({
    violationId: z.string().min(1, DISPUTE_VIOLATION_REQUIRED_MESSAGE),
    reason: z
      .string()
      .refine((val) => val.trim().length >= DISPUTE_REASON_MIN_LENGTH, {
        message: DISPUTE_REASON_TOO_SHORT_MESSAGE,
      }),
    evidenceUrl: z.string(),
    evidenceFile: z.custom<File | null>((val) => val === null || val instanceof File),
  })
  .superRefine((data, ctx) => {
    const url = data.evidenceUrl.trim();
    if (url !== '' && !isHttpsUrl(url)) {
      ctx.addIssue({ code: 'custom', path: ['evidenceUrl'], message: DISPUTE_URL_INVALID_MESSAGE });
    }

    if (
      data.evidenceFile !== null &&
      (!DISPUTE_ATTACHMENT_MIME_TYPES.includes(data.evidenceFile.type) ||
        data.evidenceFile.size > DISPUTE_MAX_ATTACHMENT_BYTES)
    ) {
      ctx.addIssue({
        code: 'custom',
        path: ['evidenceFile'],
        message: `Gunakan file PDF, JPG, atau PNG, maksimal ${DISPUTE_MAX_ATTACHMENT_MB} MB.`,
      });
    }
  });

export type DisputeFormValues = z.infer<typeof disputeSchema>;
