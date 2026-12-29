import type {
  BlockerCategoryValue,
  BlockerUrgencyValue,
} from '@/features/blocker/constants/blocker-options';

export interface BlockerTask {
  id: number;
  title: string;
}

export interface BlockerRequestBody {
  title: string;
  category: BlockerCategoryValue;
  urgency: BlockerUrgencyValue;
  description: string;
}

export interface ReportBlockerPayload {
  taskId: number;
  body: BlockerRequestBody;
}
