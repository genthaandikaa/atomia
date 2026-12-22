import { AttendanceWidget } from './AttendanceWidget';

export function HrisSection() {
  return (
    <section aria-labelledby="hris-heading" className="mt-10 border-t border-border pt-10">
      <h2 id="hris-heading" className="mb-5 text-sm font-semibold uppercase tracking-wider text-ink-secondary">
        Kehadiran
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <AttendanceWidget />
      </div>
    </section>
  );
}
