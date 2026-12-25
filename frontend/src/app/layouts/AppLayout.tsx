import { Outlet, useNavigate } from 'react-router-dom';
import { ROLE_PANEL_MAP, isValidUserRole, useLogoutMutation } from '@/features/auth';
import { Button } from '@/shared/components/ui/Button';
import { ButtonVariant } from '@/shared/components/ui/button-variants';
import { ROUTES } from '@/shared/constants/routes';
import { useAuthStore } from '@/shared/stores/useAuthStore';

export function AppLayout() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logoutMutation = useLogoutMutation();

  const roleLabel = isValidUserRole(user?.role) ? ROLE_PANEL_MAP[user.role].label : undefined;

  async function handleLogout() {
    try {
      await logoutMutation.mutateAsync();
    } finally {
      navigate(ROUTES.login, { replace: true });
    }
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Lewati ke Konten Utama
      </a>

      {user && (
        <header className="border-b border-border bg-surface">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-end gap-3 px-6 py-3">
            {roleLabel && (
              <span className="rounded-lg border border-border bg-canvas px-3 py-1.5 text-xs font-medium text-ink-secondary">
                {user.name} · {roleLabel}
              </span>
            )}
            <Button
              variant={ButtonVariant.Secondary}
              disabled={logoutMutation.isPending}
              onClick={() => void handleLogout()}
            >
              {logoutMutation.isPending ? 'Keluar...' : 'Keluar dari Akun'}
            </Button>
          </div>
        </header>
      )}

      <main id="main-content" className="mx-auto max-w-6xl px-6 py-10">
        <Outlet />
      </main>
    </div>
  );
}
