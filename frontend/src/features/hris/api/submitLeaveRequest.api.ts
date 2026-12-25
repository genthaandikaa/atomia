import { apiClient } from '@/shared/services/api';
import type { LeaveRequestPayload } from '@/features/hris/types/hris.type';

export async function submitLeaveRequest(payload: LeaveRequestPayload): Promise<void> {
  const body = new FormData();
  body.append('leave_type', payload.leave_type);
  body.append('start_date', payload.start_date);
  body.append('end_date', payload.end_date);
  body.append('reason', payload.reason);
  if (payload.attachment) {
    body.append('attachment', payload.attachment);
  }

  await apiClient.post('/leaves', body, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
}
