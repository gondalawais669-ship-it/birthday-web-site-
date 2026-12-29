import React from 'react';
import { Gift, Sparkles, Star } from 'lucide-react';
import { triggerConfettiBurst } from '../utils/confetti';
import { soundManager } from '../utils/audio';

interface WelcomeScreenProps {
  onOpen: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onOpen }) => {
  const handleOpenSurprise = () => {
    soundManager.startBackgroundMusic();
    soundManager.playBirthdayTada();
    triggerConfettiBurst();
    onOpen();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#050B1A] flex flex-col items-center justify-center px-4 overflow-hidden">
      {/* Background glowing gradients & floating stars */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#102B50]/40 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="absolute top-12 left-16 text-[#FFD700] animate-bounce duration-1000">
        <Star className="w-6 h-6 fill-[#FFD700]" />
      </div>
      <div className="absolute bottom-20 right-20 text-[#FFD700] animate-pulse">
        <Sparkles className="w-8 h-8 text-[#FFD700]" />
      </div>
      <div className="absolute top-32 right-24 text-[#D4AF37] animate-bounce duration-700">
        <Star className="w-5 h-5 fill-[#D4AF37]" />
      </div>

      <div className="max-w-xl w-full mx-auto text-center relative z-10 space-y-8 p-8 rounded-3xl bg-[#102B50]/30 border border-[#D4AF37]/30 backdrop-blur-2xl shadow-2xl shadow-[#D4AF37]/10">
        <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-tr from-[#D4AF37] to-[#FFD700] flex items-center justify-center shadow-xl shadow-[#D4AF37]/30 animate-pulse">
          <Gift className="w-12 h-12 text-[#050B1A]" />
        </div>

        <div className="space-y-3">
          <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
            Exclusive Celebration
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Something Special Is Waiting For You...
          </h1>
          <p className="text-slate-300 text-base md:text-lg">
            A little surprise for someone truly special.
          </p>
        </div>

        <div className="pt-4">
          <button
            onClick={handleOpenSurprise}
            className="w-full sm:w-auto px-8 py-5 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] text-[#050B1A] font-extrabold text-lg shadow-2xl shadow-[#D4AF37]/40 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 group"
          >
            <Sparkles className="w-6 h-6 group-hover:rotate-180 transition-transform duration-500" />
            OPEN YOUR BIRTHDAY SURPRISE 🎁
          </button>
        </div>

        <div className="text-xs text-slate-400 font-medium">
          Dedicated with love to Javed Mir · Software Engineer & Dear Brother
        </div>
      </div>
    </div>
  );
};
