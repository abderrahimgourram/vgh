import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Elevator } from './components/Elevator';
import { FloorScene } from './components/FloorScene';
import { Atmosphere } from './components/Atmosphere';
import { TransitionEffects } from './components/TransitionEffects';
import { applyTheme } from './theme';
import { audio } from './AudioEngine';

function App() {
  const [currentFloor, setCurrentFloor] = useState(0);
  const [targetFloor, setTargetFloor] = useState(0);
  const [isMoving, setIsMoving] = useState(false);
  const [unlockedFloors, setUnlockedFloors] = useState<number[]>([]);
  const [activeTransition, setActiveTransition] = useState<string | null>(null);
  const [activeMessageFloor, setActiveMessageFloor] = useState<number | null>(null);
  const [interactPos, setInteractPos] = useState({ x: -1, y: -1 });

  useEffect(() => {
    const saved = localStorage.getItem('love_unlocked');
    if (saved) {
      try {
        setUnlockedFloors(JSON.parse(saved));
      } catch (e) {}
    }
    
    const handleTouch = () => {
      audio.init();
      window.removeEventListener('touchstart', handleTouch);
      window.removeEventListener('click', handleTouch);
    };
    window.addEventListener('touchstart', handleTouch);
    window.addEventListener('click', handleTouch);
    return () => {
      window.removeEventListener('touchstart', handleTouch);
      window.removeEventListener('click', handleTouch);
      audio.destroy();
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent) => {
    setInteractPos({ x: e.clientX, y: e.clientY });
  };

  const handlePointerUp = () => {
    setInteractPos({ x: -1, y: -1 });
  };

  const handleFloorSelect = (floor: number) => {
    if (isMoving || floor === currentFloor || activeMessageFloor !== null || activeTransition !== null) return;
    setTargetFloor(floor);
    setIsMoving(true);
    audio.playTransition();

    setTimeout(() => {
      setCurrentFloor(floor);
      setIsMoving(false);
      applyTheme(floor);
      audio.setFloor(floor);
    }, 2500);
  };

  const handleDiscoverSecret = (floor: number) => {
    if (activeMessageFloor !== null || activeTransition !== null) return;
    
    const transitionTypes = ['burst', 'ripple', 'stars', 'shockwave', 'bloom', 'fog', 'petals', 'shatter', 'grand'];
    const t = transitionTypes[floor - 1] || 'burst';
    
    setActiveTransition(t);
    audio.playEffect(t);
    
    setTimeout(() => {
      setActiveTransition(null);
      setActiveMessageFloor(floor);
      
      setUnlockedFloors(prev => {
        if (!prev.includes(floor)) {
          const next = [...prev, floor];
          localStorage.setItem('love_unlocked', JSON.stringify(next));
          return next;
        }
        return prev;
      });
      
    }, 1500);
  };

  const bgX = interactPos.x !== -1 ? (interactPos.x / window.innerWidth - 0.5) * -20 : 0;
  const bgY = interactPos.y !== -1 ? (interactPos.y / window.innerHeight - 0.5) * -20 : 0;

  return (
    <div 
      className="fixed inset-0 overflow-hidden bg-black touch-none select-none"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      <div 
        className="absolute inset-0 ambient-gradient"
        style={{
          transform: `translate(${bgX}px, ${bgY}px) scale(1.05)`,
          transition: interactPos.x === -1 ? 'transform 2s ease' : 'none',
          opacity: currentFloor === 9 ? 0.3 : 1
        }}
      />

      <Atmosphere 
        floor={currentFloor} 
        interactX={interactPos.x} 
        interactY={interactPos.y} 
        isMoving={isMoving} 
      />
      
      <TransitionEffects type={activeTransition} />
      
      <AnimatePresence>
        {isMoving && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-40 bg-black/80 backdrop-blur-xl flex items-center justify-center pointer-events-none"
          >
            <motion.div 
              animate={{ y: [0, -10, 0] }} 
              transition={{ repeat: Infinity, duration: 1 }}
              className="w-1 h-16 bg-white/20 rounded-full"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <Elevator 
        currentFloor={currentFloor} 
        targetFloor={targetFloor} 
        isMoving={isMoving} 
        onSelectFloor={handleFloorSelect}
        unlockedFloors={unlockedFloors}
      />
      
      <FloorScene 
        floor={currentFloor} 
        isMoving={isMoving}
        onDiscoverSecret={() => handleDiscoverSecret(currentFloor)}
        activeMessageFloor={activeMessageFloor}
        onCloseMessage={() => setActiveMessageFloor(null)}
      />

    </div>
  );
}

export default App;
