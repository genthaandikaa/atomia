import type { Ref, TextareaHTMLAttributes } from 'react';
import { FieldFrame } from '@/shared/components/form/FieldFrame';
import { controlClass } from '@/shared/components/form/field-styles';
import { useFieldA11y } from '@/shared/components/form/useFieldA11y';

interface TextAreaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id' | 'className'> {
  label: string;
  hint?: string;
  error?: string;
  ref?: Ref<HTMLTextAreaElement>;
}

export function TextArea({ label, hint, error, required, rows = 4, ref, ...textAreaProps }: TextAreaProps) {
  const { controlId, hintId, errorId, describedBy } = useFieldA11y(Boolean(hint), Boolean(error));

  return (
    <FieldFrame
      controlId={controlId}
      hintId={hintId}
      errorId={errorId}
      label={label}
      required={required}
      hint={hint}
      error={error}
    >
      <textarea
        {...textAreaProps}
        ref={ref}
        id={controlId}
        rows={rows}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`${controlClass(Boolean(error))} resize-y`}
      />
    </FieldFrame>
  );
}
