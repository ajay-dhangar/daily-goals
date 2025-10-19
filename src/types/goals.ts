export interface User {
  id: string;
  email: string;
  username: string;
  avatar_url: string;
  total_xp: number;
  current_streak: number;
  longest_streak: number;
}

export interface DailyGoal {
  id: string;
  user_id: string;
  title: string;
  description: string;
  category: string;
  time_commitment: number;
  reminder_enabled: boolean;
  is_completed: boolean;
  completed_at?: string;
  created_at: string;
}

export interface GoalCompletion {
  id: string;
  user_id: string;
  goal_id: string;
  xp_earned: number;
  completed_at: string;
}

export interface UserBadge {
  id: string;
  user_id: string;
  badge_type: string;
  badge_title: string;
  earned_at: string;
}

export interface MotivationalQuote {
  id: string;
  quote_text: string;
  author: string;
  category: string;
}

export type GoalCategory = 'Coding' | 'Design' | 'Reading' | 'Practice' | 'Fitness' | 'Other';
