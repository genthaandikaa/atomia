import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { resolveRoleHomeRoute, useCurrentUserQuery } from '@/features/auth';
import { Spinner } from '@/shared/components/ui/Spinner';
import { ROUTES } from '@/shared/constants/routes';
import { useAuthStore } from '@/shared/stores/useAuthStore';
import type { ProtectedRouteProps } from '@/shared/types/app.type';

export function ProtectedRoute({ allowedRoles, children }: ProtectedRouteProps) {
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const setSession = useAuthStore((state) => state.setSession);
  const clearSession = useAuthStore((state) => state.clearSession);

  const shouldHydrate = Boolean(token) && user === null;
  const { data: fetchedUser, isPending, isError } = useCurrentUserQuery(shouldHydrate);

  useEffect(() => {
    if (token && fetchedUser) {
      setSession(token, fetchedUser);
    }
  }, [token, fetchedUser, setSession]);

  useEffect(() => {
    if (isError) {
      clearSession();
    }
  }, [isError, clearSession]);

  if (!token || isError) {
    return <Navigate to={ROUTES.login} replace />;
  }

  const activeUser = user ?? fetchedUser;

  if (!activeUser && isPending) {
    return (
      <div className="flex justify-center py-12">
        <Spinner label="Memeriksa sesi akun..." />
      </div>
    );
  }

  if (!activeUser) {
    return <Navigate to={ROUTES.login} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(activeUser.role ?? '')) {
    return <Navigate to={resolveRoleHomeRoute(activeUser.role)} replace />;
  }

  return <>{children}</>;
}
