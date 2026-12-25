import { apiClient } from '@/shared/services/api';
import type { ApiSuccessResponse } from '@/shared/types/api-response.type';
import type { LeaveBalance } from '@/features/hris/types/hris.type';

export async function getLeaveBalance(): Promise<LeaveBalance> {
  const response = await apiClient.get<ApiSuccessResponse<LeaveBalance>>('/leaves/balance');
  return response.data.data;
}
