import { apiClient } from '@/shared/services/api';

export async function logout(): Promise<void> {
  await apiClient.post('/auth/logout');
}
