import React from 'react';
import { Sparkles, Star, Heart, RefreshCw, Award } from 'lucide-react';
import { triggerFireworks } from '../utils/confetti';
import { soundManager } from '../utils/audio';

interface FinalSectionProps {
  onReplay: () => void;
}

export const FinalSection: React.FC<FinalSectionProps> = ({ onReplay }) => {
  const handleLaunchFireworks = () => {
    soundManager.playBirthdayTada();
    triggerFireworks();
  };

  return (
    <section id="finale" className="py-24 px-4 bg-[#050B1A] relative overflow-hidden text-center">
      {/* Background glow & stars */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#102B50]/40 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#D4AF37]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#102B50] border border-[#D4AF37]/40 text-[#FFD700] text-sm font-semibold shadow-lg">
          <Star className="w-4 h-4 fill-[#FFD700]" />
          <span>ONCE AGAIN...</span>
        </div>

        <div className="space-y-4">
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white">
            HAPPY BIRTHDAY,{' '}
            <span className="bg-gradient-to-r from-[#FFD700] via-[#D4AF37] to-[#FFD700] bg-clip-text text-transparent">
              JAVED MIR!
            </span>
          </h2>
          <p className="text-xl sm:text-2xl text-slate-300 max-w-2xl mx-auto font-medium">
            May Allah bless every step of your journey.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-[#102B50]/40 border border-[#D4AF37]/30 backdrop-blur-2xl shadow-2xl max-w-2xl mx-auto space-y-6">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-[#D4AF37] to-[#FFD700] flex items-center justify-center text-[#050B1A] shadow-xl">
            <Award className="w-8 h-8" />
          </div>

          <p className="text-2xl font-bold text-[#FFD700]">
            Stay Blessed. Stay Happy. Keep Shining!
          </p>

          <p className="text-slate-300 text-base leading-relaxed">
            Your brilliance as a software engineer and your wonderful heart as a brother make our lives infinitely brighter. Here is to your greatest year yet!
          </p>

          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <button
              onClick={handleLaunchFireworks}
              className="px-6 py-4 rounded-2xl bg-[#102B50] border border-[#D4AF37]/50 text-white font-bold text-base shadow-xl hover:bg-[#102B50]/80 transition-all flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5 text-[#FFD700]" />
              Launch Fireworks 🎆
            </button>

            <button
              onClick={() => {
                soundManager.playMagicSparkle();
                onReplay();
              }}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] text-[#050B1A] font-extrabold text-base shadow-xl shadow-[#D4AF37]/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <RefreshCw className="w-5 h-5" />
              REPLAY THE SURPRISE ❤️
            </button>
          </div>
        </div>

        {/* Footer copyright */}
        <div className="pt-16 border-t border-[#D4AF37]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span>Dedicated with love to Javed Mir</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
          </div>
          <div>
            <span>Premium Birthday Surprise Website · 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
};
