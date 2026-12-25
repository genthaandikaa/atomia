import type { InputHTMLAttributes, Ref } from 'react';
import { FieldFrame } from '@/shared/components/form/FieldFrame';
import { controlClass } from '@/shared/components/form/field-styles';
import { useFieldA11y } from '@/shared/components/form/useFieldA11y';

interface FormFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'className'> {
  label: string;
  hint?: string;
  error?: string;
  ref?: Ref<HTMLInputElement>;
}

export function FormField({ label, hint, error, required, ref, ...inputProps }: FormFieldProps) {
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
        ref={ref}
        id={controlId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={controlClass(Boolean(error))}
      />
    </FieldFrame>
  );
}
