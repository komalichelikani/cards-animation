import React, { useState, useEffect, useRef } from 'react';
import { CreditCard } from './CreditCard';
import { MOCK_BANKS } from '../types';
import { motion, AnimatePresence, Variants } from 'framer-motion';

type ViewMode = 'single' | 'stack';

// Animation variants for the single card view
const singleCardVariants: Variants = {
  enter: (direction: number) => ({
    y: direction > 0 ? 100 : -100,
    opacity: 0,
    scale: 0.9,
    rotateX: direction > 0 ? -10 : 10,
  }),
  center: {
    zIndex: 1,
    y: 0,
    opacity: 1,
    scale: 1,
    rotateX: 0,
    transition: {
      type: "spring" as const,
      stiffness: 300,
      damping: 30
    }
  },
  exit: (direction: number) => ({
    zIndex: 0,
    y: direction < 0 ? 100 : -100,
    opacity: 0,
    scale: 0.9,
    rotateX: direction < 0 ? -10 : 10,
    transition: {
      duration: 0.3,
      ease: "easeInOut" as const
    }
  })
};

// Animation variants for stack items
const stackItemVariants: Variants = {
  hidden: { 
    y: 800, 
    opacity: 0, 
    rotateX: -45, 
    scale: 0.8 
  },
  visible: (i: number) => ({ 
    y: -i * 70, // Fan upwards (negative Y)
    opacity: 1, 
    rotateX: -5,
    scale: 1 - (i * 0.05), // Further back cards are smaller
    zIndex: MOCK_BANKS.length - i, // Front card (index 0) has highest Z
    transition: {
      delay: i * 0.08,
      type: "spring" as const,
      stiffness: 180,
      damping: 20,
      mass: 1
    }
  }),
  exit: (i: number) => ({ 
    y: 800, // Animate downwards out of view
    opacity: 0, 
    rotateX: -45,
    scale: 0.8,
    transition: { 
      duration: 0.4,
      ease: [0.32, 0, 0.67, 0] as [number, number, number, number], // EaseInCubic-ish
      delay: (MOCK_BANKS.length - i - 1) * 0.05 // Reverse stagger for exit
    } 
  })
};

export const CardManager = () => {
  const [index, setIndex] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>('single');
  const [direction, setDirection] = useState(0); // -1 (up/prev) or 1 (down/next)
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Debounced scroll handler
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      
      if (isScrolling) return;

      const threshold = 25;
      
      // SCROLL UP (Delta < 0)
      if (e.deltaY < -threshold) {
        setIsScrolling(true);
        
        if (viewMode === 'stack') {
           // Collapse back to single view
           setViewMode('single');
        } else {
           // Cycle to previous card
           setDirection(-1);
           setIndex((prev) => (prev - 1 + MOCK_BANKS.length) % MOCK_BANKS.length);
        }

        startScrollCooldown();
      } 
      // SCROLL DOWN (Delta > 0)
      else if (e.deltaY > threshold) {
        setIsScrolling(true);
        
        if (viewMode === 'single') {
          // Trigger Stack View
          setViewMode('stack');
        } else {
          // Stack scroll logic could go here, for now we bounce
        }

        startScrollCooldown();
      }
    };

    const startScrollCooldown = () => {
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
      scrollTimeout.current = setTimeout(() => {
        setIsScrolling(false);
      }, 500);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [isScrolling, viewMode]);

  // Touch Support
  const touchStartY = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartY.current === null) return;
    const touchEndY = e.changedTouches[0].clientY;
    const diff = touchStartY.current - touchEndY;

    // Swipe Up (diff > 0) -> Open Stack
    if (diff > 50) { 
       if (viewMode === 'single') setViewMode('stack');
    }
    // Swipe Down (diff < 0) -> Change Card / Close Stack
    else if (diff < -50) {
       if (viewMode === 'stack') setViewMode('single');
       else {
         setDirection(-1);
         setIndex((prev) => (prev - 1 + MOCK_BANKS.length) % MOCK_BANKS.length);
       }
    }
    
    touchStartY.current = null;
  };

  const currentBank = MOCK_BANKS[index];

  return (
    <div 
      className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 w-full"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Header Info - Only visible in Single Mode */}
      <AnimatePresence mode="wait">
        {viewMode === 'single' && (
          <motion.div 
            initial={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            transition={{ duration: 0.5 }}
            className="absolute top-[15vh] w-full max-w-2xl text-center z-20 pointer-events-none"
          >
             <motion.div
               key={currentBank.id + 'badge'}
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-sm"
            >
               <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
               <span className="text-[10px] uppercase tracking-[0.2em] text-white/70">Secure Asset</span>
            </motion.div>
            
            <motion.h1 
               key={currentBank.id + 'title'}
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.6, ease: "easeOut" }}
               className="text-3xl sm:text-4xl md:text-6xl font-extralight tracking-tight text-white mb-2 font-['Cinzel']"
            >
              {currentBank.bankName.split(' ')[0]}
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Card Container */}
      <div className="w-full max-w-[480px] h-[300px] sm:h-[320px] relative perspective-1200 flex items-center justify-center">
        <AnimatePresence mode="wait" custom={direction}>
          {viewMode === 'single' ? (
            <motion.div
              key={currentBank.id}
              custom={direction}
              variants={singleCardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute w-full h-full"
              style={{ zIndex: 100 }}
            >
              <CreditCard 
                data={currentBank} 
                isFlippable={true} 
                isActive={true} // Enable Shader only for single view
              />
            </motion.div>
          ) : (
            // ================= STACK VIEW =================
            <motion.div 
              key="stack-container" 
              className="absolute w-full h-full top-[60%]"
            >
               {MOCK_BANKS.map((bank, i) => (
                  <motion.div
                    key={bank.id}
                    layoutId={bank.id}
                    custom={i}
                    variants={stackItemVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="absolute w-full origin-bottom"
                    style={{ 
                      cursor: 'pointer',
                      filter: `drop-shadow(0 -5px 15px rgba(0,0,0,0.5)) brightness(${1 - i * 0.1})`
                    }}
                    onClick={() => {
                      setIndex(i);
                      setViewMode('single');
                    }}
                  >
                     <CreditCard 
                        data={bank} 
                        isFlippable={false} 
                        isActive={false} // Disable shader for stack items to save performance
                        style={{ pointerEvents: 'none' }}
                     />
                  </motion.div>
               ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation Hints */}
      <motion.div 
         animate={{ opacity: viewMode === 'single' ? 1 : 0 }}
         transition={{ delay: 0.2 }}
         className="absolute bottom-12 flex flex-col items-center gap-4 pointer-events-none"
      >
         <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] font-['Space_Mono'] uppercase tracking-widest text-white/30">Scroll Up</span>
            <div className="h-8 w-px bg-gradient-to-b from-white/20 to-transparent" />
         </div>
         <span className="text-[10px] font-['Space_Mono'] uppercase tracking-widest text-emerald-400/80">
            {viewMode === 'single' ? 'Active' : 'Vault Access'}
         </span>
         <div className="flex flex-col items-center gap-2">
            <div className="h-8 w-px bg-gradient-to-t from-white/20 to-transparent" />
            <span className="text-[10px] font-['Space_Mono'] uppercase tracking-widest text-white/30">Scroll Down</span>
         </div>
      </motion.div>
      
      {/* Background Status Code */}
      <div className="fixed bottom-6 right-6 text-right pointer-events-none hidden md:block mix-blend-overlay">
         <p className="text-[10px] text-white/40 font-['Space_Mono'] leading-loose">
           SEC_LEVEL: A++<br/>
           MODE: {viewMode === 'single' ? 'SINGLE_THREAD' : 'STACK_OVERFLOW'}<br/>
           ID: {currentBank.id.toUpperCase()}<br/>
           XYZ: {direction === 0 ? 'STATIC' : direction > 0 ? 'DESC' : 'ASC'}
         </p>
      </div>
    </div>
  );
};
