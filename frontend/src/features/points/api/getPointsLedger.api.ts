import type { LedgerData } from '@/features/points/types/points.type';
import { apiClient } from '@/shared/services/api';
import type { ApiSuccessResponse } from '@/shared/types/api-response.type';

export async function getPointsLedger(): Promise<LedgerData> {
  const response = await apiClient.get<ApiSuccessResponse<LedgerData>>('/points/ledger');
  return response.data.data;
}
