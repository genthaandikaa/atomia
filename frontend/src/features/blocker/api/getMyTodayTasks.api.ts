import type { BlockerTask } from '@/features/blocker/types/blocker.type';
import { apiClient } from '@/shared/services/api';
import type { ApiSuccessResponse } from '@/shared/types/api-response.type';

export async function getMyTodayTasks(): Promise<BlockerTask[]> {
  const response = await apiClient.get<ApiSuccessResponse<BlockerTask[]>>('/tasks/my-today');
  return response.data.data;
}
