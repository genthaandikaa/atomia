import { apiClient } from '@/shared/services/api';
import type { ApiSuccessResponse } from '@/shared/types/api-response.type';
import type {
  AttendanceRecord,
  CheckInPayload,
  CheckOutPayload,
} from '@/features/hris/types/hris.type';

export async function checkInAttendance(payload: CheckInPayload): Promise<AttendanceRecord> {
  const response = await apiClient.post<ApiSuccessResponse<AttendanceRecord>>(
    '/attendances/check-in',
    payload,
  );
  return response.data.data;
}

export async function checkOutAttendance(payload: CheckOutPayload): Promise<AttendanceRecord> {
  const response = await apiClient.post<ApiSuccessResponse<AttendanceRecord>>(
    '/attendances/check-out',
    payload,
  );
  return response.data.data;
}
