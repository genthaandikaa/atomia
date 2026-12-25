import { Navigate } from 'react-router-dom';
import { resolveRoleHomeRoute } from '@/features/auth';
import { ROUTES } from '@/shared/constants/routes';
import { useAuthStore } from '@/shared/stores/useAuthStore';

export function HomePage() {
  const user = useAuthStore((state) => state.user);

  if (!user) {
    return <Navigate to={ROUTES.login} replace />;
  }

  return <Navigate to={resolveRoleHomeRoute(user.role)} replace />;
}
