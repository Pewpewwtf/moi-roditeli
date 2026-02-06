import { useState, useRef, useEffect } from 'react';
import { AlertCircle } from 'lucide-react';

interface SOSButtonProps {
  onTrigger: () => void;
}

export function SOSButton({ onTrigger }: SOSButtonProps) {
  const [isPressed, setIsPressed] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const progressRef = useRef<NodeJS.Timeout | null>(null);

  const handlePressStart = () => {
    setIsPressed(true);
    setProgress(0);

    // Start progress animation
    const startTime = Date.now();
    progressRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / 2000) * 100, 100);
      setProgress(newProgress);
    }, 50);

    // Trigger SOS after 2 seconds
    timerRef.current = setTimeout(() => {
      handleSOS();
    }, 2000);
  };

  const handlePressEnd = () => {
    setIsPressed(false);
    setProgress(0);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    if (progressRef.current) {
      clearInterval(progressRef.current);
    }
  };

  const handleSOS = () => {
    onTrigger();
    alert('🚨 SOS Alert Sent!\n\nYour emergency contact has been notified.');
    setIsPressed(false);
    setProgress(0);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, []);

  return (
    <div className="fixed bottom-4 sm:bottom-6 md:bottom-8 right-4 sm:right-6 md:right-8 z-50">
      <button
        onMouseDown={handlePressStart}
        onMouseUp={handlePressEnd}
        onMouseLeave={handlePressEnd}
        onTouchStart={handlePressStart}
        onTouchEnd={handlePressEnd}
        className={`relative w-16 h-16 sm:w-[72px] sm:h-[72px] md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full bg-gradient-to-br from-red-500 to-red-600 shadow-2xl active:scale-95 transition-all duration-200 flex items-center justify-center ${
          isPressed ? 'scale-110 shadow-red-500/50' : ''
        }`}
      >
        {/* Progress ring */}
        <svg 
          className="absolute inset-0 w-full h-full -rotate-90" 
          viewBox="0 0 80 80"
        >
          <circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            stroke="white"
            strokeWidth="4"
            strokeDasharray={`${progress * 2.26} 226`}
            className="transition-all duration-100"
            opacity={isPressed ? 0.8 : 0}
          />
        </svg>

        {/* Icon */}
        <AlertCircle className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-12 lg:h-12 text-white relative z-10" strokeWidth={2.5} />
      </button>

      {/* Label */}
      <div className="mt-2 text-center">
        <p className="text-xs sm:text-sm text-red-600 leading-tight">Удерживайте<br/>для SOS</p>
      </div>

      {/* Instruction tooltip */}
      {isPressed && (
        <div className="absolute bottom-full right-0 mb-3 sm:mb-4 bg-red-600 text-white px-3 sm:px-4 py-2 rounded-2xl shadow-xl text-xs sm:text-sm whitespace-nowrap">
          Продолжайте удерживать...
        </div>
      )}
    </div>
  );
}