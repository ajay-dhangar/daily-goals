import { useNavigate } from 'react-router-dom';
import { useGoals } from '../context/GoalsContext';
import { ProgressBar } from '../components/ProgressBar';
import { Badge } from '../components/Badge';
import { ArrowLeft, TrendingUp, Clock, Award, Download, Share2 } from 'lucide-react';

export const Analytics = () => {
  const navigate = useNavigate();
  const { user, goals, badges, completions } = useGoals();

  const completedGoals = goals.filter(g => g.is_completed).length;
  const totalGoals = goals.length;
  const completionRate = totalGoals > 0 ? (completedGoals / totalGoals) * 100 : 0;

  const totalMinutesSpent = goals
    .filter(g => g.is_completed)
    .reduce((sum, g) => sum + g.time_commitment, 0);

  const categoryStats = goals.reduce((acc, goal) => {
    if (goal.is_completed) {
      acc[goal.category] = (acc[goal.category] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);

  const weeklyData = [
    { day: 'Mon', completed: 3 },
    { day: 'Tue', completed: 5 },
    { day: 'Wed', completed: 4 },
    { day: 'Thu', completed: 6 },
    { day: 'Fri', completed: 4 },
    { day: 'Sat', completed: 2 },
    { day: 'Sun', completed: 3 },
  ];

  const maxCompleted = Math.max(...weeklyData.map(d => d.completed));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <button
          onClick={() => navigate('/daily-goals')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Your Learning Insights</h1>
          <p className="text-gray-600">Track your progress and celebrate your achievements</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-xl">
            <TrendingUp className="mb-4" size={40} />
            <p className="text-3xl font-bold mb-2">{completedGoals}</p>
            <p className="text-blue-100">Goals Completed</p>
            <p className="text-sm text-blue-200 mt-2">Out of {totalGoals} total</p>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-xl">
            <Clock className="mb-4" size={40} />
            <p className="text-3xl font-bold mb-2">{totalMinutesSpent}</p>
            <p className="text-purple-100">Minutes Spent</p>
            <p className="text-sm text-purple-200 mt-2">{Math.round(totalMinutesSpent / 60)} hours total</p>
          </div>

          <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl p-6 text-white shadow-xl">
            <Award className="mb-4" size={40} />
            <p className="text-3xl font-bold mb-2">{user.total_xp}</p>
            <p className="text-pink-100">XP Gained</p>
            <p className="text-sm text-pink-200 mt-2">Level {Math.floor(user.total_xp / 500) + 1}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Weekly Progress</h2>
            <div className="space-y-4">
              {weeklyData.map(({ day, completed }) => (
                <div key={day} className="flex items-center gap-4">
                  <span className="w-12 text-sm font-semibold text-gray-600">{day}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-8 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-400 to-purple-500 rounded-full transition-all duration-500 flex items-center justify-end pr-2"
                          style={{ width: `${(completed / maxCompleted) * 100}%` }}
                        >
                          <span className="text-white text-xs font-bold">{completed}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Category Breakdown</h2>
            <div className="space-y-4">
              {Object.entries(categoryStats).map(([category, count]) => (
                <ProgressBar
                  key={category}
                  label={category}
                  progress={(count / completedGoals) * 100}
                  color="bg-gradient-to-r from-blue-500 to-purple-500"
                  showPercentage={false}
                />
              ))}
              {Object.keys(categoryStats).length === 0 && (
                <p className="text-gray-500 text-center py-8">No completed goals yet!</p>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Achievement Badges</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {badges.map(badge => (
              <Badge key={badge.id} title={badge.badge_title} type={badge.badge_type} size="lg" />
            ))}
            {badges.length < 6 && (
              <>
                <div className="flex flex-col items-center gap-2 opacity-40">
                  <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center">
                    <Award size={40} className="text-gray-400" />
                  </div>
                  <span className="text-xs text-gray-500 text-center">Locked</span>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-8 shadow-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-white">
              <h2 className="text-2xl font-bold mb-2">Export Your Progress</h2>
              <p className="text-blue-100">Download your learning report or share your achievements</p>
            </div>
            <div className="flex gap-4">
              <button className="flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                <Download size={20} />
                Download Report
              </button>
              <button className="flex items-center gap-2 bg-white bg-opacity-20 text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-30 transition-colors backdrop-blur-sm">
                <Share2 size={20} />
                Share
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
