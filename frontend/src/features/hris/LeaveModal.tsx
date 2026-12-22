import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { ComputedField } from '@/components/form/ComputedField';
import { FormField } from '@/components/form/FormField';
import { SelectField } from '@/components/form/SelectField';
import { TextArea } from '@/components/form/TextArea';
import { FormActions } from '@/components/ui/FormActions';
import { Modal } from '@/components/ui/Modal';
import { fetchLeaveBalance, submitLeaveRequest } from '@/services/hris';
import { MIN_REASON_LENGTH, REASON_TOO_SHORT_MESSAGE, SUBMIT_FAILED_MESSAGE } from './messages';

const LEAVE_TYPE_OPTIONS = [
  { value: 'annual', label: 'Cuti Tahunan' },
  { value: 'sick', label: 'Cuti Sakit' },
  { value: 'permit', label: 'Izin' },
] as const;

const ATTACHMENT_TYPES: readonly string[] = ['application/pdf', 'image/jpeg', 'image/png'];
const MAX_ATTACHMENT_MB = 5;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

type LeaveField = 'leaveType' | 'startDate' | 'endDate' | 'reason' | 'attachment';
type LeaveErrors = Partial<Record<LeaveField, string>>;

type BalanceState =
  | { status: 'loading' }
  | { status: 'ready'; remainingDays: number }
  | { status: 'failed' };

function countLeaveDays(startDate: string, endDate: string): number {
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  return Math.round((end.getTime() - start.getTime()) / MS_PER_DAY) + 1;
}

function BalanceLine({ balance }: { balance: BalanceState }) {
  if (balance.status === 'loading') return <p className="text-sm text-ink-secondary">Memuat sisa cuti...</p>;
  if (balance.status === 'failed') {
    return <p className="text-sm text-ink-secondary">Sisa cuti belum bisa ditampilkan.</p>;
  }
  return (
    <p className="text-sm text-ink-secondary">
      Sisa cuti: <strong className="font-semibold text-ink">{balance.remainingDays} hari</strong>
    </p>
  );
}

interface LeaveFormProps {
  onClose: () => void;
}

function LeaveForm({ onClose }: LeaveFormProps) {
  const [leaveType, setLeaveType] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [attachment, setAttachment] = useState<File | null>(null);
  const [balance, setBalance] = useState<BalanceState>({ status: 'loading' });
  const [errors, setErrors] = useState<LeaveErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string>();

  useEffect(() => {
    let active = true;

    fetchLeaveBalance()
      .then((payload) => {
        if (active) setBalance({ status: 'ready', remainingDays: payload.remaining_days });
      })
      .catch(() => {
        if (active) setBalance({ status: 'failed' });
      });

    return () => {
      active = false;
    };
  }, []);

  const hasValidRange = startDate !== '' && endDate !== '' && endDate >= startDate;
  const totalDays = hasValidRange ? countLeaveDays(startDate, endDate) : null;

  function clearError(field: LeaveField) {
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  }

  function handleLeaveTypeChange(event: ChangeEvent<HTMLSelectElement>) {
    setLeaveType(event.target.value);
    clearError('leaveType');
    clearError('attachment');
  }

  function handleStartDateChange(event: ChangeEvent<HTMLInputElement>) {
    setStartDate(event.target.value);
    clearError('startDate');
    clearError('endDate');
  }

  function handleEndDateChange(event: ChangeEvent<HTMLInputElement>) {
    setEndDate(event.target.value);
    clearError('endDate');
  }

  function handleReasonChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setReason(event.target.value);
    clearError('reason');
  }

  function handleAttachmentChange(event: ChangeEvent<HTMLInputElement>) {
    setAttachment(event.target.files?.[0] ?? null);
    clearError('attachment');
  }

  function validate(): LeaveErrors {
    const nextErrors: LeaveErrors = {};
    const selectedType = LEAVE_TYPE_OPTIONS.find((option) => option.value === leaveType);

    if (!selectedType) nextErrors.leaveType = 'Pilih jenis cuti.';
    if (!startDate) nextErrors.startDate = 'Pilih tanggal mulai.';
    if (!endDate) {
      nextErrors.endDate = 'Pilih tanggal selesai.';
    } else if (startDate && endDate < startDate) {
      nextErrors.endDate = 'Tanggal selesai harus sama dengan atau setelah tanggal mulai.';
    } else if (
      selectedType?.value === 'annual' &&
      totalDays !== null &&
      balance.status === 'ready' &&
      totalDays > balance.remainingDays
    ) {
      nextErrors.endDate = `Sisa cuti tidak cukup. Kamu mengajukan ${totalDays} hari, sisa ${balance.remainingDays} hari.`;
    }
    if (reason.trim().length < MIN_REASON_LENGTH) nextErrors.reason = REASON_TOO_SHORT_MESSAGE;

    if (attachment === null && selectedType?.value === 'sick') {
      nextErrors.attachment = 'Lampirkan surat dokter untuk cuti sakit.';
    } else if (
      attachment !== null &&
      (!ATTACHMENT_TYPES.includes(attachment.type) || attachment.size > MAX_ATTACHMENT_MB * 1024 * 1024)
    ) {
      nextErrors.attachment = `Gunakan file PDF, JPG, atau PNG, maksimal ${MAX_ATTACHMENT_MB} MB.`;
    }
    return nextErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const selectedType = LEAVE_TYPE_OPTIONS.find((option) => option.value === leaveType);
    const nextErrors = validate();
    if (!selectedType || Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError(undefined);
    try {
      await submitLeaveRequest({
        leave_type: selectedType.value,
        start_date: startDate,
        end_date: endDate,
        reason: reason.trim(),
        attachment,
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
      <BalanceLine balance={balance} />
      <SelectField
        label="Jenis cuti"
        required
        hint="Cuti sakit wajib melampirkan surat dokter."
        placeholder="Pilih jenis cuti"
        options={LEAVE_TYPE_OPTIONS}
        value={leaveType}
        onChange={handleLeaveTypeChange}
        error={errors.leaveType}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label="Tanggal mulai"
          type="date"
          required
          value={startDate}
          onChange={handleStartDateChange}
          error={errors.startDate}
        />
        <FormField
          label="Tanggal selesai"
          type="date"
          required
          value={endDate}
          onChange={handleEndDateChange}
          error={errors.endDate}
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
        value={reason}
        onChange={handleReasonChange}
        error={errors.reason}
      />
      <FormField
        label="Lampiran"
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        hint={`Format PDF, JPG, atau PNG, maksimal ${MAX_ATTACHMENT_MB} MB.`}
        onChange={handleAttachmentChange}
        error={errors.attachment}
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
