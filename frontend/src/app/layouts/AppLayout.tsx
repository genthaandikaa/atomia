import { Activity, GitBranch } from 'lucide-react';
import { Outlet } from 'react-router-dom';
import { useHealth } from '@/features/health';
import { BRAND } from '@/shared/config/brand.config';

export function AppLayout() {
  const { data: health, isPending, isError } = useHealth();

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Lewati ke konten utama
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
            <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-canvas px-3 py-1.5 font-mono text-xs text-ink-secondary">
              <GitBranch className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              main · develop · dev/frontend · dev/backend · dev/ai-agents
            </span>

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
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-6xl px-6 py-12">
        <Outlet />
      </main>
    </div>
  );
}
