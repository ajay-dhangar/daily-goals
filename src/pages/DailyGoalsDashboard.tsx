import { Link } from 'react-router-dom';
import { useGoals } from '../context/GoalsContext';
import { CircularProgress } from '../components/CircularProgress';
import { Badge } from '../components/Badge';
import { GoalCard } from '../components/GoalCard';
import { Flame, Trophy, Zap, Plus, BarChart3, Users, Sparkles } from 'lucide-react';

export const DailyGoalsDashboard = () => {
  const { user, goals, badges, completeGoal, quotes } = useGoals();

  const todayGoals = goals.filter(g => {
    const today = new Date().toDateString();
    const goalDate = new Date(g.created_at).toDateString();
    return today === goalDate;
  });

  const completedToday = todayGoals.filter(g => g.is_completed).length;
  const totalToday = todayGoals.length;
  const progressPercentage = totalToday > 0 ? (completedToday / totalToday) * 100 : 0;

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-12 mb-8 shadow-2xl">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full -ml-32 -mb-32"></div>

          <div className="relative z-10 text-white">
            <h1 className="text-5xl font-bold mb-4">Stay Consistent. Learn Every Day.</h1>
            <p className="text-xl mb-8 text-blue-100">Set your learning goals, track your streaks, and level up daily with CodeHarborHub.</p>
            <Link
              to="/daily-goals/add"
              className="inline-flex items-center gap-2 bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              <Plus size={24} />
              Set My Daily Goal
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Your Progress Today</h2>
              <div className="flex gap-2">
                <Link to="/daily-goals/analytics" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <BarChart3 size={24} className="text-gray-600" />
                </Link>
                <Link to="/daily-goals/leaderboard" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Users size={24} className="text-gray-600" />
                </Link>
                <Link to="/daily-goals/motivation" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Sparkles size={24} className="text-gray-600" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="flex flex-col items-center">
                <CircularProgress progress={progressPercentage} label="Daily Goals" />
                <p className="mt-3 text-sm text-gray-600">{completedToday} of {totalToday} completed</p>
              </div>

              <div className="flex flex-col items-center justify-center bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6">
                <Flame size={48} className="text-orange-500 mb-2" />
                <p className="text-4xl font-bold text-orange-600">{user.current_streak}</p>
                <p className="text-sm text-gray-600 mt-1">Day Streak</p>
                <p className="text-xs text-gray-500 mt-2">Best: {user.longest_streak} days</p>
              </div>

              <div className="flex flex-col items-center justify-center bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6">
                <Zap size={48} className="text-yellow-500 mb-2" />
                <p className="text-4xl font-bold text-yellow-600">{user.total_xp}</p>
                <p className="text-sm text-gray-600 mt-1">XP Points</p>
                <p className="text-xs text-gray-500 mt-2">Keep learning!</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl p-6 mb-6">
              <div className="flex items-start gap-3">
                <Sparkles className="text-purple-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <p className="text-gray-800 italic text-lg">"{randomQuote.quote_text}"</p>
                  <p className="text-gray-600 text-sm mt-2">— {randomQuote.author}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <Link
                to="/daily-goals/add"
                className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-4 rounded-xl font-semibold text-center hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                Add New Goal
              </Link>
              <Link
                to="/daily-goals/analytics"
                className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-xl font-semibold text-center hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                View Analytics
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="flex items-center gap-2 mb-6">
              <Trophy className="text-yellow-500" size={28} />
              <h2 className="text-2xl font-bold text-gray-800">Your Badges</h2>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {badges.map(badge => (
                <Badge key={badge.id} title={badge.badge_title} type={badge.badge_type} size="md" />
              ))}
            </div>
            {badges.length === 0 && (
              <p className="text-gray-500 text-center py-8">Complete goals to earn badges!</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Today's Goals</h2>
            <Link
              to="/daily-goals/add"
              className="flex items-center gap-2 bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
            >
              <Plus size={20} />
              Add Goal
            </Link>
          </div>

          {todayGoals.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {todayGoals.map(goal => (
                <GoalCard key={goal.id} goal={goal} onComplete={completeGoal} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 mb-4">No goals set for today yet!</p>
              <Link
                to="/daily-goals/add"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                <Plus size={20} />
                Create Your First Goal
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
