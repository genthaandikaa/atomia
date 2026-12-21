import type { InputHTMLAttributes } from 'react';
import { FieldFrame } from './FieldFrame';
import { controlClass } from './fieldStyles';
import { useFieldA11y } from './useFieldA11y';

interface FormFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'className'> {
  label: string;
  hint?: string;
  error?: string;
}

export function FormField({ label, hint, error, required, ...inputProps }: FormFieldProps) {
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
      <input
        {...inputProps}
        id={controlId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={controlClass(Boolean(error))}
      />
    </FieldFrame>
  );
}
