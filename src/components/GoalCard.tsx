import { DailyGoal } from '../types/goals';
import { Clock, CheckCircle, Circle } from 'lucide-react';

interface GoalCardProps {
  goal: DailyGoal;
  onComplete?: (id: string) => void;
}

const categoryColors: Record<string, string> = {
  Coding: 'bg-blue-100 text-blue-800',
  Design: 'bg-purple-100 text-purple-800',
  Reading: 'bg-green-100 text-green-800',
  Practice: 'bg-orange-100 text-orange-800',
  Fitness: 'bg-red-100 text-red-800',
  Other: 'bg-gray-100 text-gray-800',
};

export const GoalCard = ({ goal, onComplete }: GoalCardProps) => {
  return (
    <div className={`bg-white rounded-xl p-6 shadow-md border-2 transition-all duration-300 hover:shadow-xl ${goal.is_completed ? 'border-green-400 bg-green-50' : 'border-gray-200'}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[goal.category] || categoryColors.Other}`}>
              {goal.category}
            </span>
            <div className="flex items-center gap-1 text-gray-500">
              <Clock size={14} />
              <span className="text-xs">{goal.time_commitment} min</span>
            </div>
          </div>
          <h3 className={`text-lg font-bold ${goal.is_completed ? 'text-green-700 line-through' : 'text-gray-800'}`}>
            {goal.title}
          </h3>
          {goal.description && (
            <p className="text-sm text-gray-600 mt-2">{goal.description}</p>
          )}
        </div>
        <button
          onClick={() => onComplete && !goal.is_completed && onComplete(goal.id)}
          className={`ml-4 transition-all duration-300 ${goal.is_completed ? 'text-green-500' : 'text-gray-300 hover:text-green-500 hover:scale-110'}`}
          disabled={goal.is_completed}
        >
          {goal.is_completed ? <CheckCircle size={32} className="fill-current" /> : <Circle size={32} />}
        </button>
      </div>
      {goal.is_completed && goal.completed_at && (
        <div className="text-xs text-green-600 font-medium mt-2">
          Completed at {new Date(goal.completed_at).toLocaleTimeString()}
        </div>
      )}
    </div>
  );
};
