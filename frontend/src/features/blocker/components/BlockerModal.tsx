import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { PenaltyProtectionNotice } from '@/features/blocker/components/PenaltyProtectionNotice';
import {
  BLOCKER_CATEGORY_OPTIONS,
  BLOCKER_URGENCY_HINT,
  BLOCKER_URGENCY_OPTIONS,
  type BlockerCategoryValue,
  type BlockerUrgencyValue,
} from '@/features/blocker/constants/blocker-options';
import {
  BLOCKER_LOAD_FAILED_MESSAGE,
  BLOCKER_NO_TASK_MESSAGE,
  BLOCKER_SUBMIT_FAILED_MESSAGE,
} from '@/features/blocker/constants/blocker-messages';
import { useMyTodayTasks, useReportBlocker } from '@/features/blocker/hooks/useBlocker';
import type {
  BlockerFormProps,
  BlockerModalProps,
} from '@/features/blocker/types/blocker-components.type';
import { blockerSchema, type BlockerFormValues } from '@/features/blocker/validation/blocker.schema';
import { FormField } from '@/shared/components/form/FormField';
import { SelectField } from '@/shared/components/form/SelectField';
import { TextArea } from '@/shared/components/form/TextArea';
import { Button } from '@/shared/components/ui/Button';
import { ButtonVariant } from '@/shared/components/ui/button-variants';
import { FormActions } from '@/shared/components/ui/FormActions';
import { Modal } from '@/shared/components/ui/Modal';
import { Spinner } from '@/shared/components/ui/Spinner';
import { handleApiError } from '@/shared/utils/error-handler';

function isUrgency(value: string): value is BlockerUrgencyValue {
  return BLOCKER_URGENCY_OPTIONS.some((option) => option.value === value);
}

function BlockerForm({ onClose }: BlockerFormProps) {
  const tasksQuery = useMyTodayTasks();
  const reportMutation = useReportBlocker();
  const [submitError, setSubmitError] = useState<string>();

  const {
    register,
    control,
    setError,
    handleSubmit,
    formState: { errors },
  } = useForm<BlockerFormValues>({
    resolver: zodResolver(blockerSchema),
    defaultValues: { title: '', taskId: '', category: '', urgency: '', description: '' },
  });

  const urgency = useWatch({ control, name: 'urgency' });
  const urgencyHint = isUrgency(urgency) ? BLOCKER_URGENCY_HINT[urgency] : undefined;

  async function onSubmit(values: BlockerFormValues) {
    setSubmitError(undefined);
    try {
      await reportMutation.mutateAsync({
        taskId: Number(values.taskId),
        body: {
          title: values.title.trim(),
          category: values.category as BlockerCategoryValue,
          urgency: values.urgency as BlockerUrgencyValue,
          description: values.description.trim(),
        },
      });
      onClose();
    } catch (error) {
      const handled = handleApiError(error, BLOCKER_SUBMIT_FAILED_MESSAGE);
      if (handled.fieldErrors.title) setError('title', { message: handled.fieldErrors.title });
      if (handled.fieldErrors.category) setError('category', { message: handled.fieldErrors.category });
      if (handled.fieldErrors.urgency) setError('urgency', { message: handled.fieldErrors.urgency });
      if (handled.fieldErrors.description) {
        setError('description', { message: handled.fieldErrors.description });
      }
      setSubmitError(handled.message);
    }
  }

  if (tasksQuery.isPending) {
    return <Spinner label="Memuat tugas hari ini..." />;
  }

  if (tasksQuery.isError) {
    return (
      <div className="flex flex-col items-start gap-3">
        <p className="text-sm text-danger">{BLOCKER_LOAD_FAILED_MESSAGE}</p>
        <div className="flex gap-3">
          <Button variant={ButtonVariant.Secondary} onClick={() => void tasksQuery.refetch()}>
            Muat Ulang Data
          </Button>
          <Button variant={ButtonVariant.Secondary} onClick={onClose}>
            Tutup
          </Button>
        </div>
      </div>
    );
  }

  const taskOptions = tasksQuery.data.map((task) => ({ value: String(task.id), label: task.title }));

  if (taskOptions.length === 0) {
    return (
      <div className="flex flex-col items-start gap-3">
        <p className="text-sm text-ink-secondary">{BLOCKER_NO_TASK_MESSAGE}</p>
        <Button variant={ButtonVariant.Secondary} onClick={onClose}>
          Tutup
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      <PenaltyProtectionNotice />
      <FormField
        label="Judul blocker"
        required
        error={errors.title?.message}
        {...register('title')}
      />
      <SelectField
        label="Tugas yang terhambat"
        required
        placeholder="Pilih tugas"
        options={taskOptions}
        error={errors.taskId?.message}
        {...register('taskId')}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          label="Kategori"
          required
          placeholder="Pilih kategori"
          options={BLOCKER_CATEGORY_OPTIONS}
          error={errors.category?.message}
          {...register('category')}
        />
        <SelectField
          label="Tingkat dampak"
          required
          placeholder="Pilih dampak"
          options={BLOCKER_URGENCY_OPTIONS}
          hint={urgencyHint}
          error={errors.urgency?.message}
          {...register('urgency')}
        />
      </div>
      <TextArea
        label="Deskripsi hambatan"
        required
        rows={4}
        error={errors.description?.message}
        {...register('description')}
      />
      <FormActions
        submitLabel="Laporkan Blocker"
        submitting={reportMutation.isPending}
        submitError={submitError}
        onCancel={onClose}
      />
    </form>
  );
}

export function BlockerModal({ open, onClose }: BlockerModalProps) {
  return (
    <Modal open={open} title="Laporkan Blocker" onClose={onClose}>
      <BlockerForm onClose={onClose} />
    </Modal>
  );
}
