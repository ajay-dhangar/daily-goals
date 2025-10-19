import { useNavigate } from 'react-router-dom';
import { useGoals, getLeaderboard } from '../context/GoalsContext';
import { ArrowLeft, Crown, Flame, Trophy, Medal } from 'lucide-react';

export const Leaderboard = () => {
  const navigate = useNavigate();
  const { user } = useGoals();
  const leaderboard = [
    user,
    ...getLeaderboard(),
  ].sort((a, b) => b.total_xp - a.total_xp);

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Crown className="text-yellow-400 animate-pulse" size={32} />;
      case 1:
        return <Medal className="text-gray-400" size={28} />;
      case 2:
        return <Medal className="text-orange-400" size={28} />;
      default:
        return null;
    }
  };

  const getRankBg = (index: number) => {
    switch (index) {
      case 0:
        return 'bg-gradient-to-r from-yellow-400 via-yellow-500 to-orange-500 shadow-2xl scale-105';
      case 1:
        return 'bg-gradient-to-r from-gray-300 to-gray-400';
      case 2:
        return 'bg-gradient-to-r from-orange-300 to-orange-400';
      default:
        return 'bg-white';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12">
      <div className="max-w-5xl mx-auto px-4">
        <button
          onClick={() => navigate('/daily-goals')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Trophy className="text-yellow-500" size={40} />
            <h1 className="text-4xl font-bold text-gray-800">Top Daily Learners</h1>
          </div>
          <p className="text-gray-600">See who's crushing their learning goals</p>
        </div>

        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl p-8 mb-8 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-white">
            <div className="text-center">
              <Trophy className="mx-auto mb-2" size={48} />
              <p className="text-4xl font-bold">{leaderboard.length}</p>
              <p className="text-blue-100">Active Learners</p>
            </div>
            <div className="text-center">
              <Flame className="mx-auto mb-2" size={48} />
              <p className="text-4xl font-bold">{Math.max(...leaderboard.map(u => u.current_streak))}</p>
              <p className="text-purple-100">Longest Streak</p>
            </div>
            <div className="text-center">
              <Crown className="mx-auto mb-2" size={48} />
              <p className="text-4xl font-bold">{leaderboard[0]?.total_xp || 0}</p>
              <p className="text-pink-100">Top XP Score</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {leaderboard.map((learner, index) => (
            <div
              key={learner.id}
              className={`${getRankBg(index)} rounded-2xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl ${index > 2 ? 'border-2 border-gray-200' : ''}`}
            >
              <div className="flex items-center gap-6">
                <div className="flex items-center justify-center w-16 h-16 flex-shrink-0">
                  {getRankIcon(index) || (
                    <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                      <span className="text-xl font-bold text-gray-600">#{index + 1}</span>
                    </div>
                  )}
                </div>

                <div className="text-6xl flex-shrink-0">{learner.avatar_url}</div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className={`text-xl font-bold truncate ${index === 0 ? 'text-white' : 'text-gray-800'}`}>
                      {learner.username}
                    </h3>
                    {learner.id === user.id && (
                      <span className="px-2 py-1 bg-blue-500 text-white text-xs font-semibold rounded-full">
                        You
                      </span>
                    )}
                  </div>
                  <p className={`text-sm truncate ${index === 0 ? 'text-yellow-100' : 'text-gray-600'}`}>
                    {learner.email}
                  </p>
                </div>

                <div className="flex gap-6">
                  <div className="text-center">
                    <div className="flex items-center gap-1 justify-center mb-1">
                      <Flame className={index === 0 ? 'text-white' : 'text-orange-500'} size={20} />
                      <p className={`text-2xl font-bold ${index === 0 ? 'text-white' : 'text-gray-800'}`}>
                        {learner.current_streak}
                      </p>
                    </div>
                    <p className={`text-xs ${index === 0 ? 'text-yellow-100' : 'text-gray-600'}`}>
                      Day Streak
                    </p>
                  </div>

                  <div className="text-center">
                    <div className="flex items-center gap-1 justify-center mb-1">
                      <Trophy className={index === 0 ? 'text-white' : 'text-yellow-500'} size={20} />
                      <p className={`text-2xl font-bold ${index === 0 ? 'text-white' : 'text-gray-800'}`}>
                        {learner.total_xp}
                      </p>
                    </div>
                    <p className={`text-xs ${index === 0 ? 'text-yellow-100' : 'text-gray-600'}`}>
                      Total XP
                    </p>
                  </div>
                </div>
              </div>

              {index === 0 && (
                <div className="mt-4 pt-4 border-t border-yellow-300 flex items-center justify-center gap-2">
                  <Crown className="text-yellow-200" size={20} />
                  <span className="text-white font-semibold">Current Champion</span>
                  <Crown className="text-yellow-200" size={20} />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-8 text-white text-center shadow-xl">
          <h3 className="text-2xl font-bold mb-2">Want to climb the ranks?</h3>
          <p className="text-blue-100 mb-4">
            Complete more goals, maintain your streak, and earn XP to reach the top!
          </p>
          <button
            onClick={() => navigate('/daily-goals/add')}
            className="bg-white text-purple-600 px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition-colors"
          >
            Set New Goal
          </button>
        </div>
      </div>
    </div>
  );
};
