export interface BadgeItem {
  id: number;
  code: string;
  name: string;
  description: string | null;
  icon_name: string;
  awarded_at: string | null;
}

export interface StreakSummary {
  current_streak: number;
  longest_streak: number;
  early_bird_streak: number;
}

export interface BadgesData {
  streak: StreakSummary;
  badges: BadgeItem[];
}

export interface SplitBadges {
  earned: BadgeItem[];
  locked: BadgeItem[];
}
