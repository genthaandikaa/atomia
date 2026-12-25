import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { SUBMIT_FAILED_MESSAGE } from '@/features/hris/constants/hris-messages';
import { useSubmitOvertimeRequest } from '@/features/hris/hooks/useOvertime';
import { formatDuration, toMinutes } from '@/features/hris/services/hris-time.service';
import { overtimeSchema, type OvertimeFormValues } from '@/features/hris/validation/overtime.schema';
import { ComputedField } from '@/shared/components/form/ComputedField';
import { FormField } from '@/shared/components/form/FormField';
import { TextArea } from '@/shared/components/form/TextArea';
import { FormActions } from '@/shared/components/ui/FormActions';
import { Modal } from '@/shared/components/ui/Modal';
import { handleApiError } from '@/shared/utils/error-handler';

interface OvertimeFormProps {
  onClose: () => void;
}

function OvertimeForm({ onClose }: OvertimeFormProps) {
  const submitMutation = useSubmitOvertimeRequest();
  const [submitError, setSubmitError] = useState<string>();

  const {
    register,
    control,
    setError,
    handleSubmit,
    formState: { errors },
  } = useForm<OvertimeFormValues>({
    resolver: zodResolver(overtimeSchema),
    defaultValues: { workDate: '', startTime: '', endTime: '', reason: '' },
  });

  const [startTime = '', endTime = ''] = useWatch({ control, name: ['startTime', 'endTime'] });
  const hasValidTimes = startTime !== '' && endTime !== '' && toMinutes(endTime) > toMinutes(startTime);
  const totalLabel = hasValidTimes ? formatDuration(toMinutes(endTime) - toMinutes(startTime)) : '-';

  async function onSubmit(values: OvertimeFormValues) {
    setSubmitError(undefined);
    try {
      await submitMutation.mutateAsync({
        work_date: values.workDate,
        start_time: values.startTime,
        end_time: values.endTime,
        reason: values.reason.trim(),
      });
      onClose();
    } catch (error) {
      const handled = handleApiError(error, SUBMIT_FAILED_MESSAGE);
      if (handled.fieldErrors.work_date) setError('workDate', { message: handled.fieldErrors.work_date });
      if (handled.fieldErrors.start_time) setError('startTime', { message: handled.fieldErrors.start_time });
      if (handled.fieldErrors.end_time) setError('endTime', { message: handled.fieldErrors.end_time });
      if (handled.fieldErrors.reason) setError('reason', { message: handled.fieldErrors.reason });
      setSubmitError(handled.message);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      <FormField
        label="Tanggal lembur"
        type="date"
        required
        error={errors.workDate?.message}
        {...register('workDate')}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label="Jam mulai"
          type="time"
          required
          error={errors.startTime?.message}
          {...register('startTime')}
        />
        <FormField
          label="Jam selesai"
          type="time"
          required
          error={errors.endTime?.message}
          {...register('endTime')}
        />
      </div>
      <ComputedField
        label="Total jam"
        value={totalLabel}
        hint="Dihitung otomatis dari jam mulai dan jam selesai."
      />
      <TextArea
        label="Alasan"
        required
        rows={3}
        error={errors.reason?.message}
        {...register('reason')}
      />
      <FormActions
        submitLabel="Kirim Pengajuan"
        submitting={submitMutation.isPending}
        submitError={submitError}
        onCancel={onClose}
      />
    </form>
  );
}

interface OvertimeModalProps {
  open: boolean;
  onClose: () => void;
}

export function OvertimeModal({ open, onClose }: OvertimeModalProps) {
  return (
    <Modal open={open} title="Ajukan Lembur" onClose={onClose}>
      <OvertimeForm onClose={onClose} />
    </Modal>
  );
}
