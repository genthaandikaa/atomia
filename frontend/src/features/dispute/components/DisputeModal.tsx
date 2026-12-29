import { zodResolver } from '@hookform/resolvers/zod';
import { useState, type ChangeEvent } from 'react';
import { useForm } from 'react-hook-form';
import {
  DISPUTE_LOAD_FAILED_MESSAGE,
  DISPUTE_NO_ELIGIBLE_MESSAGE,
  DISPUTE_SUBMIT_FAILED_MESSAGE,
  DISPUTE_WINDOW_INFO,
} from '@/features/dispute/constants/dispute-messages';
import { DISPUTE_MAX_ATTACHMENT_MB } from '@/features/dispute/constants/dispute-options';
import { useEligibleViolations, useSubmitDispute } from '@/features/dispute/hooks/useDispute';
import { formatDisputeDateTime, isDeadlinePassed } from '@/features/dispute/services/dispute-time.service';
import type { DisputeFormProps, DisputeModalProps } from '@/features/dispute/types/dispute-components.type';
import { disputeSchema, type DisputeFormValues } from '@/features/dispute/validation/dispute.schema';
import { FormField } from '@/shared/components/form/FormField';
import { SelectField } from '@/shared/components/form/SelectField';
import { TextArea } from '@/shared/components/form/TextArea';
import { Button } from '@/shared/components/ui/Button';
import { ButtonVariant } from '@/shared/components/ui/button-variants';
import { FormActions } from '@/shared/components/ui/FormActions';
import { Modal } from '@/shared/components/ui/Modal';
import { Spinner } from '@/shared/components/ui/Spinner';
import { handleApiError } from '@/shared/utils/error-handler';

function DisputeForm({ onClose }: DisputeFormProps) {
  const violationsQuery = useEligibleViolations();
  const submitMutation = useSubmitDispute();
  const [submitError, setSubmitError] = useState<string>();

  const {
    register,
    setValue,
    setError,
    handleSubmit,
    formState: { errors },
  } = useForm<DisputeFormValues>({
    resolver: zodResolver(disputeSchema),
    defaultValues: { violationId: '', reason: '', evidenceUrl: '', evidenceFile: null },
  });

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    setValue('evidenceFile', event.target.files?.[0] ?? null, { shouldValidate: true });
  }

  async function onSubmit(values: DisputeFormValues) {
    setSubmitError(undefined);
    const violation = violationsQuery.data?.find((item) => String(item.id) === values.violationId);
    if (violation && isDeadlinePassed(violation.dispute_deadline)) {
      setError('violationId', {
        message: `Batas pengajuan banding sudah lewat pada ${formatDisputeDateTime(violation.dispute_deadline)}.`,
      });
      return;
    }

    try {
      await submitMutation.mutateAsync({
        violation_id: Number(values.violationId),
        reason: values.reason.trim(),
        evidence_url: values.evidenceUrl.trim(),
        evidence_file: values.evidenceFile,
      });
      onClose();
    } catch (error) {
      const handled = handleApiError(error, DISPUTE_SUBMIT_FAILED_MESSAGE);
      if (handled.fieldErrors.violation_id) {
        setError('violationId', { message: handled.fieldErrors.violation_id });
      }
      if (handled.fieldErrors.reason) setError('reason', { message: handled.fieldErrors.reason });
      if (handled.fieldErrors.evidence_url) {
        setError('evidenceUrl', { message: handled.fieldErrors.evidence_url });
      }
      if (handled.fieldErrors.evidence_file) {
        setError('evidenceFile', { message: handled.fieldErrors.evidence_file });
      }
      setSubmitError(handled.message);
    }
  }

  if (violationsQuery.isPending) {
    return <Spinner label="Memuat daftar pelanggaran..." />;
  }

  if (violationsQuery.isError) {
    return (
      <div className="flex flex-col items-start gap-3">
        <p className="text-sm text-danger">{DISPUTE_LOAD_FAILED_MESSAGE}</p>
        <div className="flex gap-3">
          <Button variant={ButtonVariant.Secondary} onClick={() => void violationsQuery.refetch()}>
            Muat Ulang Data
          </Button>
          <Button variant={ButtonVariant.Secondary} onClick={onClose}>
            Tutup
          </Button>
        </div>
      </div>
    );
  }

  const options = violationsQuery.data.map((item) => ({
    value: String(item.id),
    label: `${item.title} (batas ${formatDisputeDateTime(item.dispute_deadline)})`,
  }));

  if (options.length === 0) {
    return (
      <div className="flex flex-col items-start gap-3">
        <p className="text-sm text-ink-secondary">{DISPUTE_NO_ELIGIBLE_MESSAGE}</p>
        <Button variant={ButtonVariant.Secondary} onClick={onClose}>
          Tutup
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      <p className="rounded-lg border border-warn bg-warn-soft px-4 py-3 text-sm text-ink">
        {DISPUTE_WINDOW_INFO}
      </p>
      <SelectField
        label="Pelanggaran yang dibanding"
        required
        placeholder="Pilih pelanggaran"
        options={options}
        error={errors.violationId?.message}
        {...register('violationId')}
      />
      <TextArea
        label="Alasan banding"
        required
        rows={4}
        error={errors.reason?.message}
        {...register('reason')}
      />
      <FormField
        label="Tautan bukti tambahan"
        type="url"
        hint="Tempel tautan yang mendukung alasanmu. Awali dengan https://."
        error={errors.evidenceUrl?.message}
        {...register('evidenceUrl')}
      />
      <FormField
        label="Lampiran bukti tambahan"
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        hint={`Format PDF, JPG, atau PNG, maksimal ${DISPUTE_MAX_ATTACHMENT_MB} MB.`}
        onChange={handleFileChange}
        error={errors.evidenceFile?.message}
      />
      <FormActions
        submitLabel="Kirim Banding"
        submitting={submitMutation.isPending}
        submitError={submitError}
        onCancel={onClose}
      />
    </form>
  );
}

export function DisputeModal({ open, onClose }: DisputeModalProps) {
  return (
    <Modal open={open} title="Ajukan Banding" onClose={onClose}>
      <DisputeForm onClose={onClose} />
    </Modal>
  );
}
