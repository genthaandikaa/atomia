import { Button } from '@/shared/components/ui/Button';
import { ButtonVariant } from '@/shared/components/ui/button-variants';

interface FormActionsProps {
  submitLabel: string;
  submitting: boolean;
  submitError?: string;
  onCancel: () => void;
}

export function FormActions({ submitLabel, submitting, submitError, onCancel }: FormActionsProps) {
  return (
    <div className="flex flex-col gap-3">
      {submitError && (
        <p role="alert" className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger">
          {submitError}
        </p>
      )}
      <div className="flex justify-end gap-3">
        <Button variant={ButtonVariant.Secondary} onClick={onCancel}>
          Tutup
        </Button>
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Mengirim...' : submitLabel}
        </Button>
      </div>
    </div>
  );
}
