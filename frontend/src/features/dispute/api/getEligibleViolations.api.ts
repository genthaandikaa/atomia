import type { EligibleViolation } from '@/features/dispute/types/dispute.type';
import { apiClient } from '@/shared/services/api';
import type { ApiSuccessResponse } from '@/shared/types/api-response.type';

export async function getEligibleViolations(): Promise<EligibleViolation[]> {
  const response = await apiClient.get<ApiSuccessResponse<EligibleViolation[]>>(
    '/violation-disputes/eligible',
  );
  return response.data.data;
}
