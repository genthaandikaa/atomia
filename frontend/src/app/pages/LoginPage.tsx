import { Navigate } from 'react-router-dom';
import { LoginForm, resolveRoleHomeRoute } from '@/features/auth';
import { BRAND } from '@/shared/config/brand.config';
import { useAuthStore } from '@/shared/stores/useAuthStore';

export function LoginPage() {
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);

  if (token && user) {
    return <Navigate to={resolveRoleHomeRoute(user.role)} replace />;
  }

  return (
    <>
      <title>{`Masuk ke Akun — ${BRAND.name}`}</title>
      <meta
        name="description"
        content="Halaman masuk ChronoDesk untuk karyawan, PM, HRD, kepala departemen, dan admin."
      />
      <meta property="og:title" content={`Masuk ke Akun — ${BRAND.name}`} />
      <meta
        property="og:description"
        content="Masuk ke ChronoDesk untuk mengakses panel operasional sesuai peran."
      />
      <LoginForm />
    </>
  );
}
