import { Heart, Shield } from 'lucide-react';
import { UserRole } from '../App';

interface RoleSelectionProps {
  onSelectRole: (role: UserRole) => void;
}

export function RoleSelection({ onSelectRole }: RoleSelectionProps) {
  return (
    <div className="min-h-screen relative bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Mesh gradient background */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-300 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-tl from-pink-300 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 md:p-8 py-8 sm:py-12">
        {/* Logo and Title */}
        <div className="text-center mb-6 sm:mb-8 md:mb-12">
          <div className="mb-4 sm:mb-6 flex justify-center">
            <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-[24px] sm:rounded-[28px] md:rounded-[32px] bg-gradient-to-br from-blue-400 to-pink-400 flex items-center justify-center shadow-2xl">
              <Heart className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 text-white" fill="white" />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-2 leading-tight">Мои Родители</h1>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg mt-2 sm:mt-3">My Parents</p>
        </div>

        {/* Role Cards */}
        <div className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg space-y-3 sm:space-y-4 md:space-y-5 px-2 sm:px-4">
          {/* Parent Card */}
          <button
            onClick={() => onSelectRole('parent')}
            className="group w-full p-5 sm:p-6 md:p-8 rounded-[24px] sm:rounded-[28px] md:rounded-[32px] bg-white/80 backdrop-blur-xl border border-white/60 shadow-xl active:scale-[0.98] transition-all duration-200 hover:shadow-2xl md:hover:scale-[1.02]"
          >
            <div className="flex items-center gap-4 sm:gap-5 md:gap-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-[18px] sm:rounded-[22px] md:rounded-[26px] bg-gradient-to-br from-pink-400 to-orange-400 flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                <Heart className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-white" fill="white" />
              </div>
              <div className="text-left flex-1 min-w-0">
                <h2 className="text-xl sm:text-2xl md:text-3xl mb-0.5 sm:mb-1 leading-tight">Я Родитель</h2>
                <p className="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed">Простой и удобный интерфейс</p>
              </div>
            </div>
          </button>

          {/* Child Card */}
          <button
            onClick={() => onSelectRole('child')}
            className="group w-full p-5 sm:p-6 md:p-8 rounded-[24px] sm:rounded-[28px] md:rounded-[32px] bg-white/80 backdrop-blur-xl border border-white/60 shadow-xl active:scale-[0.98] transition-all duration-200 hover:shadow-2xl md:hover:scale-[1.02]"
          >
            <div className="flex items-center gap-4 sm:gap-5 md:gap-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-[18px] sm:rounded-[22px] md:rounded-[26px] bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                <Shield className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-white" />
              </div>
              <div className="text-left flex-1 min-w-0">
                <h2 className="text-xl sm:text-2xl md:text-3xl mb-0.5 sm:mb-1 leading-tight">Я Ребёнок</h2>
                <p className="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed">Мониторинг и поддержка</p>
              </div>
            </div>
          </button>
        </div>

        <p className="mt-6 sm:mt-8 md:mt-10 text-xs sm:text-sm md:text-base text-slate-500 text-center max-w-xs sm:max-w-sm md:max-w-md px-4">
          Выберите свою роль, чтобы начать
        </p>
      </div>
    </div>
  );
}