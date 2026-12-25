import { Route, Routes } from 'react-router-dom';
import { AppLayout } from '@/app/layouts/AppLayout';
import { ForbiddenPage } from '@/app/pages/ForbiddenPage';
import { HomePage } from '@/app/pages/HomePage';
import { LoginPage } from '@/app/pages/LoginPage';
import { NotFoundPage } from '@/app/pages/NotFoundPage';
import { RolePanelPage } from '@/app/pages/RolePanelPage';
import { UserRole } from '@/features/auth';
import { ProtectedRoute } from '@/middleware/ProtectedRoute';
import { ROUTES } from '@/shared/constants/routes';

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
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
        <Route path={ROUTES.forbidden} element={<ForbiddenPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
