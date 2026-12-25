import { useQuery } from '@tanstack/react-query';
import { getHealth } from '@/features/health/api/getHealth.api';
import { QUERY_KEYS } from '@/shared/constants/query-keys';

export function useHealth() {
  return useQuery({
    queryKey: QUERY_KEYS.health,
    queryFn: getHealth,
    retry: 0,
  });
}
