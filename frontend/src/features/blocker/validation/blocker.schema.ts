import { z } from 'zod';
import {
  BLOCKER_CATEGORY_REQUIRED_MESSAGE,
  BLOCKER_DESCRIPTION_MIN_LENGTH,
  BLOCKER_DESCRIPTION_TOO_SHORT_MESSAGE,
  BLOCKER_TASK_REQUIRED_MESSAGE,
  BLOCKER_TITLE_MAX_LENGTH,
  BLOCKER_TITLE_REQUIRED_MESSAGE,
  BLOCKER_URGENCY_REQUIRED_MESSAGE,
} from '@/features/blocker/constants/blocker-messages';

export const blockerSchema = z
  .object({
    title: z.string(),
    taskId: z.string().min(1, BLOCKER_TASK_REQUIRED_MESSAGE),
    category: z.string().min(1, BLOCKER_CATEGORY_REQUIRED_MESSAGE),
    urgency: z.string().min(1, BLOCKER_URGENCY_REQUIRED_MESSAGE),
    description: z
      .string()
      .refine((val) => val.trim().length >= BLOCKER_DESCRIPTION_MIN_LENGTH, {
        message: BLOCKER_DESCRIPTION_TOO_SHORT_MESSAGE,
      }),
  })
  .superRefine((data, ctx) => {
    const length = data.title.trim().length;
    if (length === 0) {
      ctx.addIssue({ code: 'custom', path: ['title'], message: BLOCKER_TITLE_REQUIRED_MESSAGE });
    } else if (length > BLOCKER_TITLE_MAX_LENGTH) {
      ctx.addIssue({
        code: 'custom',
        path: ['title'],
        message: `Judul maksimal ${BLOCKER_TITLE_MAX_LENGTH} karakter. Persingkat ${length - BLOCKER_TITLE_MAX_LENGTH} karakter.`,
      });
    }
  });

export type BlockerFormValues = z.infer<typeof blockerSchema>;
