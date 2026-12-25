import { Activity } from 'lucide-react';
import { Outlet, useNavigate } from 'react-router-dom';
import { ROLE_PANEL_MAP, isValidUserRole, useLogoutMutation } from '@/features/auth';
import { useHealth } from '@/features/health';
import { Button } from '@/shared/components/ui/Button';
import { ButtonVariant } from '@/shared/components/ui/button-variants';
import { BRAND } from '@/shared/config/brand.config';
import { ROUTES } from '@/shared/constants/routes';
import { useAuthStore } from '@/shared/stores/useAuthStore';

export function AppLayout() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logoutMutation = useLogoutMutation();
  const { data: health, isPending, isError } = useHealth();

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

      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand font-mono text-sm font-semibold text-white">
              CD
            </div>
            <div>
              <p className="text-sm font-semibold tracking-tight text-ink">{BRAND.name}</p>
              <p className="text-xs text-ink-secondary">{BRAND.tagline}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!isPending && !isError && health && (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-ok-soft px-3 py-1.5 text-xs font-medium text-ok">
                <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                API Online ({health.version})
              </span>
            )}
            {isPending && (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-brand-soft px-3 py-1.5 text-xs font-medium text-brand">
                Memeriksa API...
              </span>
            )}
            {isError && (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-warn-soft px-3 py-1.5 text-xs font-medium text-warn">
                API Lokal Belum Jalan (port 8000)
              </span>
            )}

            {user && (
              <div className="flex items-center gap-2">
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
            )}
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-6xl px-6 py-10">
        <Outlet />
      </main>
    </div>
  );
}
