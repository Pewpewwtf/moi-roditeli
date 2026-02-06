import { X, Frown, Meh, Smile, Laugh, Sparkles, Heart } from 'lucide-react';
import { MoodStatus } from '../App';

interface MoodSelectionModalProps {
  onSelect: (mood: MoodStatus) => void;
  onClose: () => void;
}

const moods = [
  {
    value: 'bad' as MoodStatus,
    label: 'Очень плохо',
    emoji: '😣',
    icon: Frown,
    gradient: 'from-red-400 to-pink-400',
    textColor: 'text-red-700'
  },
  {
    value: 'sick' as MoodStatus,
    label: 'Плохо',
    emoji: '🤒',
    icon: Meh,
    gradient: 'from-orange-400 to-red-400',
    textColor: 'text-orange-700'
  },
  {
    value: 'okay' as MoodStatus,
    label: 'Нормально',
    emoji: '😐',
    icon: Meh,
    gradient: 'from-blue-400 to-cyan-400',
    textColor: 'text-blue-700'
  },
  {
    value: 'good' as MoodStatus,
    label: 'Хорошо',
    emoji: '🙂',
    icon: Smile,
    gradient: 'from-green-400 to-emerald-400',
    textColor: 'text-green-700'
  },
  {
    value: 'great' as MoodStatus,
    label: 'Отлично',
    emoji: '😊',
    icon: Laugh,
    gradient: 'from-yellow-400 to-orange-400',
    textColor: 'text-yellow-700'
  },
  {
    value: 'great' as MoodStatus,
    label: 'Прекрасно!',
    emoji: '🌟',
    icon: Sparkles,
    gradient: 'from-purple-400 to-pink-400',
    textColor: 'text-purple-700',
    isVeryGood: true
  }
];

export function MoodSelectionModal({ onSelect, onClose }: MoodSelectionModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-xs sm:max-w-sm md:max-w-md bg-white rounded-[28px] sm:rounded-[32px] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-slate-100 flex-shrink-0">
          <h2 className="text-xl sm:text-2xl">Как вы себя чувствуете?</h2>
          <button
            onClick={onClose}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-100 flex items-center justify-center active:scale-95 transition-transform"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mood Options */}
        <div className="p-5 sm:p-6 grid grid-cols-2 gap-3 sm:gap-4 overflow-y-auto">
          {moods.map((mood) => (
            <button
              key={mood.value}
              onClick={() => {
                onSelect(mood.value);
                onClose();
              }}
              className="group p-4 sm:p-5 md:p-6 rounded-[20px] sm:rounded-[24px] bg-white border-2 border-slate-100 active:scale-95 transition-all duration-200 hover:border-slate-300 hover:shadow-lg"
            >
              <div className="text-4xl sm:text-5xl md:text-6xl mb-2 sm:mb-3 group-hover:scale-110 transition-transform">
                {mood.emoji}
              </div>
              <p className="text-sm sm:text-base md:text-lg text-center">{mood.label}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}