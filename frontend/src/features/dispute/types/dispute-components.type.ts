import type { DisputeStatusValue } from '@/features/dispute/constants/dispute-options';
import type { DisputeItem } from '@/features/dispute/types/dispute.type';

export interface DisputeFormProps {
  onClose: () => void;
}

export interface DisputeModalProps {
  open: boolean;
  onClose: () => void;
}

export interface DisputeStatusBadgeProps {
  status: DisputeStatusValue;
}

export interface DisputeListProps {
  items: readonly DisputeItem[];
}
