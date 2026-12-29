import { BADGES_SUBTITLE, BADGES_TITLE, BadgesPanel } from '@/features/badges';
import { PageTemplate } from '@/shared/components/layout/PageTemplate';

export function BadgesPage() {
  return (
    <PageTemplate title={BADGES_TITLE} subtitle={BADGES_SUBTITLE}>
      <BadgesPanel />
    </PageTemplate>
  );
}
