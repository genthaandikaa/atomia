import type { DisputeItem } from '@/features/dispute/types/dispute.type';
import { apiClient } from '@/shared/services/api';
import type { ApiSuccessResponse } from '@/shared/types/api-response.type';

export async function getDisputes(): Promise<DisputeItem[]> {
  const response = await apiClient.get<ApiSuccessResponse<DisputeItem[]>>('/violation-disputes');
  return response.data.data;
}
