import type { SubmitDisputePayload } from '@/features/dispute/types/dispute.type';
import { apiClient } from '@/shared/services/api';

export async function submitDispute(payload: SubmitDisputePayload): Promise<void> {
  const body = new FormData();
  body.append('violation_id', String(payload.violation_id));
  body.append('reason', payload.reason);
  if (payload.evidence_url !== '') {
    body.append('evidence_url', payload.evidence_url);
  }
  if (payload.evidence_file) {
    body.append('evidence_file', payload.evidence_file);
  }

  await apiClient.post('/violation-disputes', body, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
}
