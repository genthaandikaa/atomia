import { apiClient } from '@/shared/services/api';
import type { ApiSuccessResponse } from '@/shared/types/api-response.type';
import type { HealthStatus } from '@/features/health/types/health.type';

export async function getHealth(): Promise<HealthStatus> {
  const response = await apiClient.get<ApiSuccessResponse<HealthStatus>>('/health');
  return response.data.data;
}
