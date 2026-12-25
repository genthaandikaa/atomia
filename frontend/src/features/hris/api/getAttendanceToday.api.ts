import { apiClient } from '@/shared/services/api';
import type { ApiSuccessResponse } from '@/shared/types/api-response.type';
import type { AttendanceRecord } from '@/features/hris/types/hris.type';

export async function getAttendanceToday(): Promise<AttendanceRecord> {
  const response = await apiClient.get<ApiSuccessResponse<AttendanceRecord>>('/attendances/today');
  return response.data.data;
}
