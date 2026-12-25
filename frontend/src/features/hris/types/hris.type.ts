import type { LeaveTypeValue } from '@/features/hris/constants/leave-types';
import type { WorkModeType } from '@/features/hris/constants/work-modes';

export interface AttendanceRecord {
  check_in_at: string | null;
  check_out_at: string | null;
  work_mode: WorkModeType | null;
}

export interface CheckInPayload {
  work_mode: WorkModeType;
  note: string;
}

export interface CheckOutPayload {
  note: string;
}

export interface LeaveBalance {
  remaining_days: number;
}

export interface LeaveRequestPayload {
  leave_type: LeaveTypeValue;
  start_date: string;
  end_date: string;
  reason: string;
  attachment: File | null;
}

export interface OvertimeRequestPayload {
  work_date: string;
  start_time: string;
  end_time: string;
  reason: string;
}
