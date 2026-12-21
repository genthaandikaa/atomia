import type { TextareaHTMLAttributes } from 'react';
import { FieldFrame } from './FieldFrame';
import { controlClass } from './fieldStyles';
import { useFieldA11y } from './useFieldA11y';

interface TextAreaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id' | 'className'> {
  label: string;
  hint?: string;
  error?: string;
}

export function TextArea({ label, hint, error, required, rows = 4, ...textAreaProps }: TextAreaProps) {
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
