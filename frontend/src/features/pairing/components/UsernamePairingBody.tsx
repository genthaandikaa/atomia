import { zodResolver } from '@hookform/resolvers/zod';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { PAIRING_SAVE_FAILED_MESSAGE } from '@/features/pairing/constants/pairing-messages';
import { useGeneratePairingCode } from '@/features/pairing/hooks/usePairing';
import { isPendingPlaceholder } from '@/features/pairing/services/pairing-status.service';
import type { ChannelCardProps } from '@/features/pairing/types/pairing-components.type';
import {
  createUsernameSchema,
  type UsernameFormValues,
} from '@/features/pairing/validation/pairing.schema';
import { FormField } from '@/shared/components/form/FormField';
import { Button } from '@/shared/components/ui/Button';
import { handleApiError } from '@/shared/utils/error-handler';

export function UsernamePairingBody({ channel, identity }: ChannelCardProps) {
  const saveMutation = useGeneratePairingCode();
  const [submitError, setSubmitError] = useState<string>();
  const schema = useMemo(() => createUsernameSchema(channel), [channel]);

  const savedUsername =
    identity && !isPendingPlaceholder(identity.external_identifier)
      ? identity.external_identifier
      : '';

  const {
    register,
    setError,
    handleSubmit,
    formState: { errors },
  } = useForm<UsernameFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { username: savedUsername },
  });

  async function onSubmit(values: UsernameFormValues) {
    setSubmitError(undefined);
    try {
      await saveMutation.mutateAsync({
        channel_type: channel.type,
        external_identifier: values.username.trim(),
      });
    } catch (error) {
      const handled = handleApiError(error, PAIRING_SAVE_FAILED_MESSAGE);
      if (handled.fieldErrors.external_identifier) {
        setError('username', { message: handled.fieldErrors.external_identifier });
      }
      setSubmitError(handled.message);
    }
  }

  return (
    <>
      <p className="mt-4 text-sm text-ink-secondary">{channel.description}</p>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-4 flex flex-col gap-4">
        <FormField
          label={channel.usernameLabel ?? 'Username'}
          hint={channel.usernameHint}
          error={errors.username?.message}
          {...register('username')}
        />
        {submitError && (
          <p role="alert" className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger">
            {submitError}
          </p>
        )}
        <div>
          <Button type="submit" disabled={saveMutation.isPending}>
            {saveMutation.isPending ? 'Menyimpan...' : 'Simpan Username'}
          </Button>
        </div>
      </form>
    </>
  );
}
