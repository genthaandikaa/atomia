import { apiClient } from '@/shared/services/api';
import type { OvertimeRequestPayload } from '@/features/hris/types/hris.type';

export async function submitOvertimeRequest(payload: OvertimeRequestPayload): Promise<void> {
  await apiClient.post('/overtimes', payload);
}
