import { useQuery } from '@tanstack/react-query';
import { getLeaderboard } from '@/features/leaderboard/api/getLeaderboard.api';
import { QUERY_KEYS } from '@/shared/constants/query-keys';

export function useLeaderboard() {
  return useQuery({
    queryKey: QUERY_KEYS.leaderboard.list,
    queryFn: getLeaderboard,
  });
}
