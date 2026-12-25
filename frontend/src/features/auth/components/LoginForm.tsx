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
    defaultValues: { email: '', password: '' },
  });

  async function onSubmit(values: LoginFormValues) {
    setSubmitError(undefined);
    try {
      const session = await loginMutation.mutateAsync({
        email: values.email.trim(),
        password: values.password,
      });
      navigate(resolveRoleHomeRoute(session.user.role), { replace: true });
    } catch (error) {
      const handled = handleApiError(error, 'Gagal masuk ke akun. Coba lagi beberapa saat lagi.');
      if (handled.fieldErrors.email) setError('email', { message: handled.fieldErrors.email });
      if (handled.fieldErrors.password) setError('password', { message: handled.fieldErrors.password });
      setSubmitError(handled.message);
    }
  }

  return (
    <section className="mx-auto max-w-md rounded-[10px] border border-border bg-surface p-6 sm:p-8">
      <div className="mb-6 border-b border-border pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-ink">Masuk ke Akun</h1>
        <p className="mt-1.5 text-sm text-ink-secondary">
          Masuk dengan email dan kata sandi untuk membuka panel sesuai peranmu.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
        <FormField
          label="Email"
          type="email"
          autoComplete="email"
          required
          error={errors.email?.message}
          {...register('email')}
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
