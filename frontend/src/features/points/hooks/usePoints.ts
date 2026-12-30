import { useQuery } from '@tanstack/react-query';
import { getPointsLedger } from '@/features/points/api/getPointsLedger.api';
import { getWarningLetters } from '@/features/points/api/getWarningLetters.api';
import { QUERY_KEYS } from '@/shared/constants/query-keys';

export function usePointsLedger() {
  return useQuery({
    queryKey: QUERY_KEYS.points.ledger,
    queryFn: getPointsLedger,
  });
}

export function useWarningLetters() {
  return useQuery({
    queryKey: QUERY_KEYS.points.warningLetters,
    queryFn: getWarningLetters,
  });
}
