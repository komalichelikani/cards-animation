import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BankProfile } from '../types';
import { CardSurface } from './CardSurface';

interface CreditCardProps {
  data: BankProfile;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
  isFlippable?: boolean;
  isActive?: boolean;
}

// Formatter for currency
const formatCurrency = (amount: number, currency: string) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const CreditCard: React.FC<CreditCardProps> = ({
  data,
  onClick,
  className,
  style,
  isFlippable = false,
  isActive = false
}) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleInteraction = () => {
    if (isFlippable) {
      setIsFlipped(!isFlipped);
    }
    if (onClick) {
      onClick();
    }
  };

  // Fallback gradient style for inactive cards (Stack view) or back face
  const gradientBackground = {
    background: `linear-gradient(135deg, ${data.colorTheme.gradientFrom}, ${data.colorTheme.gradientTo})`,
  };

  const shadowStyle = {
    boxShadow: `0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 0 0 1px rgba(255,255,255,0.1), 0 0 40px ${data.colorTheme.accent}10`,
  };

  return (
    <div
      className={`group relative w-full aspect-[1.586/1] cursor-pointer ${className || ''}`}
      onClick={handleInteraction}
      style={{
        perspective: '1200px',
        ...style
      }}
    >
      <motion.div
        className="relative w-full h-full"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* ================= FRONT FACE ================= */}
        <div
          className="absolute inset-0 rounded-[24px] overflow-hidden border border-white/10"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden', // Safari support
            backdropFilter: 'blur(20px)',
            ...(!isActive ? gradientBackground : { background: '#000' }), // Use black bg if shader is active to prevent bleed
            ...shadowStyle
          }}
        >
          {/* RENDER SHADER IF ACTIVE */}
          {isActive && (
            <div className="absolute inset-0 z-0 opacity-80 w-full h-full block">
              <CardSurface colorTheme={data.colorTheme} />
            </div>
          )}

          {/* Fallback Noise/Gradient for Inactive */}
          {!isActive && (
            <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")` }} />
          )}

          {/* Shine effect overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/30 opacity-50 pointer-events-none z-10" />

          {/* Content Container */}
          <div className="relative h-full w-full p-6 sm:p-8 flex flex-col justify-between text-white z-20">

            {/* Top Row: Bank Name & Chip */}
            <div className="flex justify-between items-start">
              <div className="flex flex-col">
                <h3 className="font-['Cinzel'] font-bold text-xs sm:text-sm tracking-[0.2em] opacity-90" style={{ color: data.colorTheme.accent, textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
                  {data.bankName}
                </h3>
                <span className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase opacity-60 font-['Inter'] mt-1">
                  {data.tier}
                </span>
              </div>
              <div className="flex gap-3 sm:gap-4 items-center">
                {/* CSS-only Chip design with animation */}
                <motion.div
                  className="w-9 h-7 sm:w-11 sm:h-8 rounded bg-yellow-600/20 border border-yellow-500/40 relative overflow-hidden flex items-center justify-center shadow-lg"
                  animate={isActive ? {
                    boxShadow: [
                      "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                      "0 0 15px rgba(250, 204, 21, 0.4), inset 0 0 8px rgba(250, 204, 21, 0.2)",
                      "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)"
                    ],
                    borderColor: [
                      "rgba(234, 179, 8, 0.4)",
                      "rgba(234, 179, 8, 0.9)",
                      "rgba(234, 179, 8, 0.4)"
                    ]
                  } : {}}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent_2px,rgba(255,200,0,0.1)_2px,rgba(255,200,0,0.1)_4px)]" />
                  <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(255,200,0,0.1)_2px,rgba(255,200,0,0.1)_4px)]" />
                  <div className="w-6 h-4 sm:w-8 sm:h-5 border border-yellow-500/30 rounded-sm relative z-10 grid grid-cols-2 grid-rows-2 gap-[1px] bg-yellow-900/10">
                    <div className="border-[0.5px] border-yellow-500/20 rounded-[1px]"></div>
                    <div className="border-[0.5px] border-yellow-500/20 rounded-[1px]"></div>
                    <div className="border-[0.5px] border-yellow-500/20 rounded-[1px]"></div>
                    <div className="border-[0.5px] border-yellow-500/20 rounded-[1px]"></div>
                  </div>
                </motion.div>

                <svg className="w-5 h-5 sm:w-6 sm:h-6 opacity-60" fill="currentColor" viewBox="0 0 24 24" style={{ filter: 'drop-shadow(0 2px 2px rgba(0,0,0,0.3))' }}>
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="none" />
                  <path d="M4.93 14.24c.88 2.75 3.19 4.88 6.05 5.5v-2.06c-1.8-.57-3.26-1.92-3.83-3.71l-2.22.27zM13.02 4.26v2.06c1.8.57 3.26 1.92 3.83 3.71l2.22-.27c-.88-2.75-3.19-4.88-6.05-5.5zM7.02 8.24l2.22.27c.57-1.79 2.03-3.14 3.83-3.71V2.74C10.16 3.36 7.85 5.49 6.97 8.24zM16.98 15.76l-2.22-.27c-.57 1.79-2.03 3.14-3.83 3.71v2.06c2.86-.62 5.17-2.75 6.05-5.5z" />
                </svg>
              </div>
            </div>

            {/* Middle: Balance */}
            <div className="flex flex-col gap-1 my-auto">
              <span className="text-[9px] sm:text-[10px] uppercase tracking-widest opacity-60">Total Balance</span>
              <motion.div
                className="font-['Space_Mono'] text-2xl sm:text-3xl md:text-4xl tracking-tighter font-bold truncate"
                style={{ textShadow: '0 0 30px rgba(255,255,255,0.4)' }}
              >
                {formatCurrency(data.balance, data.currency)}
              </motion.div>
            </div>

            {/* Bottom: Details */}
            <div className="flex justify-between items-end">
              <div className="flex flex-col gap-1 sm:gap-2">
                <span className="font-['Space_Mono'] text-xs sm:text-base md:text-lg tracking-[0.15em] opacity-90 text-shadow">
                  {data.cardNumber}
                </span>
                <div className="flex gap-4 mt-1">
                  <div className="flex flex-col">
                    <span className="text-[6px] uppercase opacity-60 tracking-wider">Card Holder</span>
                    <span className="font-['Inter'] text-[10px] sm:text-xs tracking-widest uppercase font-medium text-shadow">KUSUMA SRI CHELIKANI</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[6px] uppercase opacity-60 tracking-wider">Expires</span>
                    <span className="font-['Space_Mono'] text-[10px] sm:text-xs tracking-widest font-medium text-shadow">{data.expiry}</span>
                  </div>
                </div>
              </div>

              {/* Network Logo */}
              <div className="opacity-90 drop-shadow-md">
                {data.network === 'Visa' ? (
                  <svg className="h-6 sm:h-8 md:h-10 w-auto" viewBox="0 0 100 32" fill="white">
                    <path d="M32.645 0.5l-8.065 30.559h5.161l8.065-30.559h-5.161zM53.29 0.5c-5.161 0-8.71 2.581-10.645 6.129l-3.548-5.629h-5.484v0.516c1.613 0.355 3.548 1.129 4.194 1.452 0.645 0.323 1.29 1.452 1.613 2.903l5.645 20.323-5.806-13.871c-2.419-5.323-5-6.613-9.516-6.613h-6.452v1.29c9.355 2.097 17.097 10.323 20.323 18.871l-2.903 13.548h5.484l8.387-21.613 2.581 12.097c0.645 2.903 3.065 5.161 6.129 5.161h4.839l-4.194-20.968c-1.129-4.839-4.839-8.065-10.645-8.065zM90.323 0.5h-4.839c-1.613 0-2.903 0.968-3.548 2.581l-10.968 27.903h5.484l2.258-6.129h6.774l0.645 6.129h4.839l-4.194-20.968c-0.323-4.677-4.194-9.516-6.452-9.516zM76.129 19.371l4.516-12.742 2.581 12.742h-7.097z" />
                  </svg>
                ) : (
                  <div className="flex items-center justify-center">
                    <div className="w-5 h-5 sm:w-8 sm:h-8 rounded-full bg-white/20 backdrop-blur-md relative -mr-2 sm:-mr-3 z-10" />
                    <div className="w-5 h-5 sm:w-8 sm:h-8 rounded-full bg-white/40 backdrop-blur-md" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ================= BACK FACE ================= */}
        <div
          className="absolute inset-0 rounded-[24px] overflow-hidden border border-white/5"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden', // Safari support
            backdropFilter: 'blur(20px)',
            background: `linear-gradient(135deg, ${data.colorTheme.gradientTo}, ${data.colorTheme.gradientFrom})`, // Inverted gradient
            transform: 'rotateY(180deg)',
            ...shadowStyle
          }}
        >
          {/* Noise texture */}
          <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")` }} />

          <div className="relative h-full w-full flex flex-col pt-8 pb-6 text-white z-10">

            {/* Magnetic Strip */}
            <div className="w-full h-12 bg-black/80 backdrop-blur-md mb-6" />

            <div className="px-8 flex-1 flex flex-col justify-between">

              <div className="flex gap-4 items-start">
                {/* Signature Panel */}
                <div className="flex-1 h-10 bg-white/20 rounded flex items-center px-4 overflow-hidden relative">
                  <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_2px,rgba(255,255,255,0.05)_2px,rgba(255,255,255,0.05)_4px)]" />
                  <span className="font-['Cinzel'] text-black/80 text-xs italic relative z-10" style={{ fontFamily: 'cursive' }}>KUSUMA SRI CHELIKANI</span>
                </div>

                {/* CVV */}
                <div className="flex flex-col gap-1 items-center">
                  <span className="text-[6px] uppercase tracking-widest opacity-50">CVV</span>
                  <span className="font-['Space_Mono'] italic text-sm font-bold tracking-widest">842</span>
                </div>
              </div>

              {/* Bottom Info */}
              <div className="flex justify-between items-end mt-4">
                <div className="flex flex-col gap-1">
                  <p className="text-[6px] sm:text-[8px] text-white/40 max-w-[200px] leading-relaxed font-light">
                    This card is property of {data.bankName}. Use implies acceptance of the Infinite Agreement.
                    Found? Return to nearest Vault Access Point.
                  </p>
                  <p className="text-[8px] sm:text-[10px] text-white/60 font-['Space_Mono'] mt-2">
                    +1 (800) OBSIDIAN-VIP
                  </p>
                </div>

                {/* Hologram Placeholder */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-white/30 to-transparent border border-white/20 flex items-center justify-center opacity-60">
                  <div className="w-6 h-6 rounded-full border-[0.5px] border-white/40" />
                </div>
              </div>

            </div>
          </div>
        </div>

      </motion.div>
    </div>
  );
};
