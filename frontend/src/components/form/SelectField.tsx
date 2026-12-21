import type { SelectHTMLAttributes } from 'react';
import { FieldFrame } from './FieldFrame';
import { controlClass } from './fieldStyles';
import { useFieldA11y } from './useFieldA11y';

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectFieldProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id' | 'className' | 'children'> {
  label: string;
  options: readonly SelectOption[];
  placeholder?: string;
  hint?: string;
  error?: string;
}

export function SelectField({
  label,
  options,
  placeholder,
  hint,
  error,
  required,
  ...selectProps
}: SelectFieldProps) {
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
      <select
        {...selectProps}
        id={controlId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={controlClass(Boolean(error))}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldFrame>
  );
}
