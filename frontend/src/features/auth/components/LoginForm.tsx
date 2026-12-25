import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { resolveRoleHomeRoute } from '@/features/auth/constants/roles';
import { useLoginMutation } from '@/features/auth/hooks/useAuth';
import { loginSchema, type LoginFormValues } from '@/features/auth/validation/login.schema';
import { FormField } from '@/shared/components/form/FormField';
import { Button } from '@/shared/components/ui/Button';
import { handleApiError } from '@/shared/utils/error-handler';

export function LoginForm() {
  const navigate = useNavigate();
  const loginMutation = useLoginMutation();
  const [submitError, setSubmitError] = useState<string>();

  const {
    register,
    setError,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { identifier: '', password: '' },
  });

  async function onSubmit(values: LoginFormValues) {
    setSubmitError(undefined);
    try {
      const session = await loginMutation.mutateAsync({
        identifier: values.identifier.trim(),
        password: values.password,
      });
      navigate(resolveRoleHomeRoute(session.user.role), { replace: true });
    } catch (error) {
      const handled = handleApiError(error, 'Gagal masuk ke akun. Coba lagi beberapa saat lagi.');
      if (handled.fieldErrors.identifier) {
        setError('identifier', { message: handled.fieldErrors.identifier });
      }
      if (handled.fieldErrors.password) {
        setError('password', { message: handled.fieldErrors.password });
      }
      setSubmitError(handled.message);
    }
  }

  return (
    <section className="mx-auto max-w-md rounded-[10px] border border-border bg-surface p-6 sm:p-8">
      <div className="mb-6 border-b border-border pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-ink">Masuk ke Akun</h1>
        <p className="mt-1.5 text-sm text-ink-secondary">
          Masuk dengan username atau email untuk membuka panel sesuai peranmu.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
        <FormField
          label="Username atau email"
          type="text"
          autoComplete="username"
          hint="Bisa menggunakan username atau alamat email perusahaan."
          required
          error={errors.identifier?.message}
          {...register('identifier')}
        />
        <FormField
          label="Kata sandi"
          type="password"
          autoComplete="current-password"
          required
          error={errors.password?.message}
          {...register('password')}
        />

        {submitError && (
          <p role="alert" className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger">
            {submitError}
          </p>
        )}

        <Button type="submit" disabled={loginMutation.isPending} className="mt-2 w-full">
          {loginMutation.isPending ? 'Memeriksa akun...' : 'Masuk ke Akun'}
        </Button>
      </form>
    </section>
  );
}
