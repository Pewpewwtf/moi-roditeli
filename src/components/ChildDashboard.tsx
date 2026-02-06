import { ArrowLeft, Phone, Calendar, Sun, Cloud, CloudRain, Thermometer, Frown, History, X, AlertTriangle } from 'lucide-react';
import { Medication, MoodStatus, MoodEntry, SOSAlert } from '../App';
import { MedicationCard } from './MedicationCard';
import { HealthCalendar } from './HealthCalendar';
import { useState } from 'react';

interface ChildDashboardProps {
  medications: Medication[];
  currentMood: MoodStatus;
  moodHistory: MoodEntry[];
  sosAlerts: SOSAlert[];
  onAcknowledgeSOS: (id: string) => void;
  onBack: () => void;
}

const moodConfig: Record<MoodStatus, { icon: any; label: string; color: string; bgGradient: string }> = {
  great: {
    icon: Sun,
    label: 'Отлично себя чувствует',
    color: 'text-yellow-600',
    bgGradient: 'from-yellow-100 to-orange-100'
  },
  good: {
    icon: Sun,
    label: 'Хорошо себя чувствует',
    color: 'text-green-600',
    bgGradient: 'from-green-100 to-emerald-100'
  },
  okay: {
    icon: Cloud,
    label: 'Нормально себя чувствует',
    color: 'text-blue-600',
    bgGradient: 'from-blue-100 to-cyan-100'
  },
  sick: {
    icon: Thermometer,
    label: 'Плохо себя чувствует',
    color: 'text-orange-600',
    bgGradient: 'from-orange-100 to-red-100'
  },
  bad: {
    icon: Frown,
    label: 'Очень плохо себя чувствует',
    color: 'text-red-600',
    bgGradient: 'from-red-100 to-pink-100'
  }
};

export function ChildDashboard({
  medications,
  currentMood,
  moodHistory,
  sosAlerts,
  onAcknowledgeSOS,
  onBack
}: ChildDashboardProps) {
  const [showCalendar, setShowCalendar] = useState(false);
  const [showActivity, setShowActivity] = useState(false);
  const [showEmergencyAlert, setShowEmergencyAlert] = useState(true);
  
  const moodInfo = moodConfig[currentMood];
  const MoodIcon = moodInfo.icon;
  const isEmergency = currentMood === 'sick' || currentMood === 'bad';

  const takenToday = medications.filter(m => m.taken).length;
  const totalToday = medications.length;

  // Get unacknowledged SOS alerts
  const unacknowledgedSOS = sosAlerts.filter(alert => !alert.acknowledged);

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      {/* Mesh gradient background */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-300 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-cyan-300 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 min-h-screen pb-6 sm:pb-8 md:pb-12">
        {/* Header */}
        <div className="p-4 sm:p-5 md:p-6 flex items-center justify-between max-w-6xl mx-auto">
          <button
            onClick={onBack}
            className="w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-2xl sm:rounded-[20px] md:rounded-3xl bg-white/70 backdrop-blur-xl border border-white/50 shadow-lg flex items-center justify-center active:scale-95 transition-transform"
          >
            <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
          </button>
          <div className="text-center">
            <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl">Забота о Родителях</h1>
          </div>
          <div className="w-11 sm:w-12 md:w-14"></div>
        </div>

        <div className="px-4 sm:px-5 md:px-6 space-y-4 sm:space-y-5 md:space-y-6 max-w-6xl mx-auto">
          {/* SOS Alert - Priority */}
          {unacknowledgedSOS.length > 0 && (
            <div className="rounded-[32px] bg-gradient-to-br from-red-500 to-pink-500 shadow-2xl p-6 text-white relative animate-pulse">
              <button
                onClick={() => onAcknowledgeSOS(unacknowledgedSOS[0].id)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center active:scale-95 transition-transform hover:bg-white/30"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center">
                  <AlertTriangle className="w-8 h-8 animate-bounce" />
                </div>
                <div>
                  <h3 className="text-2xl">🚨 SOS СИГНАЛ</h3>
                  <p className="text-white/90 text-sm">
                    {new Date(unacknowledgedSOS[0].timestamp).toLocaleTimeString('ru-RU', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </p>
                </div>
              </div>
              <p className="text-lg mb-4">Родитель активировал экстренный вызов!</p>
              <div className="flex gap-3">
                <button className="flex-1 h-16 rounded-2xl bg-white text-red-600 shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2 text-lg">
                  <Phone className="w-6 h-6" />
                  Позвонить Сейчас
                </button>
              </div>
            </div>
          )}

          {/* Emergency Alert */}
          {isEmergency && showEmergencyAlert && (
            <div className="rounded-[32px] bg-gradient-to-br from-orange-400 to-red-400 shadow-xl p-6 text-white relative">
              <button
                onClick={() => setShowEmergencyAlert(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center active:scale-95 transition-transform hover:bg-white/30"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center">
                  <Thermometer className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl">⚠️ Требуется Внимание</h3>
                  <p className="text-white/90 text-sm">Родитель сообщил о плохом самочувствии</p>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="flex-1 h-14 rounded-2xl bg-white text-red-600 shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2">
                  <Phone className="w-5 h-5" />
                  Позвонить
                </button>
                <button className="flex-1 h-14 rounded-2xl bg-white/20 backdrop-blur-sm text-white border border-white/30 shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2">
                  <Calendar className="w-5 h-5" />
                  К Врачу
                </button>
              </div>
            </div>
          )}

          {/* Mood Hero Section */}
          <div className={`rounded-[32px] bg-gradient-to-br ${moodInfo.bgGradient} shadow-xl p-8`}>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-20 h-20 rounded-3xl bg-white/50 backdrop-blur-sm flex items-center justify-center shadow-lg">
                <MoodIcon className={`w-10 h-10 ${moodInfo.color}`} />
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Текущее состояние</p>
                <h2 className={`text-2xl ${moodInfo.color}`}>{moodInfo.label}</h2>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-4">
                <p className="text-sm text-slate-600 mb-1">Лекарств сегодня</p>
                <p className="text-2xl">
                  {takenToday}/{totalToday}
                </p>
              </div>
              <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-4">
                <p className="text-sm text-slate-600 mb-1">Обновлено</p>
                <p className="text-sm">Только что</p>
              </div>
            </div>
          </div>

          {/* Action Buttons for Calendar and Activity */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setShowCalendar(true)}
              className="h-16 rounded-2xl bg-white/70 backdrop-blur-xl border border-white/50 shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2 hover:bg-white/90"
            >
              <Calendar className="w-5 h-5 text-blue-600" />
              <span>Календарь</span>
            </button>
            <button
              onClick={() => setShowActivity(true)}
              className="h-16 rounded-2xl bg-white/70 backdrop-blur-xl border border-white/50 shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2 hover:bg-white/90"
            >
              <History className="w-5 h-5 text-purple-600" />
              <span>История</span>
            </button>
          </div>

          {/* Medication Tracking */}
          <div className="rounded-[32px] bg-white/70 backdrop-blur-xl border border-white/50 shadow-xl p-6">
            <h3 className="text-xl mb-4">Лекарства на сегодня</h3>
            <div className="space-y-3">
              {medications.length === 0 ? (
                <p className="text-center py-8 text-slate-500">Нет запланированных лекарств</p>
              ) : (
                medications.map(medication => (
                  <MedicationCard
                    key={medication.id}
                    medication={medication}
                    isParentView={false}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Calendar Modal */}
      {showCalendar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="mb-4 flex justify-end">
              <button
                onClick={() => setShowCalendar(false)}
                className="w-12 h-12 rounded-2xl bg-white/90 backdrop-blur-xl shadow-xl flex items-center justify-center active:scale-95 transition-transform"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <HealthCalendar medications={medications} moodHistory={moodHistory} />
          </div>
        </div>
      )}

      {/* Activity Modal */}
      {showActivity && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white rounded-[32px] shadow-2xl overflow-hidden max-h-[85vh] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-100 flex-shrink-0">
              <h3 className="text-2xl">Последняя Активность</h3>
              <button
                onClick={() => setShowActivity(false)}
                className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center active:scale-95 transition-transform"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Content */}
            <div className="p-6 space-y-4 overflow-y-auto">
              {moodHistory.length === 0 ? (
                <p className="text-center py-12 text-slate-500">Пока нет активности</p>
              ) : (
                moodHistory.map(entry => {
                  const entryMood = moodConfig[entry.status];
                  const EntryIcon = entryMood.icon;
                  const date = new Date(entry.timestamp);
                  
                  return (
                    <div key={entry.id} className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${entryMood.bgGradient} flex items-center justify-center shadow-md`}>
                        <EntryIcon className={`w-6 h-6 ${entryMood.color}`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">{entryMood.label}</p>
                        <p className="text-xs text-slate-500">
                          {date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })} в {date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}