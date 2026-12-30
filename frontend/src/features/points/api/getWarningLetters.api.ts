import type { WarningLetter } from '@/features/points/types/points.type';
import { apiClient } from '@/shared/services/api';
import type { ApiSuccessResponse } from '@/shared/types/api-response.type';

export async function getWarningLetters(): Promise<WarningLetter[]> {
  const response = await apiClient.get<ApiSuccessResponse<WarningLetter[]>>('/warning-letters');
  return response.data.data;
}
