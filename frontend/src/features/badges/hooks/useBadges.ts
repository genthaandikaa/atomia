import { useQuery } from '@tanstack/react-query';
import { getMyBadges } from '@/features/badges/api/getMyBadges.api';
import { QUERY_KEYS } from '@/shared/constants/query-keys';

export function useMyBadges() {
  return useQuery({
    queryKey: QUERY_KEYS.badges.mine,
    queryFn: getMyBadges,
  });
}
