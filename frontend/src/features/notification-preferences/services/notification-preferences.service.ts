import { NOTIFICATION_CATEGORIES } from '@/features/notification-preferences/constants/notification-options';

export function resolveCategory(category: string): { label: string; description: string } {
  return NOTIFICATION_CATEGORIES[category] ?? { label: category, description: '' };
}

export function toggleKey(category: string, channel: string): string {
  return `${category}:${channel}`;
}
