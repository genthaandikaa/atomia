import { FieldFrame } from '@/shared/components/form/FieldFrame';
import { useFieldA11y } from '@/shared/components/form/useFieldA11y';
import type { ComputedFieldProps } from '@/shared/types/form.type';

export function ComputedField({ label, value, hint }: ComputedFieldProps) {
  const { controlId, hintId, errorId, describedBy } = useFieldA11y(Boolean(hint), false);

  return (
    <FieldFrame controlId={controlId} hintId={hintId} errorId={errorId} label={label} hint={hint}>
      <output
        id={controlId}
        aria-describedby={describedBy}
        className="block rounded-lg border border-border bg-canvas px-3 py-2 text-sm tabular-nums text-ink"
      >
        {value}
      </output>
    </FieldFrame>
  );
}
