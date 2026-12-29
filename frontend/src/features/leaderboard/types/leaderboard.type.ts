export interface LeaderboardEntry {
  user_id: number;
  name: string;
  department_name: string | null;
  achievement_points: number;
  current_streak: number;
}

export interface LeaderboardData {
  period_label: string;
  entries: LeaderboardEntry[];
}

export interface RankedEntry extends LeaderboardEntry {
  rank: number;
}
