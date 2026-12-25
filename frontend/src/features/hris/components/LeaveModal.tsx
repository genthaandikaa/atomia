import { zodResolver } from '@hookform/resolvers/zod';
import { useMemo, useState, type ChangeEvent } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { SUBMIT_FAILED_MESSAGE } from '@/features/hris/constants/hris-messages';
import {
  LEAVE_TYPE_OPTIONS,
  MAX_ATTACHMENT_MB,
  type LeaveTypeValue,
} from '@/features/hris/constants/leave-types';
import { useLeaveBalance, useSubmitLeaveRequest } from '@/features/hris/hooks/useLeave';
import { countLeaveDays } from '@/features/hris/services/hris-time.service';
import { createLeaveSchema, type LeaveFormValues } from '@/features/hris/validation/leave.schema';
import { ComputedField } from '@/shared/components/form/ComputedField';
import { FormField } from '@/shared/components/form/FormField';
import { SelectField } from '@/shared/components/form/SelectField';
import { TextArea } from '@/shared/components/form/TextArea';
import { FormActions } from '@/shared/components/ui/FormActions';
import { Modal } from '@/shared/components/ui/Modal';
import { handleApiError } from '@/shared/utils/error-handler';

function BalanceLine({ isPending, isError, remainingDays }: { isPending: boolean; isError: boolean; remainingDays?: number }) {
  if (isPending) return <p className="text-sm text-ink-secondary">Memuat sisa cuti...</p>;
  if (isError || remainingDays === undefined) {
    return <p className="text-sm text-ink-secondary">Sisa cuti belum bisa ditampilkan.</p>;
  }
  return (
    <p className="text-sm text-ink-secondary">
      Sisa cuti: <strong className="font-semibold text-ink">{remainingDays} hari</strong>
    </p>
  );
}

interface LeaveFormProps {
  onClose: () => void;
}

function LeaveForm({ onClose }: LeaveFormProps) {
  const { data: balance, isPending: balanceLoading, isError: balanceError } = useLeaveBalance(true);
  const submitMutation = useSubmitLeaveRequest();
  const [submitError, setSubmitError] = useState<string>();

  const remainingDays = balance?.remaining_days ?? null;
  const schema = useMemo(() => createLeaveSchema(remainingDays), [remainingDays]);

  const {
    register,
    control,
    setValue,
    setError,
    handleSubmit,
    formState: { errors },
  } = useForm<LeaveFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      leaveType: '',
      startDate: '',
      endDate: '',
      reason: '',
      attachment: null,
    },
  });

  const [startDate = '', endDate = ''] = useWatch({ control, name: ['startDate', 'endDate'] });
  const totalDays =
    startDate && endDate && endDate >= startDate ? countLeaveDays(startDate, endDate) : null;

  function handleAttachmentChange(event: ChangeEvent<HTMLInputElement>) {
    setValue('attachment', event.target.files?.[0] ?? null, { shouldValidate: true });
  }

  async function onSubmit(values: LeaveFormValues) {
    setSubmitError(undefined);
    try {
      await submitMutation.mutateAsync({
        leave_type: values.leaveType as LeaveTypeValue,
        start_date: values.startDate,
        end_date: values.endDate,
        reason: values.reason.trim(),
        attachment: values.attachment,
      });
      onClose();
    } catch (error) {
      const handled = handleApiError(error, SUBMIT_FAILED_MESSAGE);
      if (handled.fieldErrors.leave_type) setError('leaveType', { message: handled.fieldErrors.leave_type });
      if (handled.fieldErrors.start_date) setError('startDate', { message: handled.fieldErrors.start_date });
      if (handled.fieldErrors.end_date) setError('endDate', { message: handled.fieldErrors.end_date });
      if (handled.fieldErrors.reason) setError('reason', { message: handled.fieldErrors.reason });
      if (handled.fieldErrors.attachment) setError('attachment', { message: handled.fieldErrors.attachment });
      setSubmitError(handled.message);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      <BalanceLine
        isPending={balanceLoading}
        isError={balanceError}
        remainingDays={balance?.remaining_days}
      />
      <SelectField
        label="Jenis cuti"
        required
        hint="Cuti sakit wajib melampirkan surat dokter."
        placeholder="Pilih jenis cuti"
        options={LEAVE_TYPE_OPTIONS}
        error={errors.leaveType?.message}
        {...register('leaveType')}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label="Tanggal mulai"
          type="date"
          required
          error={errors.startDate?.message}
          {...register('startDate')}
        />
        <FormField
          label="Tanggal selesai"
          type="date"
          required
          error={errors.endDate?.message}
          {...register('endDate')}
        />
      </div>
      <ComputedField
        label="Jumlah hari"
        value={totalDays === null ? '-' : `${totalDays} hari`}
        hint="Dihitung otomatis dari rentang tanggal yang kamu pilih."
      />
      <TextArea
        label="Alasan"
        required
        rows={3}
        error={errors.reason?.message}
        {...register('reason')}
      />
      <FormField
        label="Lampiran"
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        hint={`Format PDF, JPG, atau PNG, maksimal ${MAX_ATTACHMENT_MB} MB.`}
        onChange={handleAttachmentChange}
        error={errors.attachment?.message}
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

interface LeaveModalProps {
  open: boolean;
  onClose: () => void;
}

export function LeaveModal({ open, onClose }: LeaveModalProps) {
  return (
    <Modal open={open} title="Ajukan Cuti" onClose={onClose}>
      <LeaveForm onClose={onClose} />
    </Modal>
  );
}
