import { useState, type ChangeEvent, type FormEvent } from 'react';
import { SelectField } from '@/components/form/SelectField';
import { TextArea } from '@/components/form/TextArea';
import { FormActions } from '@/components/ui/FormActions';
import { Modal } from '@/components/ui/Modal';
import { checkIn, checkOut, type AttendanceRecord } from '@/services/hris';

export type AttendanceAction = 'check-in' | 'check-out';

const WORK_MODE_OPTIONS = [
  { value: 'office', label: 'Kantor' },
  { value: 'remote', label: 'Remote' },
  { value: 'field', label: 'Lapangan' },
] as const;

const MAX_NOTE_LENGTH = 200;
const SYSTEM_ERROR_MESSAGE = 'Terjadi gangguan di sistem. Coba lagi beberapa saat lagi.';

interface AttendanceErrors {
  workMode?: string;
  note?: string;
}

interface AttendanceModalProps {
  action: AttendanceAction | null;
  onClose: () => void;
  onRecorded: (record: AttendanceRecord) => void;
}

interface AttendanceFormProps {
  action: AttendanceAction;
  onClose: () => void;
  onRecorded: (record: AttendanceRecord) => void;
}

function AttendanceForm({ action, onClose, onRecorded }: AttendanceFormProps) {
  const [workMode, setWorkMode] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<AttendanceErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string>();
  const isCheckIn = action === 'check-in';

  function handleWorkModeChange(event: ChangeEvent<HTMLSelectElement>) {
    setWorkMode(event.target.value);
    setErrors((previous) => ({ ...previous, workMode: undefined }));
  }

  function handleNoteChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setNote(event.target.value);
    setErrors((previous) => ({ ...previous, note: undefined }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const selectedMode = WORK_MODE_OPTIONS.find((option) => option.value === workMode);
    const nextErrors: AttendanceErrors = {};
    if (isCheckIn && !selectedMode) nextErrors.workMode = 'Pilih lokasi kerja.';
    if (note.length > MAX_NOTE_LENGTH) {
      nextErrors.note = `Catatan maksimal ${MAX_NOTE_LENGTH} karakter. Kurangi ${note.length - MAX_NOTE_LENGTH} karakter.`;
    }
    if (nextErrors.workMode || nextErrors.note) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError(undefined);
    try {
      const record = selectedMode
        ? await checkIn({ work_mode: selectedMode.value, note })
        : await checkOut({ note });
      onRecorded(record);
      onClose();
    } catch {
      setSubmitError(SYSTEM_ERROR_MESSAGE);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {isCheckIn && (
        <SelectField
          label="Lokasi kerja"
          required
          hint="Pilih tempat kamu bekerja hari ini."
          placeholder="Pilih lokasi kerja"
          options={WORK_MODE_OPTIONS}
          value={workMode}
          onChange={handleWorkModeChange}
          error={errors.workMode}
        />
      )}
      <TextArea
        label="Catatan (opsional)"
        rows={3}
        value={note}
        onChange={handleNoteChange}
        error={errors.note}
      />
      <FormActions
        submitLabel={isCheckIn ? 'Catat Jam Masuk' : 'Catat Jam Pulang'}
        submitting={submitting}
        submitError={submitError}
        onCancel={onClose}
      />
    </form>
  );
}

export function AttendanceModal({ action, onClose, onRecorded }: AttendanceModalProps) {
  return (
    <Modal open={action !== null} title="Catat Absensi" onClose={onClose}>
      {action && <AttendanceForm action={action} onClose={onClose} onRecorded={onRecorded} />}
    </Modal>
  );
}
