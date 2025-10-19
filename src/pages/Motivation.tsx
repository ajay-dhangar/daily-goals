import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGoals } from '../context/GoalsContext';
import { ArrowLeft, Sparkles, ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react';

const successStories = [
  {
    name: 'Sarah Chen',
    avatar: '👩‍💻',
    story: 'Started with 15 minutes daily. Now 120-day streak and landed my dream job!',
    achievement: 'Full-Stack Developer',
  },
  {
    name: 'Mike Johnson',
    avatar: '👨‍💼',
    story: 'Consistency changed everything. From beginner to building real projects in 6 months.',
    achievement: 'Built 12 Projects',
  },
  {
    name: 'Emma Davis',
    avatar: '👩‍🎓',
    story: 'Daily goals kept me accountable. Completed 3 certifications this year!',
    achievement: '3x Certified',
  },
];

export const Motivation = () => {
  const navigate = useNavigate();
  const { quotes } = useGoals();
  const [currentQuote, setCurrentQuote] = useState(0);
  const [currentStory, setCurrentStory] = useState(0);

  const nextQuote = () => {
    setCurrentQuote((prev) => (prev + 1) % quotes.length);
  };

  const prevStory = () => {
    setCurrentStory((prev) => (prev - 1 + successStories.length) % successStories.length);
  };

  const nextStory = () => {
    setCurrentStory((prev) => (prev + 1) % successStories.length);
  };

  const quote = quotes[currentQuote];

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

        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Sparkles className="text-purple-500" size={40} />
            <h1 className="text-4xl font-bold text-gray-800">AI Motivation Hub</h1>
          </div>
          <p className="text-gray-600">Your daily dose of inspiration and success</p>
        </div>

        <div className="relative mb-12">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl blur-xl opacity-20"></div>
          <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-12 shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full -ml-24 -mb-24"></div>

            <div className="relative text-center text-white">
              <Sparkles className="mx-auto mb-6 animate-pulse" size={48} />
              <blockquote className="text-3xl md:text-4xl font-bold mb-6 italic leading-relaxed">
                "{quote.quote_text}"
              </blockquote>
              <p className="text-xl text-blue-100">— {quote.author}</p>
              <p className="text-sm text-blue-200 mt-2">{quote.category}</p>

              <button
                onClick={nextQuote}
                className="mt-8 flex items-center gap-2 mx-auto bg-white bg-opacity-20 backdrop-blur-sm text-white px-6 py-3 rounded-full font-semibold hover:bg-opacity-30 transition-all duration-300 transform hover:scale-105"
              >
                <RefreshCw size={20} />
                Get New Motivation
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-xl mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Success Stories</h2>

          <div className="relative">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8">
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">{successStories[currentStory].avatar}</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {successStories[currentStory].name}
                </h3>
                <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full text-sm font-semibold">
                  {successStories[currentStory].achievement}
                </span>
              </div>

              <p className="text-lg text-gray-700 text-center italic leading-relaxed">
                "{successStories[currentStory].story}"
              </p>
            </div>

            <button
              onClick={prevStory}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            >
              <ChevronLeft size={24} className="text-gray-800" />
            </button>

            <button
              onClick={nextStory}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            >
              <ChevronRight size={24} className="text-gray-800" />
            </button>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {successStories.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentStory(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentStory
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 w-8'
                    : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
            <h3 className="text-xl font-bold mb-3">Daily Reminder</h3>
            <p className="text-blue-100">
              Small steps every day lead to massive results over time. Keep going!
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
            <h3 className="text-xl font-bold mb-3">Growth Mindset</h3>
            <p className="text-purple-100">
              Every challenge is an opportunity to learn and improve. Embrace the journey!
            </p>
          </div>

          <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl p-6 text-white shadow-lg">
            <h3 className="text-xl font-bold mb-3">Stay Consistent</h3>
            <p className="text-pink-100">
              Consistency beats perfection. Show up every day, even if just for 15 minutes.
            </p>
          </div>
        </div>

        <div className="mt-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 text-white text-center shadow-xl">
          <h3 className="text-3xl font-bold mb-4">Ready to Make Today Count?</h3>
          <p className="text-orange-100 mb-6 text-lg">
            Transform inspiration into action. Set your goals and start building your future now!
          </p>
          <button
            onClick={() => navigate('/daily-goals/add')}
            className="bg-white text-orange-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Create My Goal Now
          </button>
        </div>
      </div>
    </div>
  );
};
