import { FieldFrame } from '@/shared/components/form/FieldFrame';
import { controlClass } from '@/shared/components/form/field-styles';
import { useFieldA11y } from '@/shared/components/form/useFieldA11y';
import type { SelectFieldProps } from '@/shared/types/form.type';

export function SelectField({
  label,
  options,
  placeholder,
  hint,
  error,
  required,
  ref,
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
        ref={ref}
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
