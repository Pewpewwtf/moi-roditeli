import { useState } from 'react';
import { Heart, Plus, AlertCircle, ArrowLeft } from 'lucide-react';
import { Medication, MoodStatus } from '../App';
import { MedicationCard } from './MedicationCard';
import { SOSButton } from './SOSButton';
import { MedicationForm } from './MedicationForm';
import { MoodSelectionModal } from './MoodSelectionModal';

interface ParentDashboardProps {
  medications: Medication[];
  currentMood: MoodStatus;
  onToggleMedication: (id: string) => void;
  onUpdateMood: (mood: MoodStatus) => void;
  onAddMedication: (medication: Omit<Medication, 'id' | 'taken'>) => void;
  onDeleteMedication: (id: string) => void;
  onTriggerSOS: () => void;
  onBack: () => void;
}

export function ParentDashboard({
  medications,
  currentMood,
  onToggleMedication,
  onUpdateMood,
  onAddMedication,
  onDeleteMedication,
  onTriggerSOS,
  onBack
}: ParentDashboardProps) {
  const [showMedicationForm, setShowMedicationForm] = useState(false);
  const [showMoodSelection, setShowMoodSelection] = useState(false);

  const handleStatusUpdate = () => {
    setShowMoodSelection(true);
  };

  // Group medications by period
  const groupedMeds = {
    morning: medications.filter(m => m.period === 'morning'),
    afternoon: medications.filter(m => m.period === 'afternoon'),
    evening: medications.filter(m => m.period === 'evening')
  };

  const allMeds = [...groupedMeds.morning, ...groupedMeds.afternoon, ...groupedMeds.evening];

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-blue-50 via-pink-50 to-slate-50">
      {/* Mesh gradient background */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-300 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-pink-300 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 min-h-screen pb-32 sm:pb-36 md:pb-40">
        {/* Header */}
        <div className="p-4 sm:p-5 md:p-6 flex items-center justify-between max-w-4xl mx-auto">
          <button
            onClick={onBack}
            className="w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-2xl sm:rounded-[20px] md:rounded-3xl bg-white/70 backdrop-blur-xl border border-white/50 shadow-lg flex items-center justify-center active:scale-95 transition-transform"
          >
            <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
          </button>
          <div className="text-center">
            <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl">Моё Здоровье</h1>
          </div>
          <div className="w-11 sm:w-12 md:w-14"></div>
        </div>

        <div className="px-4 sm:px-5 md:px-6 space-y-4 sm:space-y-5 md:space-y-6 max-w-4xl mx-auto">
          {/* Status Button - Large "I am OK" */}
          <div className="rounded-[24px] sm:rounded-[28px] md:rounded-[32px] bg-white/70 backdrop-blur-xl border border-white/50 shadow-xl p-5 sm:p-6 md:p-8">
            <h2 className="text-base sm:text-lg md:text-xl mb-4 sm:mb-5 md:mb-6 text-center text-slate-700">Как вы себя чувствуете?</h2>
            <button
              onClick={handleStatusUpdate}
              className="group w-full min-h-[120px] sm:min-h-[130px] md:min-h-[150px] lg:min-h-[170px] rounded-[20px] sm:rounded-[24px] md:rounded-[28px] bg-gradient-to-br from-emerald-400 to-green-500 shadow-2xl active:scale-[0.98] transition-all duration-300 flex flex-col items-center justify-center gap-2 sm:gap-3 md:gap-4 hover:shadow-emerald-400/50"
            >
              <Heart 
                className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 text-white animate-pulse" 
                fill="white"
              />
              <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white">Всё Хорошо</span>
            </button>

            {/* Other mood options removed - now using modal */}
          </div>

          {/* Medications Section */}
          <div className="rounded-[24px] sm:rounded-[28px] md:rounded-[32px] bg-white/70 backdrop-blur-xl border border-white/50 shadow-xl p-4 sm:p-5 md:p-6">
            <div className="flex items-center justify-between mb-4 sm:mb-5 md:mb-6">
              <h2 className="text-lg sm:text-xl md:text-2xl">Мои Лекарства</h2>
              <button
                onClick={() => setShowMedicationForm(true)}
                className="w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-2xl sm:rounded-[20px] md:rounded-3xl bg-gradient-to-br from-blue-400 to-cyan-400 shadow-lg flex items-center justify-center active:scale-95 transition-transform"
              >
                <Plus className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white" />
              </button>
            </div>

            {allMeds.length === 0 ? (
              <div className="text-center py-12 text-slate-500">
                <AlertCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>Лекарства ещё не добавлены</p>
                <p className="text-sm mt-1">Нажмите + чтобы добавить первое лекарство</p>
              </div>
            ) : (
              <div className="space-y-3">
                {allMeds.map(medication => (
                  <MedicationCard
                    key={medication.id}
                    medication={medication}
                    onToggle={() => onToggleMedication(medication.id)}
                    onDelete={() => onDeleteMedication(medication.id)}
                    isParentView={true}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SOS Button - Fixed at bottom right */}
      <SOSButton onTrigger={onTriggerSOS} />

      {/* Medication Form Modal */}
      {showMedicationForm && (
        <MedicationForm
          onSubmit={(med) => {
            onAddMedication(med);
            setShowMedicationForm(false);
          }}
          onClose={() => setShowMedicationForm(false)}
        />
      )}

      {/* Mood Selection Modal */}
      {showMoodSelection && (
        <MoodSelectionModal
          onSelect={onUpdateMood}
          onClose={() => setShowMoodSelection(false)}
        />
      )}
    </div>
  );
}