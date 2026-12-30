import { useState } from 'react';
import { PreferenceSwitch } from '@/features/notification-preferences/components/PreferenceSwitch';
import { NOTIFICATION_CHANNELS } from '@/features/notification-preferences/constants/notification-options';
import {
  NOTIFICATIONS_CHANNEL_HINT,
  NOTIFICATIONS_EMPTY_BODY,
  NOTIFICATIONS_EMPTY_TITLE,
  NOTIFICATIONS_ERROR_BODY,
  NOTIFICATIONS_ERROR_TITLE,
  NOTIFICATIONS_LOADING_TITLE,
} from '@/features/notification-preferences/constants/notification-messages';
import {
  useNotificationPreferences,
  useUpdateNotificationPreference,
} from '@/features/notification-preferences/hooks/useNotificationPreferences';
import {
  resolveCategory,
  toggleKey,
} from '@/features/notification-preferences/services/notification-preferences.service';
import type { NotificationChannel } from '@/features/notification-preferences/types/notification-preferences.type';
import { StatePanel } from '@/shared/components/ui/StatePanel';

export function PreferencesPanel() {
  const { data, isPending, isError, refetch } = useNotificationPreferences();
  const update = useUpdateNotificationPreference();
  const [savingKey, setSavingKey] = useState<string | null>(null);

  async function handleToggle(category: string, channel: NotificationChannel, enabled: boolean) {
    setSavingKey(toggleKey(category, channel));
    try {
      await update.mutateAsync({ category, channel, enabled });
    } catch {
      // Pesan galat sudah ditampilkan lewat toast di hook.
    } finally {
      setSavingKey(null);
    }
  }

  if (isPending) {
    return <StatePanel variant="loading" title={NOTIFICATIONS_LOADING_TITLE} />;
  }

  if (isError) {
    return (
      <StatePanel
        variant="error"
        title={NOTIFICATIONS_ERROR_TITLE}
        description={NOTIFICATIONS_ERROR_BODY}
        onAction={() => void refetch()}
      />
    );
  }

  if (data.length === 0) {
    return (
      <StatePanel
        variant="empty"
        title={NOTIFICATIONS_EMPTY_TITLE}
        description={NOTIFICATIONS_EMPTY_BODY}
      />
    );
  }

  return (
    <div className="space-y-4">
      <ul className="space-y-4">
        {data.map((row) => {
          const meta = resolveCategory(row.category);
          return (
            <li key={row.category} className="rounded-[10px] border border-border bg-surface p-5">
              <h2 className="text-base font-semibold text-ink">{meta.label}</h2>
              {meta.description && (
                <p className="mt-1 text-sm text-ink-secondary">{meta.description}</p>
              )}
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {NOTIFICATION_CHANNELS.map((channel) => (
                  <PreferenceSwitch
                    key={channel.key}
                    label={channel.label}
                    checked={row[channel.key]}
                    saving={savingKey === toggleKey(row.category, channel.key)}
                    onToggle={() => void handleToggle(row.category, channel.key, !row[channel.key])}
                  />
                ))}
              </div>
            </li>
          );
        })}
      </ul>
      <p className="text-xs text-ink-muted">{NOTIFICATIONS_CHANNEL_HINT}</p>
    </div>
  );
}
