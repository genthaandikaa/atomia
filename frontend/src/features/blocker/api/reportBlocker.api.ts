import type { ReportBlockerPayload } from '@/features/blocker/types/blocker.type';
import { apiClient } from '@/shared/services/api';

export async function reportBlocker({ taskId, body }: ReportBlockerPayload): Promise<void> {
  await apiClient.post(`/tasks/${taskId}/blocker`, body);
}
