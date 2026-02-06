import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Medication, MoodEntry, MoodStatus } from '../App';

interface HealthCalendarProps {
  medications: Medication[];
  moodHistory: MoodEntry[];
}

interface DayData {
  date: Date;
  isCurrentMonth: boolean;
  medicationsTaken: number;
  totalMedications: number;
  mood?: MoodStatus;
}

const moodEmojis: Record<MoodStatus, string> = {
  great: '😊',
  good: '🙂',
  okay: '😐',
  sick: '🤒',
  bad: '😟'
};

const moodColors: Record<MoodStatus, string> = {
  great: 'bg-yellow-200',
  good: 'bg-green-200',
  okay: 'bg-blue-200',
  sick: 'bg-orange-200',
  bad: 'bg-red-200'
};

export function HealthCalendar({ medications, moodHistory }: HealthCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const getDaysInMonth = (date: Date): DayData[] => {
    const year = date.getFullYear();
    const month = date.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: DayData[] = [];

    // Previous month days
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      days.push({
        date: new Date(year, month - 1, prevMonthLastDay - i),
        isCurrentMonth: false,
        medicationsTaken: 0,
        totalMedications: 0
      });
    }

    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dayStart = new Date(date.setHours(0, 0, 0, 0));
      const dayEnd = new Date(date.setHours(23, 59, 59, 999));

      // Find mood for this day
      const dayMood = moodHistory.find(entry => {
        const entryDate = new Date(entry.timestamp);
        return entryDate >= dayStart && entryDate <= dayEnd;
      });

      // Count medications for this day
      const dayMeds = medications.filter(med => {
        if (!med.taken || !med.takenAt) return false;
        const takenDate = new Date(med.takenAt);
        return takenDate >= dayStart && takenDate <= dayEnd;
      });

      days.push({
        date: new Date(year, month, day),
        isCurrentMonth: true,
        medicationsTaken: dayMeds.length,
        totalMedications: medications.length,
        mood: dayMood?.status
      });
    }

    // Next month days
    const remainingDays = 42 - days.length; // 6 rows × 7 days
    for (let day = 1; day <= remainingDays; day++) {
      days.push({
        date: new Date(year, month + 1, day),
        isCurrentMonth: false,
        medicationsTaken: 0,
        totalMedications: 0
      });
    }

    return days;
  };

  const days = getDaysInMonth(currentDate);
  const monthName = currentDate.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' });

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
  };

  return (
    <div className="rounded-[32px] bg-white/70 backdrop-blur-xl border border-white/50 shadow-xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl">Календарь Здоровья</h3>
        <div className="flex items-center gap-2">
          <button
            onClick={goToPreviousMonth}
            className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center active:scale-95 transition-transform hover:bg-slate-200"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-sm min-w-[140px] text-center capitalize">{monthName}</span>
          <button
            onClick={goToNextMonth}
            className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center active:scale-95 transition-transform hover:bg-slate-200"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'].map((day, index) => (
          <div key={index} className="text-center text-xs text-slate-500 py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar days */}
      <div className="grid grid-cols-7 gap-2">
        {days.map((day, index) => {
          const isCurrentDay = isToday(day.date);
          const hasMood = day.mood !== undefined;
          const hasMedications = day.medicationsTaken > 0;

          return (
            <div
              key={index}
              className={`relative aspect-square rounded-xl flex flex-col items-center justify-center transition-all ${
                day.isCurrentMonth
                  ? isCurrentDay
                    ? 'bg-blue-500 text-white shadow-lg'
                    : hasMood
                    ? `${moodColors[day.mood!]} text-slate-800`
                    : 'bg-slate-50 text-slate-800 hover:bg-slate-100'
                  : 'bg-transparent text-slate-300'
              }`}
            >
              <span className={`text-sm ${isCurrentDay ? '' : ''}`}>
                {day.date.getDate()}
              </span>
              
              {/* Mood emoji */}
              {hasMood && day.isCurrentMonth && (
                <span className="text-xs mt-0.5">
                  {moodEmojis[day.mood!]}
                </span>
              )}

              {/* Medication indicator */}
              {hasMedications && day.isCurrentMonth && (
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5">
                  {day.medicationsTaken === day.totalMedications ? (
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                  ) : (
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-400"></div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-6 pt-4 border-t border-slate-200">
        <p className="text-xs text-slate-600 mb-2">Легенда:</p>
        <div className="flex flex-wrap gap-3 text-xs text-slate-600">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span>Все лекарства приняты</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-orange-400"></div>
            <span>Не все приняты</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-blue-500"></div>
            <span>Сегодня</span>
          </div>
        </div>
      </div>
    </div>
  );
}
