import { Link } from 'react-router-dom';
import { BRAND } from '@/shared/config/brand.config';
import { ROUTES } from '@/shared/constants/routes';

export function NotFoundPage() {
  return (
    <>
      <title>{`Halaman Tidak Ditemukan — ${BRAND.name}`}</title>
      <section className="mx-auto max-w-lg rounded-[10px] border border-border bg-surface p-8 text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">404 Not Found</p>
        <h1 className="mt-2 text-2xl font-bold text-ink">Halaman tidak ditemukan</h1>
        <p className="mt-3 text-sm text-ink-secondary">
          Tautan yang kamu buka mungkin sudah dipindahkan atau belum tersedia.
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
