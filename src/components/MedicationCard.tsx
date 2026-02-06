import { Check, Pill, Droplets, Circle, Trash2, Clock } from 'lucide-react';
import { Medication } from '../App';

interface MedicationCardProps {
  medication: Medication;
  onToggle?: () => void;
  onDelete?: () => void;
  isParentView?: boolean;
}

const medicationIcons = {
  pill: Pill,
  capsule: Circle,
  drops: Droplets,
  other: Pill
};

const periodLabels = {
  morning: {
    label: 'Утро',
    bgGradient: 'bg-gradient-to-br from-yellow-100 to-orange-100',
    color: 'text-orange-500'
  },
  afternoon: {
    label: 'День',
    bgGradient: 'bg-gradient-to-br from-blue-100 to-cyan-100',
    color: 'text-cyan-500'
  },
  evening: {
    label: 'Вечер',
    bgGradient: 'bg-gradient-to-br from-purple-100 to-pink-100',
    color: 'text-pink-500'
  }
};

export function MedicationCard({ 
  medication, 
  onToggle, 
  onDelete, 
  isParentView = false 
}: MedicationCardProps) {
  const Icon = medicationIcons[medication.type];
  const periodConfig = periodLabels[medication.period];

  return (
    <div className="rounded-[20px] sm:rounded-[24px] md:rounded-[28px] bg-white/80 backdrop-blur-sm border border-white/50 shadow-lg p-4 sm:p-5 md:p-6">
      <div className="flex items-start gap-3 sm:gap-4">
        {/* Icon */}
        <div className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-2xl sm:rounded-[20px] ${periodConfig.bgGradient} flex items-center justify-center flex-shrink-0 shadow-md`}>
          <Icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <h3 className="text-base sm:text-lg md:text-xl mb-1">{medication.name}</h3>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600">
                <span className={`px-2 sm:px-3 py-1 rounded-lg ${periodConfig.bgGradient} ${periodConfig.color}`}>
                  {periodConfig.label}
                </span>
                <span>{medication.time}</span>
              </div>
            </div>

            {isParentView && (
              <button
                onClick={onDelete}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-red-50 flex items-center justify-center active:scale-95 transition-transform hover:bg-red-100"
              >
                <Trash2 className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-red-600" />
              </button>
            )}
          </div>

          {/* Checkbox - Large for Parent View */}
          {isParentView && onToggle && (
            <button
              onClick={onToggle}
              className={`mt-3 sm:mt-4 w-full h-14 sm:h-16 md:h-[70px] rounded-2xl sm:rounded-[20px] flex items-center justify-center gap-2 sm:gap-3 transition-all duration-300 ${
                medication.taken
                  ? 'bg-gradient-to-br from-green-400 to-emerald-500 text-white shadow-lg'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <div className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg border-2 flex items-center justify-center ${
                medication.taken ? 'border-white bg-white' : 'border-slate-400'
              }`}>
                {medication.taken && <Check className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" strokeWidth={3} />}
              </div>
              <span className="text-base sm:text-lg md:text-xl">
                {medication.taken ? 'Принято' : 'Отметить как принятое'}
              </span>
            </button>
          )}

          {/* Status badge - For Child View */}
          {!isParentView && (
            <div className={`mt-3 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl inline-flex items-center gap-2 text-sm sm:text-base ${
              medication.taken
                ? 'bg-green-100 text-green-700'
                : 'bg-orange-100 text-orange-700'
            }`}>
              {medication.taken ? (
                <>
                  <Check className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Принято</span>
                </>
              ) : (
                <>
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Ожидается</span>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}