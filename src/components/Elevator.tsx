import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { floorThemes } from '../theme';

interface ElevatorProps {
  currentFloor: number;
  targetFloor: number;
  isMoving: boolean;
  onSelectFloor: (floor: number) => void;
  unlockedFloors: number[];
}

export const Elevator: React.FC<ElevatorProps> = ({ currentFloor, targetFloor, isMoving, onSelectFloor, unlockedFloors }) => {
  if (currentFloor === 9) return null;
  
  const displayFloor = isMoving ? targetFloor : currentFloor;
  const theme = floorThemes[displayFloor] || floorThemes[1];

  const canUnlock9 = unlockedFloors.length >= 8;

  return (
    <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-4 z-30 pointer-events-auto bg-black/40 p-4 rounded-3xl backdrop-blur-md border border-white/10">
      <div className="text-3xl font-light tabular-nums tracking-widest text-white/90 mb-6 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
        {displayFloor === 0 ? '00' : `0${displayFloor}`}
      </div>
      
      <div className="flex flex-col gap-3">
        {[8, 7, 6, 5, 4, 3, 2, 1].map((f) => {
          const isActive = displayFloor === f;
          const isUnlocked = unlockedFloors.includes(f);
          
          return (
            <motion.button
              key={f}
              whileTap={{ scale: 0.9 }}
              onClick={() => onSelectFloor(f)}
              className={`relative w-12 h-12 rounded-full flex items-center justify-center border transition-colors duration-500 overflow-hidden ${
                isActive 
                  ? 'bg-white/20 border-white/50 text-white' 
                  : 'bg-black/50 border-white/10 text-white/50 hover:bg-white/10'
              }`}
            >
              {isActive && (
                <motion.div 
                  layoutId="activeFloorIndicator"
                  className="absolute inset-0 bg-white/20 rounded-full"
                  style={{ boxShadow: `0 0 20px ${theme.accent}60` }}
                />
              )}
              {isUnlocked && !isActive && (
                <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-pink-400 rounded-full shadow-[0_0_5px_rgba(244,114,182,0.8)]" />
              )}
              <span className="relative z-10 text-lg font-medium">{f}</span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {canUnlock9 && (
          <motion.button
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ type: 'spring', bounce: 0.5 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onSelectFloor(9)}
            className="relative w-14 h-14 mt-4 rounded-full flex items-center justify-center border border-pink-400/50 bg-pink-500/20 text-white shadow-[0_0_30px_rgba(244,114,182,0.5)] overflow-hidden group"
          >
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: 'linear' }} className="absolute inset-0 border border-t-pink-400 rounded-full" />
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-pink-200 group-hover:scale-110 transition-transform">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          </motion.button>
        )}
      </AnimatePresence>

      <div className="mt-4 flex flex-col gap-1.5 items-center">
        <motion.div animate={{ opacity: isMoving ? [0.2, 1, 0.2] : 0.2 }} transition={{ repeat: Infinity, duration: 1 }} className="w-1 h-1 bg-white rounded-full" />
        <motion.div animate={{ opacity: isMoving ? [0.2, 1, 0.2] : 0.2 }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1 h-1 bg-white rounded-full" />
        <motion.div animate={{ opacity: isMoving ? [0.2, 1, 0.2] : 0.2 }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1 h-1 bg-white rounded-full" />
      </div>
    </div>
  );
};
