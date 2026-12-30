import {
  NOTIFICATIONS_SUBTITLE,
  NOTIFICATIONS_TITLE,
  PreferencesPanel,
} from '@/features/notification-preferences';
import { PageTemplate } from '@/shared/components/layout/PageTemplate';

export function NotificationPreferencesPage() {
  return (
    <PageTemplate title={NOTIFICATIONS_TITLE} subtitle={NOTIFICATIONS_SUBTITLE}>
      <PreferencesPanel />
    </PageTemplate>
  );
}
