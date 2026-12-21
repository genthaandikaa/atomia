import { useId } from 'react';

export function useFieldA11y(hasHint: boolean, hasError: boolean) {
  const controlId = useId();
  const hintId = `${controlId}-hint`;
  const errorId = `${controlId}-error`;
  const describedBy = [hasError ? errorId : null, hasHint ? hintId : null].filter(Boolean).join(' ');

  return { controlId, hintId, errorId, describedBy: describedBy || undefined };
}
