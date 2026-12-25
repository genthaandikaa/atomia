import { Link } from 'react-router-dom';
import { ROLE_PANEL_MAP, UserRole } from '@/features/auth/constants/roles';
import type { RolePanelViewProps } from '@/features/auth/types/auth.type';
import { useAuthStore } from '@/shared/stores/useAuthStore';

const ADMIN_PREVIEW_ROLES = [
  UserRole.Employee,
  UserRole.Pm,
  UserRole.Hrd,
  UserRole.DeptHead,
] as const;

export function RolePanelView({ role }: RolePanelViewProps) {
  const user = useAuthStore((state) => state.user);
  const meta = ROLE_PANEL_MAP[role];

  return (
    <section className="rounded-[10px] border border-border bg-surface p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
        <div>
          <span className="inline-flex rounded-lg bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand">
            {meta.label}
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {meta.panelTitle}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-ink-secondary">{meta.panelSubtitle}</p>
        </div>

        {user && (
          <div className="rounded-lg border border-border bg-canvas px-4 py-3 text-right">
            <p className="text-sm font-semibold text-ink">{user.name}</p>
            <p className="font-mono text-xs text-ink-secondary">{user.email}</p>
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {meta.focusModules.map((moduleName) => (
          <span
            key={moduleName}
            className="rounded-lg border border-border bg-canvas px-3 py-1.5 text-xs font-medium text-ink-secondary"
          >
            {moduleName}
          </span>
        ))}
      </div>

      {user?.role === UserRole.SuperAdmin && (
        <div className="mt-5 border-t border-border pt-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Tinjau Panel Peran Lain
          </p>
          <div className="flex flex-wrap gap-2">
            {ADMIN_PREVIEW_ROLES.map((targetRole) => {
              const targetMeta = ROLE_PANEL_MAP[targetRole];
              return (
                <Link
                  key={targetRole}
                  to={targetMeta.route}
                  className="rounded-lg border border-border bg-canvas px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-brand hover:text-brand"
                >
                  {targetMeta.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
