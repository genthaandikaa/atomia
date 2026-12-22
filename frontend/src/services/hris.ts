import { apiClient } from '@/services/api';

export type WorkMode = 'office' | 'remote' | 'field';
export type LeaveType = 'annual' | 'sick' | 'permit';

export interface AttendanceRecord {
  check_in_at: string | null;
  check_out_at: string | null;
  work_mode: WorkMode | null;
}

export interface LeaveRequestInput {
  leave_type: LeaveType;
  start_date: string;
  end_date: string;
  reason: string;
  attachment: File | null;
}

export interface OvertimeRequestInput {
  work_date: string;
  start_time: string;
  end_time: string;
  reason: string;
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

export async function fetchLeaveBalance(): Promise<{ remaining_days: number }> {
  const response = await apiClient.get<{ remaining_days: number }>('/leaves/balance');
  return response.data;
}

export async function submitLeaveRequest(input: LeaveRequestInput): Promise<void> {
  const body = new FormData();
  body.append('leave_type', input.leave_type);
  body.append('start_date', input.start_date);
  body.append('end_date', input.end_date);
  body.append('reason', input.reason);
  if (input.attachment) body.append('attachment', input.attachment);

  await apiClient.post('/leaves', body, { headers: { 'Content-Type': 'multipart/form-data' } });
}

export async function submitOvertimeRequest(input: OvertimeRequestInput): Promise<void> {
  await apiClient.post('/overtimes', input);
}
