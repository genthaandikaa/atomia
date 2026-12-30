import { POINTS_SUBTITLE, POINTS_TITLE, PointsPanel } from '@/features/points';
import { PageTemplate } from '@/shared/components/layout/PageTemplate';

export function MyPerformancePage() {
  return (
    <PageTemplate title={POINTS_TITLE} subtitle={POINTS_SUBTITLE}>
      <PointsPanel />
    </PageTemplate>
  );
}
