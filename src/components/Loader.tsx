import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface LoaderProps {
  onComplete?: () => void;
}

export function Loader({ onComplete }: LoaderProps) {
  const [percentage, setPercentage] = useState(0);

  useEffect(() => {
    const duration = 1600;
    const intervalTime = 16;
    const steps = duration / intervalTime;
    const increment = 100 / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= 100) {
        setPercentage(100);
        clearInterval(timer);
        setTimeout(() => {
          onComplete?.();
        }, 200);
      } else {
        setPercentage(Math.floor(current));
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#08090d]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
    >
      <div className="relative flex items-center justify-center">
        {/* Glow backdrop */}
        <div className="absolute w-48 h-48 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />

        {/* Rotating ring */}
        <motion.div
          className="w-28 h-28 rounded-full border-2 border-white/5 border-t-blue-500 border-r-indigo-500"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
        />

        {/* Center Monogram / Percentage */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold font-mono text-white tracking-tight">
              {percentage}%
            </span>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center gap-1.5">
        <span className="text-xs font-mono tracking-widest text-neutral-400 uppercase">
          Initializing Portfolio
        </span>
        <span className="text-[11px] font-mono text-neutral-600">
          Pavan Makwana · Full Stack & Product Developer
        </span>
      </div>
    </motion.div>
  );
}
