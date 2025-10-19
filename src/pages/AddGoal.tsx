import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGoals } from '../context/GoalsContext';
import { GoalCategory } from '../types/goals';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

const categories: GoalCategory[] = ['Coding', 'Design', 'Reading', 'Practice', 'Fitness', 'Other'];

export const AddGoal = () => {
  const navigate = useNavigate();
  const { addGoal } = useGoals();
  const [showSuccess, setShowSuccess] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Coding' as GoalCategory,
    time_commitment: 30,
    reminder_enabled: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addGoal(formData);
    setShowSuccess(true);

    setTimeout(() => {
      navigate('/daily-goals');
    }, 2000);
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-32 h-32 bg-green-100 rounded-full mb-6 animate-bounce">
            <CheckCircle2 size={64} className="text-green-500" />
          </div>
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Goal Added!</h2>
          <p className="text-xl text-gray-600">Let's make it happen 💪</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12">
      <div className="max-w-3xl mx-auto px-4">
        <button
          onClick={() => navigate('/daily-goals')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Add a New Daily Goal</h1>
            <p className="text-gray-600">Set a goal and commit to making progress today</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Goal Title
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., Study React.js for 1 hour"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Add more details about your goal..."
                rows={4}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as GoalCategory })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors bg-white"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Time Commitment (minutes)
                </label>
                <input
                  type="number"
                  required
                  min="5"
                  max="480"
                  value={formData.time_commitment}
                  onChange={(e) => setFormData({ ...formData, time_commitment: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <p className="font-semibold text-gray-800">Enable Reminder</p>
                <p className="text-sm text-gray-600">Get notified about this goal</p>
              </div>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, reminder_enabled: !formData.reminder_enabled })}
                className={`relative w-16 h-8 rounded-full transition-colors duration-300 ${
                  formData.reminder_enabled ? 'bg-blue-500' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${
                    formData.reminder_enabled ? 'transform translate-x-8' : ''
                  }`}
                />
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              Save Goal
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
