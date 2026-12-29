import type { BadgesData } from '@/features/badges/types/badges.type';
import { apiClient } from '@/shared/services/api';
import type { ApiSuccessResponse } from '@/shared/types/api-response.type';

export async function getMyBadges(): Promise<BadgesData> {
  const response = await apiClient.get<ApiSuccessResponse<BadgesData>>('/badges/me');
  return response.data.data;
}
