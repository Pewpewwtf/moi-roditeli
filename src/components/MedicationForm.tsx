import { useState } from 'react';
import { X, Pill, Droplets, Circle } from 'lucide-react';
import { Medication } from '../App';

interface MedicationFormProps {
  onSubmit: (medication: Omit<Medication, 'id' | 'taken'>) => void;
  onClose: () => void;
}

const quickTemplates = [
  { name: 'Лекарство от давления', type: 'pill' as const, period: 'morning' as const, time: '09:00' },
  { name: 'Витамин D', type: 'capsule' as const, period: 'morning' as const, time: '09:00' },
  { name: 'Для сердца', type: 'pill' as const, period: 'evening' as const, time: '20:00' },
];

export function MedicationForm({ onSubmit, onClose }: MedicationFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    type: 'pill' as Medication['type'],
    period: 'morning' as Medication['period'],
    time: '09:00'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name.trim()) {
      onSubmit(formData);
    }
  };

  const handleTemplateSelect = (template: typeof quickTemplates[0]) => {
    setFormData(template);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-xs sm:max-w-sm md:max-w-md bg-white rounded-[28px] sm:rounded-[32px] shadow-2xl overflow-hidden animate-in slide-in-from-bottom duration-300 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-slate-100 flex-shrink-0">
          <h2 className="text-xl sm:text-2xl">Добавить Лекарство</h2>
          <button
            onClick={onClose}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-100 flex items-center justify-center active:scale-95 transition-transform"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Templates */}
        <div className="p-5 sm:p-6 bg-slate-50 border-b border-slate-100 overflow-x-auto">
          <p className="text-xs sm:text-sm text-slate-600 mb-3">Быстрый выбор:</p>
          <div className="flex gap-2 sm:gap-3">
            {quickTemplates.map((template, index) => (
              <button
                key={index}
                onClick={() => handleTemplateSelect(template)}
                className="flex-shrink-0 px-4 py-2 rounded-2xl bg-white border border-slate-200 text-sm active:scale-95 transition-transform hover:border-blue-400 hover:bg-blue-50"
              >
                {template.name}
              </button>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-6 flex-1">
          {/* Medicine Name */}
          <div>
            <label className="block text-sm text-slate-600 mb-2">Название лекарства *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="напр., Аспирин"
              className="w-full h-14 px-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
              required
            />
          </div>

          {/* Medicine Type */}
          <div>
            <label className="block text-sm text-slate-600 mb-2">Тип</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { value: 'pill', label: 'Таблетка', icon: Pill },
                { value: 'capsule', label: 'Капсула', icon: Circle },
                { value: 'drops', label: 'Капли', icon: Droplets }
              ].map((type) => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, type: type.value as Medication['type'] })}
                    className={`h-14 rounded-2xl border-2 flex flex-col items-center justify-center gap-1 transition-all ${
                      formData.type === type.value
                        ? 'border-blue-400 bg-blue-50'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-xs">{type.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Period */}
          <div>
            <label className="block text-sm text-slate-600 mb-2">Когда принимать</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { value: 'morning', label: 'Утро', emoji: '🌅' },
                { value: 'afternoon', label: 'День', emoji: '☀️' },
                { value: 'evening', label: 'Вечер', emoji: '🌙' }
              ].map((period) => (
                <button
                  key={period.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, period: period.value as Medication['period'] })}
                  className={`h-14 rounded-2xl border-2 flex flex-col items-center justify-center gap-1 transition-all ${
                    formData.period === period.value
                      ? 'border-blue-400 bg-blue-50'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <span className="text-lg">{period.emoji}</span>
                  <span className="text-xs">{period.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Time */}
          <div>
            <label className="block text-sm text-slate-600 mb-2">Время</label>
            <input
              type="time"
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="w-full h-14 px-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
            />
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-14 rounded-2xl bg-slate-100 text-slate-700 active:scale-95 transition-transform"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="flex-1 h-14 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-400 text-white shadow-lg active:scale-95 transition-transform"
            >
              Добавить
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}