import { Award, Flame, Medal, Star, Trophy, Zap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const ICONS: Readonly<Record<string, LucideIcon>> = {
  award: Award,
  flame: Flame,
  medal: Medal,
  star: Star,
  trophy: Trophy,
  zap: Zap,
};

export function BadgeIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? Award;
  return <Icon aria-hidden="true" className={className} />;
}
