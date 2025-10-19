import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { DailyGoal, User, GoalCompletion, UserBadge, MotivationalQuote } from '../types/goals';

interface GoalsContextType {
  user: User;
  goals: DailyGoal[];
  completions: GoalCompletion[];
  badges: UserBadge[];
  quotes: MotivationalQuote[];
  addGoal: (goal: Omit<DailyGoal, 'id' | 'user_id' | 'created_at' | 'is_completed'>) => void;
  completeGoal: (goalId: string) => void;
  updateStreak: () => void;
}

const GoalsContext = createContext<GoalsContextType | undefined>(undefined);

const mockQuotes: MotivationalQuote[] = [
  { id: '1', quote_text: 'The only way to do great work is to love what you do.', author: 'Steve Jobs', category: 'Motivation' },
  { id: '2', quote_text: 'Code is like humor. When you have to explain it, it\'s bad.', author: 'Cory House', category: 'Coding' },
  { id: '3', quote_text: 'First, solve the problem. Then, write the code.', author: 'John Johnson', category: 'Problem Solving' },
  { id: '4', quote_text: 'Learning never exhausts the mind.', author: 'Leonardo da Vinci', category: 'Learning' },
  { id: '5', quote_text: 'The expert in anything was once a beginner.', author: 'Helen Hayes', category: 'Growth' },
  { id: '6', quote_text: 'Consistency is the key to success.', author: 'Unknown', category: 'Motivation' },
  { id: '7', quote_text: 'Small daily improvements over time lead to stunning results.', author: 'Robin Sharma', category: 'Growth' },
  { id: '8', quote_text: 'Your only limit is your mind.', author: 'Unknown', category: 'Motivation' },
];

const mockLeaderboard: User[] = [
  { id: '2', email: 'sarah@example.com', username: 'Sarah Chen', avatar_url: '👩‍💻', total_xp: 2850, current_streak: 21, longest_streak: 28 },
  { id: '3', email: 'mike@example.com', username: 'Mike Johnson', avatar_url: '👨‍💼', total_xp: 2640, current_streak: 18, longest_streak: 24 },
  { id: '4', email: 'emma@example.com', username: 'Emma Davis', avatar_url: '👩‍🎓', total_xp: 2410, current_streak: 15, longest_streak: 20 },
  { id: '5', email: 'alex@example.com', username: 'Alex Martinez', avatar_url: '👨‍🔬', total_xp: 2180, current_streak: 12, longest_streak: 16 },
];

export const GoalsProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User>({
    id: '1',
    email: 'user@codeharbor.com',
    username: 'CodeWarrior',
    avatar_url: '🚀',
    total_xp: 1250,
    current_streak: 7,
    longest_streak: 12,
  });

  const [goals, setGoals] = useState<DailyGoal[]>([
    {
      id: '1',
      user_id: '1',
      title: 'Study React.js for 1 hour',
      description: 'Complete the React hooks tutorial and practice',
      category: 'Coding',
      time_commitment: 60,
      reminder_enabled: true,
      is_completed: false,
      created_at: new Date().toISOString(),
    },
    {
      id: '2',
      user_id: '1',
      title: 'Practice DSA Problems',
      description: 'Solve 3 medium level problems on LeetCode',
      category: 'Practice',
      time_commitment: 90,
      reminder_enabled: true,
      is_completed: true,
      completed_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
    },
  ]);

  const [completions, setCompletions] = useState<GoalCompletion[]>([]);
  const [badges, setBadges] = useState<UserBadge[]>([
    { id: '1', user_id: '1', badge_type: 'streak', badge_title: 'Week Warrior', earned_at: new Date().toISOString() },
    { id: '2', user_id: '1', badge_type: 'consistency', badge_title: 'Consistency Master', earned_at: new Date().toISOString() },
  ]);

  const addGoal = (goalData: Omit<DailyGoal, 'id' | 'user_id' | 'created_at' | 'is_completed'>) => {
    const newGoal: DailyGoal = {
      ...goalData,
      id: Date.now().toString(),
      user_id: user.id,
      is_completed: false,
      created_at: new Date().toISOString(),
    };
    setGoals([...goals, newGoal]);
  };

  const completeGoal = (goalId: string) => {
    setGoals(goals.map(goal =>
      goal.id === goalId
        ? { ...goal, is_completed: true, completed_at: new Date().toISOString() }
        : goal
    ));

    const xpEarned = 50;
    const completion: GoalCompletion = {
      id: Date.now().toString(),
      user_id: user.id,
      goal_id: goalId,
      xp_earned: xpEarned,
      completed_at: new Date().toISOString(),
    };
    setCompletions([...completions, completion]);

    setUser({ ...user, total_xp: user.total_xp + xpEarned });

    if (goals.filter(g => g.is_completed).length + 1 >= 5 && !badges.some(b => b.badge_title === 'Focus Champion')) {
      setBadges([...badges, {
        id: Date.now().toString(),
        user_id: user.id,
        badge_type: 'achievement',
        badge_title: 'Focus Champion',
        earned_at: new Date().toISOString(),
      }]);
    }
  };

  const updateStreak = () => {
    const newStreak = user.current_streak + 1;
    setUser({
      ...user,
      current_streak: newStreak,
      longest_streak: Math.max(newStreak, user.longest_streak),
    });
  };

  return (
    <GoalsContext.Provider value={{
      user,
      goals,
      completions,
      badges,
      quotes: mockQuotes,
      addGoal,
      completeGoal,
      updateStreak,
    }}>
      {children}
    </GoalsContext.Provider>
  );
};

export const useGoals = () => {
  const context = useContext(GoalsContext);
  if (!context) {
    throw new Error('useGoals must be used within GoalsProvider');
  }
  return context;
};

export const getLeaderboard = (): User[] => {
  return mockLeaderboard;
};
