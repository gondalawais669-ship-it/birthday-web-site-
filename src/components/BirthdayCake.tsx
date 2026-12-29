import React, { useState } from 'react';
import { Flame, Sparkles, RefreshCw } from 'lucide-react';
import { triggerConfettiBurst } from '../utils/confetti';
import { soundManager } from '../utils/audio';

export const BirthdayCake: React.FC = () => {
  const [candlesBlown, setCandlesBlown] = useState(false);

  const handleBlowCandles = () => {
    soundManager.playMagicSparkle();
    setCandlesBlown(true);
    triggerConfettiBurst();
  };

  const handleRelight = () => {
    soundManager.playChime(440, 'sine', 0.3);
    setCandlesBlown(false);
  };

  return (
    <section id="cake" className="py-24 px-4 bg-gradient-to-b from-[#050B1A] via-[#102B50]/30 to-[#050B1A] relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <div className="space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#102B50] border border-[#D4AF37]/30 text-[#FFD700] text-xs font-semibold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Birthday Tradition</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Interactive Birthday Cake 🎂
          </h2>
          <p className="text-slate-300 text-lg">
            Make a wish for Javed Mir and blow out the candles!
          </p>
        </div>

        {/* Cake Presentation Box */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#102B50]/40 border border-[#D4AF37]/30 backdrop-blur-2xl shadow-2xl shadow-[#D4AF37]/20 max-w-2xl mx-auto relative">
          {/* Candles & Cake Artwork */}
          <div className="relative h-64 flex flex-col items-center justify-end pb-8">
            {/* Flames & Candles */}
            <div className="flex gap-8 mb-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="flex flex-col items-center">
                  {!candlesBlown ? (
                    <div className="relative animate-bounce duration-700">
                      <div className="w-4 h-6 rounded-full bg-gradient-to-t from-orange-500 via-yellow-300 to-white shadow-lg shadow-yellow-500/50 animate-pulse flex items-center justify-center">
                        <Flame className="w-3 h-3 text-orange-600 fill-orange-500" />
                      </div>
                    </div>
                  ) : (
                    <div className="h-6 text-xs text-slate-400 font-mono animate-fade-in">
                      💨
                    </div>
                  )}
                  <div className="w-2.5 h-12 bg-gradient-to-r from-pink-300 to-yellow-200 rounded-sm shadow-md" />
                </div>
              ))}
            </div>

            {/* Cake Tiers */}
            <div className="w-full flex flex-col items-center">
              {/* Top Tier */}
              <div className="w-48 h-14 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] shadow-xl border-t-2 border-white/40 flex items-center justify-center font-bold text-[#050B1A] text-sm tracking-wide">
                JAVED MIR ✨
              </div>
              {/* Middle Tier */}
              <div className="w-64 h-16 rounded-2xl bg-gradient-to-r from-[#102B50] via-blue-600 to-[#102B50] shadow-xl border-t-2 border-[#D4AF37]/50 flex items-center justify-center font-semibold text-white text-xs tracking-wider">
                HAPPY BIRTHDAY BROTHER
              </div>
              {/* Bottom Base Tier */}
              <div className="w-80 h-20 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-yellow-500 to-[#D4AF37] shadow-2xl border-t-2 border-white/50 flex items-center justify-center font-extrabold text-[#050B1A] text-base tracking-widest">
                🎂 SOFTWARE ENGINEER HERO 🎂
              </div>
            </div>
          </div>

          {/* Success Message Banner */}
          {candlesBlown && (
            <div className="my-6 p-4 rounded-2xl bg-[#050B1A]/80 border border-[#FFD700]/50 text-[#FFD700] font-bold text-lg animate-bounce shadow-xl">
              ✨ May All Your Wishes Come True! ✨
            </div>
          )}

          {/* Action Buttons */}
          <div className="pt-6 border-t border-[#D4AF37]/20 flex flex-wrap justify-center gap-4">
            {!candlesBlown ? (
              <button
                onClick={handleBlowCandles}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] text-[#050B1A] font-extrabold text-base shadow-xl shadow-[#D4AF37]/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
              >
                <Flame className="w-5 h-5 fill-[#050B1A]" />
                BLOW THE CANDLES 🎂
              </button>
            ) : (
              <button
                onClick={handleRelight}
                className="px-8 py-4 rounded-2xl bg-[#102B50] border border-[#D4AF37]/50 text-white font-bold text-base shadow-xl hover:bg-[#102B50]/80 transition-all flex items-center gap-2"
              >
                <RefreshCw className="w-5 h-5 text-[#FFD700]" />
                RELIGHT CANDLES 🕯️
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
