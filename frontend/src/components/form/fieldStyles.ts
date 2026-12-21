const BASE_CLASS =
  'block w-full rounded-lg border bg-surface px-3 py-2 text-sm text-ink transition-colors duration-150 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ' +
  'disabled:cursor-not-allowed disabled:bg-canvas disabled:text-ink-muted ' +
  'file:mr-3 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-brand';

export function controlClass(hasError: boolean): string {
  const borderClass = hasError ? 'border-danger' : 'border-ink-muted hover:border-ink-secondary';
  return `${BASE_CLASS} ${borderClass}`;
}
