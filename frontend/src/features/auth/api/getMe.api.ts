import { apiClient } from '@/shared/services/api';
import type { ApiSuccessResponse } from '@/shared/types/api-response.type';
import type { AuthUser } from '@/shared/types/store.type';

export async function getMe(): Promise<AuthUser> {
  const response = await apiClient.get<ApiSuccessResponse<AuthUser>>('/auth/me');
  return response.data.data;
}
