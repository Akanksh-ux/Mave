import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const words = ['Plan', 'Prioritize', 'Execute'];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);

  // requestAnimationFrame Counter over 2700ms
  useEffect(() => {
    let startTime: number | null = null;
    const duration = 2700; // ms

    const animateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const currentCount = Math.floor(progress * 100);

      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animateCount);
      } else {
        // Delay 400ms after reaching 100 before calling onComplete
        setTimeout(() => {
          onComplete();
        }, 400);
      }
    };

    const animFrameId = requestAnimationFrame(animateCount);
    return () => cancelAnimationFrame(animFrameId);
  }, [onComplete]);

  // Rotate words every 900ms
  useEffect(() => {
    const wordInterval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 900);

    return () => clearInterval(wordInterval);
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] bg-bg flex flex-col justify-between p-8 md:p-12 select-none">
      {/* Top Left brand info */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-xs text-muted uppercase tracking-[0.3em] font-sans"
      >
        Maven
      </motion.div>

      {/* Center Rotating Words */}
      <div className="grow flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={wordIndex}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 0.8 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl lg:text-7xl font-display italic text-text-primary/80 text-center"
          >
            {words[wordIndex]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Row: Counter & Progress bar */}
      <div className="flex flex-col gap-4">
        <div className="flex justify-end">
          <div className="text-6xl md:text-8xl lg:text-9xl font-display italic font-light tracking-tighter tabular-nums text-text-primary">
            {String(count).padStart(3, '0')}
          </div>
        </div>

        {/* Bottom progress bar container */}
        <div className="w-full h-[3px] bg-stroke/50 rounded-full overflow-hidden relative">
          <div
            className="h-full rounded-full accent-gradient transition-transform duration-75 origin-left"
            style={{
              transform: `scaleX(${count / 100})`,
              boxShadow: '0 0 8px rgba(137, 170, 204, 0.35)',
            }}
          />
        </div>
      </div>
    </div>
  );
};
