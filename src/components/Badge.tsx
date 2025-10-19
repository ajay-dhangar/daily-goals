import { Award, Flame, Star, Target, Trophy, Zap } from 'lucide-react';

interface BadgeProps {
  title: string;
  type: string;
  size?: 'sm' | 'md' | 'lg';
}

const badgeIcons = {
  streak: Flame,
  consistency: Target,
  achievement: Trophy,
  master: Award,
  champion: Star,
  focus: Zap,
};

const badgeColors = {
  streak: 'from-orange-400 to-red-500',
  consistency: 'from-blue-400 to-indigo-500',
  achievement: 'from-yellow-400 to-orange-500',
  master: 'from-purple-400 to-pink-500',
  champion: 'from-green-400 to-emerald-500',
  focus: 'from-cyan-400 to-blue-500',
};

export const Badge = ({ title, type, size = 'md' }: BadgeProps) => {
  const Icon = badgeIcons[type as keyof typeof badgeIcons] || Award;
  const colorClass = badgeColors[type as keyof typeof badgeColors] || badgeColors.achievement;

  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
  };

  const iconSizes = {
    sm: 20,
    md: 28,
    lg: 40,
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className={`${sizeClasses[size]} rounded-full bg-gradient-to-br ${colorClass} flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform duration-300`}>
        <Icon size={iconSizes[size]} className="text-white" />
      </div>
      <span className="text-xs font-medium text-gray-700 text-center max-w-[80px]">{title}</span>
    </div>
  );
};
