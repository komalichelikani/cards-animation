import React from 'react';
import { CardManager } from './components/CardManager';
import LiquidEther from './components/LiquidEther';

function App() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#050505] text-white antialiased selection:bg-white/20">
      
      {/* Liquid Ether Background */}
      <div className="absolute inset-0 z-0">
        <LiquidEther
          colors={[ '#0f0c29', '#302b63', '#24243e' ]} // Deep midnight gradient default
          mouseForce={20}
          cursorSize={100}
          isViscous={false}
          viscous={20}
          iterationsViscous={32}
          iterationsPoisson={32}
          resolution={0.5}
          isBounce={false}
          autoDemo={true}
          autoSpeed={0.5}
          autoIntensity={2.2}
          takeoverDuration={0.25}
          autoResumeDelay={3000}
          autoRampDuration={0.6}
        />
      </div>
      
      {/* Content Layer */}
      <main className="relative w-full h-full z-10">
        <CardManager />
      </main>
      
      {/* Overlay Vignette for edges */}
      <div className="pointer-events-none fixed inset-0 z-50 shadow-[inset_0_0_150px_rgba(0,0,0,0.8)]" />
    </div>
  );
}

export default App;
