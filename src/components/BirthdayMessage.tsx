import React from 'react';
import { Heart, Quote } from 'lucide-react';

export const BirthdayMessage: React.FC = () => {
  return (
    <section id="message" className="py-24 px-4 bg-[#050B1A] relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#102B50]/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#102B50] border border-[#D4AF37]/30 text-[#FFD700] text-xs font-semibold tracking-wider uppercase">
            <Heart className="w-3.5 h-3.5 fill-[#FFD700]" />
            <span>Heartfelt Wishes</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            A Special Message For You ❤️
          </h2>
        </div>

        {/* Glassmorphism message card */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#102B50]/40 border border-[#D4AF37]/30 backdrop-blur-2xl shadow-2xl shadow-[#D4AF37]/10 relative">
          <div className="absolute top-6 right-8 text-[#D4AF37]/20">
            <Quote className="w-20 h-20" />
          </div>

          <div className="space-y-6 text-slate-200 text-lg leading-relaxed relative z-10 font-normal">
            <p className="text-xl font-bold text-[#FFD700]">
              Dear Javed Mir,
            </p>

            <p>
              On your special day, I want to wish you a life filled with happiness, success, peace, and endless opportunities.
            </p>

            <p>
              You are not just my brother; you are someone I respect and appreciate. Your dedication, intelligence, hard work, and passion inspire me.
            </p>

            <p>
              As a software engineer, you turn ideas into reality and challenges into opportunities. May your journey always be filled with innovation, achievements, and exciting new possibilities.
            </p>

            <p>
              May Allah bless you with good health, a long and beautiful life, success in your career, happiness in your heart, and prosperity in everything you do.
            </p>

            <p>
              May every dream you have become a reality.
            </p>

            <p>
              Keep smiling, keep growing, and keep achieving great things.
            </p>

            <div className="pt-6 border-t border-[#D4AF37]/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <p className="text-xl font-bold text-[#FFD700]">
                  Happy Birthday, Dear Brother!
                </p>
                <p className="text-sm text-slate-400 mt-1">
                  With lots of love and best wishes.
                </p>
              </div>
              <div className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-[#050B1A] font-bold text-sm shadow-lg shadow-[#D4AF37]/20">
                Forever Proud Of You ✨
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
