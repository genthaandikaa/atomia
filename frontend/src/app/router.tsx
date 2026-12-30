import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AppLayout } from '@/app/layouts/AppLayout';
import { ForbiddenPage } from '@/app/pages/ForbiddenPage';
import { HomePage } from '@/app/pages/HomePage';
import { LoginPage } from '@/app/pages/LoginPage';
import { NotFoundPage } from '@/app/pages/NotFoundPage';
import { UserRole } from '@/features/auth';
import { DemoSimulatorDrawer } from '@/features/demo-simulator';
import { ProtectedRoute } from '@/middleware/ProtectedRoute';
import { Spinner } from '@/shared/components/ui/Spinner';
import { ROUTES } from '@/shared/constants/routes';

const RolePanelPage = lazy(() =>
  import('@/app/pages/RolePanelPage').then((mod) => ({ default: mod.RolePanelPage })),
);
const AiControlCenterPage = lazy(() =>
  import('@/app/pages/AiControlCenterPage').then((mod) => ({ default: mod.AiControlCenterPage })),
);
const IntegrationsHubPage = lazy(() =>
  import('@/app/pages/IntegrationsHubPage').then((mod) => ({ default: mod.IntegrationsHubPage })),
);

function RouteLoadingFallback() {
  return (
    <div className="flex justify-center py-12">
      <Spinner label="Memuat halaman..." />
    </div>
  );
}

const NotificationPreferencesPage = lazy(() =>
  import('@/app/pages/NotificationPreferencesPage').then((mod) => ({
    default: mod.NotificationPreferencesPage,
  })),
);

export function AppRouter() {
  return (
    <Suspense fallback={<RouteLoadingFallback />}>
      <Routes>
        <Route element={<AppLayout topbarSlot={<DemoSimulatorDrawer />} />}>
          <Route path={ROUTES.login} element={<LoginPage />} />
          <Route
            path={ROUTES.home}
            element={
              <ProtectedRoute>
                <HomePage />
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.panelEmployee}
            element={
              <ProtectedRoute allowedRoles={[UserRole.Employee, UserRole.SuperAdmin]}>
                <RolePanelPage role={UserRole.Employee} />
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.panelPm}
            element={
              <ProtectedRoute allowedRoles={[UserRole.Pm, UserRole.SuperAdmin]}>
                <RolePanelPage role={UserRole.Pm} />
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.panelHrd}
            element={
              <ProtectedRoute allowedRoles={[UserRole.Hrd, UserRole.SuperAdmin]}>
                <RolePanelPage role={UserRole.Hrd} />
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.panelDeptHead}
            element={
              <ProtectedRoute allowedRoles={[UserRole.DeptHead, UserRole.SuperAdmin]}>
                <RolePanelPage role={UserRole.DeptHead} />
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.panelAdmin}
            element={
              <ProtectedRoute allowedRoles={[UserRole.SuperAdmin]}>
                <RolePanelPage role={UserRole.SuperAdmin} />
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.notificationPreferences}
            element={
              <ProtectedRoute>
                <NotificationPreferencesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.aiCenter}
            element={
              <ProtectedRoute requiredPermission="manage_ai" redirectToForbidden>
                <AiControlCenterPage />
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.integrations}
            element={
              <ProtectedRoute requiredPermission="manage_integrations" redirectToForbidden>
                <IntegrationsHubPage />
              </ProtectedRoute>
            }
          />
          <Route path={ROUTES.forbidden} element={<ForbiddenPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
