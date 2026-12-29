import React, { useState } from 'react';
import { Gift, Sparkles, Heart } from 'lucide-react';
import { triggerConfettiBurst } from '../utils/confetti';
import { soundManager } from '../utils/audio';

export const SurpriseGift: React.FC = () => {
  const [unwrapped, setUnwrapped] = useState(false);

  const handleUnwrap = () => {
    soundManager.playBirthdayTada();
    setUnwrapped(true);
    triggerConfettiBurst();
  };

  return (
    <section id="gift" className="py-24 px-4 bg-[#050B1A] relative overflow-hidden">
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <div className="space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#102B50] border border-[#D4AF37]/30 text-[#FFD700] text-xs font-semibold tracking-wider uppercase">
            <Gift className="w-3.5 h-3.5" />
            <span>Special Gift</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            A Little Surprise For You! 🎁
          </h2>
          <p className="text-slate-300 text-lg">
            Unwrap your special brotherly gift box to reveal a secret note.
          </p>
        </div>

        {/* Gift Box Container */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#102B50]/40 border border-[#D4AF37]/30 backdrop-blur-2xl shadow-2xl shadow-[#D4AF37]/20 max-w-2xl mx-auto relative">
          {!unwrapped ? (
            <div className="space-y-8 py-8 flex flex-col items-center">
              <div className="w-32 h-32 rounded-3xl bg-gradient-to-tr from-[#D4AF37] via-[#FFD700] to-[#D4AF37] flex items-center justify-center shadow-2xl shadow-[#D4AF37]/40 animate-pulse cursor-pointer" onClick={handleUnwrap}>
                <Gift className="w-16 h-16 text-[#050B1A]" />
              </div>

              <div>
                <button
                  onClick={handleUnwrap}
                  className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] text-[#050B1A] font-extrabold text-base shadow-xl shadow-[#D4AF37]/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                >
                  <Sparkles className="w-5 h-5" />
                  UNWRAP YOUR GIFT 🎁
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6 py-6 animate-fade-in">
              <div className="w-20 h-20 mx-auto rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#FFD700]">
                <Heart className="w-10 h-10 fill-[#FFD700]" />
              </div>

              <div className="p-6 rounded-2xl bg-[#050B1A]/80 border border-[#D4AF37]/50 shadow-xl space-y-4">
                <h3 className="text-2xl font-bold text-[#FFD700]">
                  To Javed Mir, From Your Loving Brother
                </h3>
                <p className="text-slate-200 text-lg leading-relaxed italic">
                  "Javed Mir, you deserve all the happiness and success in the world. Never stop dreaming, never stop learning, and never stop being amazing. Happy Birthday, Brother!"
                </p>
              </div>

              <button
                onClick={() => setUnwrapped(false)}
                className="text-xs text-[#FFD700] hover:underline font-semibold"
              >
                Wrap gift box again 🔄
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
