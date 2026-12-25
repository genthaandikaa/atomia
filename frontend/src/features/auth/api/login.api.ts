import type { AuthSessionData, LoginPayload } from '@/features/auth/types/auth.type';
import { apiClient } from '@/shared/services/api';
import type { ApiSuccessResponse } from '@/shared/types/api-response.type';

export async function login(payload: LoginPayload): Promise<AuthSessionData> {
  const response = await apiClient.post<ApiSuccessResponse<AuthSessionData>>('/auth/login', payload);
  return response.data.data;
}
