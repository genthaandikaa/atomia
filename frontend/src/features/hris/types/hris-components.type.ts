import type { AttendanceActionType } from '@/features/hris/constants/work-modes';
import type { AttendanceRecord } from '@/features/hris/types/hris.type';

export interface AttendanceSummaryProps {
  record: AttendanceRecord;
  onAction: (action: AttendanceActionType) => void;
}

export interface AttendanceFormProps {
  action: AttendanceActionType;
  onClose: () => void;
}

export interface AttendanceModalProps {
  action: AttendanceActionType | null;
  onClose: () => void;
}

export interface LeaveBalanceLineProps {
  isPending: boolean;
  isError: boolean;
  remainingDays?: number;
}

export interface LeaveFormProps {
  onClose: () => void;
}

export interface LeaveModalProps {
  open: boolean;
  onClose: () => void;
}

export interface OvertimeFormProps {
  onClose: () => void;
}

export interface OvertimeModalProps {
  open: boolean;
  onClose: () => void;
}
