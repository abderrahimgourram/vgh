import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { floorThemes } from '../theme';
import { audio } from '../AudioEngine';

interface FloorSceneProps {
  floor: number;
  isMoving: boolean;
  onDiscoverSecret: () => void;
  activeMessageFloor: number | null;
  onCloseMessage: () => void;
}

const heartPath = "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";

export const FloorScene: React.FC<FloorSceneProps> = ({ floor, isMoving, onDiscoverSecret, activeMessageFloor, onCloseMessage }) => {
  const [interacted, setInteracted] = useState(false);
  const [pressTimer, setPressTimer] = useState<NodeJS.Timeout | null>(null);
  const theme = floorThemes[floor] || floorThemes[1];

  useEffect(() => {
    setInteracted(false);
  }, [floor]);

  const handlePointerDown = () => {
    if (isMoving || activeMessageFloor !== null || floor === 9) return;
    
    setInteracted(true);
    if (floor !== 1 && floor !== 8) audio.playInteraction(0.6);
    
    const timer = setTimeout(() => {
      onDiscoverSecret();
    }, 1500);
    setPressTimer(timer);
  };

  const handlePointerUp = () => {
    if (pressTimer) {
      clearTimeout(pressTimer);
      setPressTimer(null);
    }
    if (floor !== 9 && activeMessageFloor === null) {
      setInteracted(false);
    }
  };

  const renderCentralObject = () => {
    switch (floor) {
      case 1:
        return (
          <motion.div
            animate={{ scale: interacted ? 1.5 : [1, 1.2, 1], opacity: interacted ? 1 : [0.4, 0.8, 0.4] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-12 h-12 text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.8)]"
          >
            <svg viewBox="0 0 24 24" fill="currentColor"><path d={heartPath}/></svg>
          </motion.div>
        );
      case 2:
        return (
          <div className="relative w-32 h-32 flex items-center justify-center">
            <motion.div animate={{ rotate: interacted ? 0 : -20, x: interacted ? 0 : -10, opacity: 0.6 }} transition={{ duration: 3, type: 'spring' }} className="absolute w-20 h-20 text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8"><path d={heartPath}/></svg>
            </motion.div>
            <motion.div animate={{ rotate: interacted ? 0 : 20, x: interacted ? 0 : 10, opacity: 0.6 }} transition={{ duration: 3, type: 'spring' }} className="absolute w-20 h-20 text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8"><path d={heartPath}/></svg>
            </motion.div>
          </div>
        );
      case 3:
        return (
          <motion.div className="w-32 h-32 flex items-center justify-center drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">
            <motion.svg viewBox="0 0 24 24" className="w-24 h-24 overflow-visible">
              <motion.path
                d={heartPath}
                fill={interacted ? "rgba(255,255,255,0.2)" : "none"}
                stroke="white"
                strokeWidth="0.5"
                strokeDasharray="100"
                animate={{ strokeDashoffset: interacted ? 0 : [100, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              />
            </motion.svg>
          </motion.div>
        );
      case 4:
        return (
          <div className="relative w-40 h-40 flex items-center justify-center">
            <motion.div animate={{ x: interacted ? -10 : -40, opacity: interacted ? 1 : 0.3 }} transition={{ duration: 3, type: 'spring' }} className="absolute w-16 h-16 text-white blur-sm">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d={heartPath}/></svg>
            </motion.div>
            <motion.div animate={{ x: interacted ? 10 : 40, opacity: interacted ? 1 : 0.3 }} transition={{ duration: 3, type: 'spring' }} className="absolute w-16 h-16 text-white blur-sm">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d={heartPath}/></svg>
            </motion.div>
            <motion.div animate={{ opacity: interacted ? 1 : 0, scale: interacted ? 1.2 : 0.8 }} transition={{ duration: 2 }} className="absolute w-20 h-20 text-white drop-shadow-[0_0_40px_rgba(255,255,255,0.8)]">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d={heartPath}/></svg>
            </motion.div>
          </div>
        );
      case 5:
        return (
          <div className="relative w-48 h-48 flex items-center justify-center">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
                transition={{ duration: interacted ? 1.5 : 3, repeat: Infinity, delay: i * (interacted ? 0.5 : 1), ease: "easeOut" }}
                className="absolute w-20 h-20 text-white/50"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d={heartPath}/></svg>
              </motion.div>
            ))}
            <motion.div animate={{ scale: interacted ? 1.2 : 1 }} transition={{ duration: 1 }} className="absolute w-16 h-16 text-white drop-shadow-[0_0_30px_white]">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d={heartPath}/></svg>
            </motion.div>
          </div>
        );
      case 6:
        return (
          <div className="relative w-64 h-64 flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute w-64 h-64 text-white/30 blur-3xl"
            >
              <svg viewBox="0 0 24 24" fill="currentColor"><path d={heartPath}/></svg>
            </motion.div>
            <motion.div
              animate={{ y: interacted ? -10 : 0, scale: interacted ? 1.1 : 1 }}
              transition={{ duration: 4, ease: "easeOut" }}
              className="w-32 h-32 text-white/80 drop-shadow-[0_0_30px_rgba(255,255,255,0.4)] blur-sm"
            >
              <svg viewBox="0 0 24 24" fill="currentColor"><path d={heartPath}/></svg>
            </motion.div>
          </div>
        );
      case 7:
        return (
          <motion.div animate={{ scale: interacted ? 1.15 : 1 }} transition={{ duration: 4, type: 'spring' }} className="relative w-56 h-56 flex items-center justify-center">
            {[0, 1, 2, 3].map((i) => (
              <motion.div
                key={i}
                animate={{ rotate: interacted ? (i % 2 === 0 ? 15 : -15) : 0, scale: 1 - i * 0.15 }}
                transition={{ duration: 3, ease: 'easeInOut' }}
                className="absolute w-40 h-40 flex items-center justify-center drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]"
              >
                <svg viewBox="0 0 24 24" fill={i === 3 ? "currentColor" : "rgba(255,255,255,0.05)"} stroke="rgba(255,255,255,0.6)" strokeWidth={i === 3 ? 0 : 0.3} className="w-full h-full text-white">
                  <path d={heartPath}/>
                </svg>
              </motion.div>
            ))}
          </motion.div>
        );
      case 8:
        return (
          <div className="relative w-64 h-64 flex items-center justify-center">
            <motion.svg viewBox="0 0 24 24" className="absolute w-64 h-64 overflow-visible">
              <motion.path
                d={heartPath}
                fill="none"
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="0.1"
                strokeDasharray="1 3"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: 'center' }}
              />
            </motion.svg>
            <motion.div
              animate={{ scale: interacted ? 1.2 : 1, opacity: interacted ? 1 : 0.6 }}
              transition={{ duration: 4 }}
              className="w-16 h-16 text-white drop-shadow-[0_0_60px_rgba(255,255,255,1)]"
            >
              <svg viewBox="0 0 24 24" fill="currentColor"><path d={heartPath}/></svg>
            </motion.div>
          </div>
        );
      case 9:
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 4, ease: "easeOut" }}
            className="w-11/12 max-w-lg p-10 rounded-3xl border border-white/20 bg-white/5 shadow-[0_0_120px_rgba(255,192,203,0.3)] backdrop-blur-3xl flex flex-col items-center justify-center relative overflow-hidden"
          >
            <motion.div animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.2, 1] }} transition={{ duration: 6, repeat: Infinity }} className="absolute inset-0 bg-gradient-to-tr from-pink-300/10 via-purple-300/10 to-yellow-100/10 blur-xl" />
            
            <motion.h2 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1, duration: 2 }}
              className="text-5xl font-bold mb-8 font-romantic text-gradient-magical z-10 text-center" 
              dir="rtl"
            >
              إلى فطوم 🤍
            </motion.h2>
            
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 3, duration: 3 }}
              className="text-2xl text-white/95 leading-loose text-center z-10 font-romantic" 
              dir="rtl" 
              style={{ textShadow: '0 4px 12px rgba(255,255,255,0.4)' }}
            >
              يا أجمل أقداري وأعظم أرزاقي..<br/><br/>
              لم تكن هذه الطوابق سوى انعكاس بسيط لما أحمله لكِ في صدري.<br/>
              كل نبضة هنا تروي حكاية تعلقي بكِ.<br/>
              أنتِ لستِ مجرد محطة في حياتي، بل أنتِ الرحلة والوجهة وكل الطرق التي أمشيها.<br/><br/>
              يا جنتي في هذه الدنيا..
              <span className="text-3xl text-gradient-magical font-bold block mt-6">أحبكِ جداً.</span>
            </motion.p>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div
      className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-auto pt-10 pb-64"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      style={{ touchAction: 'none' }}
    >
      <AnimatePresence mode="wait">
        {!isMoving && floor > 0 && activeMessageFloor === null && (
          <motion.div
            key={`scene-${floor}`}
            initial={{ opacity: 0, y: 30, filter: 'blur(15px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -30, filter: 'blur(15px)' }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center justify-center w-full h-full relative"
          >
            <div className="flex-1 flex items-center justify-center w-full relative z-10">
              {renderCentralObject()}
            </div>

            {floor !== 9 && (
              <motion.div
                initial={{ opacity: 0, y: 10, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 1.5, duration: 2.5, ease: "easeOut" }}
                className="absolute flex items-center justify-center w-full px-8 z-20 pointer-events-none text-center"
                style={{
                  top: floor === 8 ? '20%' : 'auto',
                  bottom: floor !== 8 ? '15%' : 'auto',
                }}
              >
                <h2
                  className="text-3xl font-light tracking-wide text-white/90 drop-shadow-lg leading-relaxed"
                  dir="rtl"
                  style={{
                    textShadow: `0 4px 20px ${theme.accent}80`,
                    opacity: floor === 8 && !interacted ? 0 : 1,
                    transition: 'opacity 3s ease'
                  }}
                >
                  {theme.text}
                </h2>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeMessageFloor === floor && floor !== 9 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute z-50 w-10/12 max-w-sm p-8 rounded-3xl border border-white/20 bg-black/40 backdrop-blur-2xl shadow-2xl flex flex-col items-center justify-center text-center cursor-pointer"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => { e.stopPropagation(); onCloseMessage(); }}
            style={{ boxShadow: `0 20px 60px ${theme.accent}30` }}
          >
            <h3 className="text-3xl font-romantic text-white mb-6 drop-shadow-md" dir="rtl" style={{ color: theme.accent }}>
              {theme.msgTitle}
            </h3>
            <p className="text-xl text-white/90 leading-relaxed font-romantic" dir="rtl">
              {theme.msgText}
            </p>
            <div className="mt-8 text-white/40 text-sm tracking-widest uppercase">
              انقر للعودة
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
