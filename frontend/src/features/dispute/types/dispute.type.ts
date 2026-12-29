import type { DisputeStatusValue } from '@/features/dispute/constants/dispute-options';

export interface EligibleViolation {
  id: number;
  title: string;
  occurred_at: string;
  dispute_deadline: string;
}

export interface DisputeItem {
  id: number;
  violation_title: string;
  status: DisputeStatusValue;
  submitted_at: string;
  decision_note: string | null;
}

export interface SubmitDisputePayload {
  violation_id: number;
  reason: string;
  evidence_url: string;
  evidence_file: File | null;
}
