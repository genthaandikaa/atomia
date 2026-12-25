import { zodResolver } from '@hookform/resolvers/zod';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { SYSTEM_ERROR_MESSAGE } from '@/features/hris/constants/hris-messages';
import {
  AttendanceAction,
  WORK_MODE_OPTIONS,
  type AttendanceActionType,
  type WorkModeType,
} from '@/features/hris/constants/work-modes';
import { useCheckInAttendance, useCheckOutAttendance } from '@/features/hris/hooks/useAttendance';
import { createAttendanceSchema, type AttendanceFormValues } from '@/features/hris/validation/attendance.schema';
import { SelectField } from '@/shared/components/form/SelectField';
import { TextArea } from '@/shared/components/form/TextArea';
import { FormActions } from '@/shared/components/ui/FormActions';
import { Modal } from '@/shared/components/ui/Modal';
import { handleApiError } from '@/shared/utils/error-handler';

interface AttendanceFormProps {
  action: AttendanceActionType;
  onClose: () => void;
}

function AttendanceForm({ action, onClose }: AttendanceFormProps) {
  const isCheckIn = action === AttendanceAction.CheckIn;
  const schema = useMemo(() => createAttendanceSchema(isCheckIn), [isCheckIn]);
  const [submitError, setSubmitError] = useState<string>();

  const checkInMutation = useCheckInAttendance();
  const checkOutMutation = useCheckOutAttendance();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<AttendanceFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { workMode: '', note: '' },
  });

  const isSubmitting = checkInMutation.isPending || checkOutMutation.isPending;

  async function onSubmit(values: AttendanceFormValues) {
    setSubmitError(undefined);
    try {
      if (isCheckIn) {
        await checkInMutation.mutateAsync({
          work_mode: values.workMode as WorkModeType,
          note: values.note,
        });
      } else {
        await checkOutMutation.mutateAsync({ note: values.note });
      }
      onClose();
    } catch (error) {
      const handled = handleApiError(error, SYSTEM_ERROR_MESSAGE);
      if (handled.fieldErrors.work_mode) {
        setError('workMode', { message: handled.fieldErrors.work_mode });
      }
      if (handled.fieldErrors.note) {
        setError('note', { message: handled.fieldErrors.note });
      }
      setSubmitError(handled.message);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      {isCheckIn && (
        <SelectField
          label="Lokasi kerja"
          required
          hint="Pilih tempat kamu bekerja hari ini."
          placeholder="Pilih lokasi kerja"
          options={WORK_MODE_OPTIONS}
          error={errors.workMode?.message}
          {...register('workMode')}
        />
      )}
      <TextArea
        label="Catatan (opsional)"
        rows={3}
        error={errors.note?.message}
        {...register('note')}
      />
      <FormActions
        submitLabel={isCheckIn ? 'Catat Jam Masuk' : 'Catat Jam Pulang'}
        submitting={isSubmitting}
        submitError={submitError}
        onCancel={onClose}
      />
    </form>
  );
}

interface AttendanceModalProps {
  action: AttendanceActionType | null;
  onClose: () => void;
}

export function AttendanceModal({ action, onClose }: AttendanceModalProps) {
  return (
    <Modal open={action !== null} title="Catat Absensi" onClose={onClose}>
      {action && <AttendanceForm action={action} onClose={onClose} />}
    </Modal>
  );
}
