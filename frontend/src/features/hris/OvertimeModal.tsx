import { useState, type ChangeEvent, type FormEvent } from 'react';
import { ComputedField } from '@/components/form/ComputedField';
import { FormField } from '@/components/form/FormField';
import { TextArea } from '@/components/form/TextArea';
import { FormActions } from '@/components/ui/FormActions';
import { Modal } from '@/components/ui/Modal';
import { submitOvertimeRequest } from '@/services/hris';
import { MIN_REASON_LENGTH, REASON_TOO_SHORT_MESSAGE, SUBMIT_FAILED_MESSAGE } from './messages';

type OvertimeField = 'workDate' | 'startTime' | 'endTime' | 'reason';
type OvertimeErrors = Partial<Record<OvertimeField, string>>;

function toMinutes(time: string): number {
  const [hours = 0, minutes = 0] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

function formatDuration(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes} menit`;
  if (minutes === 0) return `${hours} jam`;
  return `${hours} jam ${minutes} menit`;
}

interface OvertimeFormProps {
  onClose: () => void;
}

function OvertimeForm({ onClose }: OvertimeFormProps) {
  const [workDate, setWorkDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [reason, setReason] = useState('');
  const [errors, setErrors] = useState<OvertimeErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string>();

  const hasValidTimes = startTime !== '' && endTime !== '' && toMinutes(endTime) > toMinutes(startTime);
  const totalLabel = hasValidTimes ? formatDuration(toMinutes(endTime) - toMinutes(startTime)) : '-';

  function clearError(field: OvertimeField) {
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  }

  function handleWorkDateChange(event: ChangeEvent<HTMLInputElement>) {
    setWorkDate(event.target.value);
    clearError('workDate');
  }

  function handleStartTimeChange(event: ChangeEvent<HTMLInputElement>) {
    setStartTime(event.target.value);
    clearError('startTime');
    clearError('endTime');
  }

  function handleEndTimeChange(event: ChangeEvent<HTMLInputElement>) {
    setEndTime(event.target.value);
    clearError('endTime');
  }

  function handleReasonChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setReason(event.target.value);
    clearError('reason');
  }

  function validate(): OvertimeErrors {
    const nextErrors: OvertimeErrors = {};

    if (!workDate) nextErrors.workDate = 'Pilih tanggal lembur.';
    if (!startTime) nextErrors.startTime = 'Isi jam mulai.';
    if (!endTime) {
      nextErrors.endTime = 'Isi jam selesai.';
    } else if (startTime && !hasValidTimes) {
      nextErrors.endTime = 'Jam selesai harus setelah jam mulai.';
    }
    if (reason.trim().length < MIN_REASON_LENGTH) nextErrors.reason = REASON_TOO_SHORT_MESSAGE;
    return nextErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError(undefined);
    try {
      await submitOvertimeRequest({
        work_date: workDate,
        start_time: startTime,
        end_time: endTime,
        reason: reason.trim(),
      });
      onClose();
    } catch {
      setSubmitError(SUBMIT_FAILED_MESSAGE);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <FormField
        label="Tanggal lembur"
        type="date"
        required
        value={workDate}
        onChange={handleWorkDateChange}
        error={errors.workDate}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label="Jam mulai"
          type="time"
          required
          value={startTime}
          onChange={handleStartTimeChange}
          error={errors.startTime}
        />
        <FormField
          label="Jam selesai"
          type="time"
          required
          value={endTime}
          onChange={handleEndTimeChange}
          error={errors.endTime}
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
        value={reason}
        onChange={handleReasonChange}
        error={errors.reason}
      />
      <FormActions
        submitLabel="Kirim Pengajuan"
        submitting={submitting}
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
