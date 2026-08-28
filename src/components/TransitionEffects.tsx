import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface TransitionEffectsProps {
  type: string | null;
}

export const TransitionEffects: React.FC<TransitionEffectsProps> = ({ type }) => {
  return (
    <AnimatePresence>
      {type && (
        <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden">
          {type === 'burst' && (
            <motion.div
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: 10, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute top-1/2 left-1/2 w-32 h-32 bg-white rounded-full origin-center"
              style={{ x: '-50%', y: '-50%' }}
            />
          )}

          {type === 'ripple' && (
            <>
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0, opacity: 0.8 }}
                  animate={{ scale: 5, opacity: 0 }}
                  transition={{ duration: 2, delay: i * 0.3, ease: "easeOut" }}
                  className="absolute top-1/2 left-1/2 w-64 h-64 border-[4px] border-cyan-300 rounded-full origin-center"
                  style={{ x: '-50%', y: '-50%' }}
                />
              ))}
            </>
          )}

          {type === 'stars' && (
            <div className="absolute inset-0 bg-blue-950/80">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ x: '120vw', y: '-20vh', scale: Math.random() * 0.5 + 0.5 }}
                  animate={{ x: '-20vw', y: '120vh' }}
                  transition={{ duration: 1 + Math.random(), delay: Math.random() * 0.5 }}
                  className="absolute w-32 h-1 bg-gradient-to-r from-transparent via-white to-transparent rotate-45"
                  style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%` }}
                />
              ))}
            </div>
          )}

          {type === 'shockwave' && (
            <>
              <motion.div
                initial={{ scale: 1, opacity: 1 }}
                animate={{ scale: 20, opacity: 0 }}
                transition={{ duration: 1, ease: "circOut" }}
                className="absolute top-1/2 left-1/2 w-10 h-10 bg-pink-500 rounded-full mix-blend-screen origin-center"
                style={{ x: '-50%', y: '-50%' }}
              />
              <motion.div
                initial={{ scale: 1, opacity: 1 }}
                animate={{ scale: 20, opacity: 0 }}
                transition={{ duration: 1.2, ease: "circOut", delay: 0.1 }}
                className="absolute top-1/2 left-1/2 w-10 h-10 bg-purple-500 rounded-full mix-blend-screen origin-center"
                style={{ x: '-50%', y: '-50%' }}
              />
            </>
          )}

          {type === 'bloom' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1.5 }}
              exit={{ opacity: 0, transition: { duration: 0.5 } }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute inset-0 bg-gradient-to-t from-green-300/40 via-pink-300/40 to-transparent blur-3xl"
            />
          )}

          {type === 'fog' && (
            <motion.div
              initial={{ opacity: 0, y: '50%' }}
              animate={{ opacity: 1, y: '0%' }}
              exit={{ opacity: 0, transition: { duration: 0.5 } }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/50 to-transparent blur-2xl"
            />
          )}

          {type === 'petals' && (
            <div className="absolute inset-0">
              <motion.div initial={{opacity:0}} animate={{opacity:1}} className="absolute inset-0 bg-rose-100/30" />
              {[...Array(30)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ y: -50, x: Math.random() * window.innerWidth, rotate: 0, opacity: 1 }}
                  animate={{ y: window.innerHeight + 50, x: `+=${(Math.random() - 0.5) * 200}`, rotate: 360 }}
                  transition={{ duration: 2 + Math.random() * 2, ease: "linear" }}
                  className="absolute w-4 h-6 bg-rose-400/80 rounded-t-full rounded-bl-full"
                />
              ))}
            </div>
          )}

          {type === 'shatter' && (
            <div className="absolute inset-0 bg-black">
              <motion.div initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 0.1, delay: 0.1 }} className="absolute inset-0 bg-white" />
              {[...Array(15)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
                  animate={{ 
                    x: (Math.random() - 0.5) * window.innerWidth * 1.5, 
                    y: window.innerHeight + 200,
                    rotate: (Math.random() - 0.5) * 360,
                    scale: Math.random() * 0.5 + 0.5,
                    opacity: 0
                  }}
                  transition={{ duration: 1.5, ease: "circIn", delay: 0.1 }}
                  className="absolute inset-0 origin-center bg-white/20 backdrop-blur-md border border-white/50"
                  style={{ clipPath: `polygon(${Math.random() * 100}% 0%, 100% ${Math.random() * 100}%, ${Math.random() * 100}% 100%, 0% ${Math.random() * 100}%)` }}
                />
              ))}
            </div>
          )}

          {type === 'grand' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2 }}
              className="absolute inset-0 bg-white"
            />
          )}
        </div>
      )}
    </AnimatePresence>
  );
};
