import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getMe } from '@/features/auth/api/getMe.api';
import { login } from '@/features/auth/api/login.api';
import { logout } from '@/features/auth/api/logout.api';
import type { AuthSessionData, LoginPayload } from '@/features/auth/types/auth.type';
import { QUERY_KEYS } from '@/shared/constants/query-keys';
import { useAuthStore } from '@/shared/stores/useAuthStore';

export function useCurrentUserQuery(enabled: boolean) {
  return useQuery({
    queryKey: QUERY_KEYS.authMe,
    queryFn: getMe,
    enabled,
    retry: false,
  });
}

export function useLoginMutation() {
  const queryClient = useQueryClient();
  const setSession = useAuthStore((state) => state.setSession);

  return useMutation<AuthSessionData, unknown, LoginPayload>({
    mutationFn: login,
    onSuccess: (session) => {
      setSession(session.token, session.user);
      queryClient.setQueryData(QUERY_KEYS.authMe, session.user);
    },
  });
}

export function useLogoutMutation() {
  const queryClient = useQueryClient();
  const clearSession = useAuthStore((state) => state.clearSession);

  return useMutation({
    mutationFn: logout,
    onSettled: () => {
      clearSession();
      queryClient.clear();
    },
  });
}
