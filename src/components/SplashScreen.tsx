import { useEffect, useState } from 'react';
import logo from '../assets/logo.jpg';

export default function SplashScreen() {
  const [phase, setPhase] = useState<'spin' | 'stop' | 'fade'>('spin');

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('stop'), 1600);
    const t2 = setTimeout(() => setPhase('fade'), 2400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center transition-opacity duration-700 ${
        phase === 'fade' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background: 'linear-gradient(135deg, #5B21B6 0%, #7C3AED 50%, #F97316 100%)',
      }}
    >
      {/* Anneau conique tournant autour du logo */}
      <div
        className="absolute w-44 h-44 sm:w-56 sm:h-56 rounded-full"
        style={{
          background:
            'conic-gradient(from 0deg, #F97316, #ffffff, #F97316, #ffffff, #F97316)',
          animation: 'halo-spin 2.4s linear infinite',
          maskImage: 'radial-gradient(circle, transparent 55%, black 57%)',
          WebkitMaskImage: 'radial-gradient(circle, transparent 55%, black 57%)',
        }}
      />

      {/* Logo au centre */}
      <img
        src={logo}
        alt="Brisons le silence"
        className={`relative w-24 h-24 sm:w-32 sm:h-32 object-contain rounded-2xl bg-white p-2 shadow-2xl transition-transform duration-700 ease-out ${
          phase === 'spin'
            ? 'scale-90 animate-[halo-pulse_1.4s_ease-in-out_infinite]'
            : phase === 'stop'
            ? 'scale-100'
            : 'scale-110'
        }`}
      />
    </div>
  );
}