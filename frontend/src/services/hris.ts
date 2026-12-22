import { apiClient } from '@/services/api';

export type WorkMode = 'office' | 'remote' | 'field';

export interface AttendanceRecord {
  check_in_at: string | null;
  check_out_at: string | null;
  work_mode: WorkMode | null;
}

export async function fetchTodayAttendance(): Promise<AttendanceRecord> {
  const response = await apiClient.get<AttendanceRecord>('/attendances/today');
  return response.data;
}

export async function checkIn(input: { work_mode: WorkMode; note: string }): Promise<AttendanceRecord> {
  const response = await apiClient.post<AttendanceRecord>('/attendances/check-in', input);
  return response.data;
}

export async function checkOut(input: { note: string }): Promise<AttendanceRecord> {
  const response = await apiClient.post<AttendanceRecord>('/attendances/check-out', input);
  return response.data;
}
