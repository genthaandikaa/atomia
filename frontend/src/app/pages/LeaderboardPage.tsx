import {
  LEADERBOARD_SUBTITLE,
  LEADERBOARD_TITLE,
  LeaderboardPanel,
} from '@/features/leaderboard';
import { PageTemplate } from '@/shared/components/layout/PageTemplate';

export function LeaderboardPage() {
  return (
    <PageTemplate title={LEADERBOARD_TITLE} subtitle={LEADERBOARD_SUBTITLE}>
      <LeaderboardPanel />
    </PageTemplate>
  );
}
