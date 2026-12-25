import { Link } from 'react-router-dom';
import { BRAND } from '@/shared/config/brand.config';
import { ROUTES } from '@/shared/constants/routes';

export function ForbiddenPage() {
  return (
    <>
      <title>{`Akses Ditolak — ${BRAND.name}`}</title>
      <section className="mx-auto max-w-lg rounded-[10px] border border-border bg-surface p-8 text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-danger">403 Forbidden</p>
        <h1 className="mt-2 text-2xl font-bold text-ink">Kamu tidak memiliki izin mengakses halaman ini</h1>
        <p className="mt-3 text-sm text-ink-secondary">
          Hubungi admin atau HRD jika kamu merasa seharusnya memiliki akses ke fitur ini.
        </p>
        <div className="mt-6">
          <Link
            to={ROUTES.home}
            className="inline-flex items-center justify-center rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </section>
    </>
  );
}
