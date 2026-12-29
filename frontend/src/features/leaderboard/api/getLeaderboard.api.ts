import type { LeaderboardData } from '@/features/leaderboard/types/leaderboard.type';
import { apiClient } from '@/shared/services/api';
import type { ApiSuccessResponse } from '@/shared/types/api-response.type';

export async function getLeaderboard(): Promise<LeaderboardData> {
  const response = await apiClient.get<ApiSuccessResponse<LeaderboardData>>('/kpi/leaderboard');
  return response.data.data;
}
