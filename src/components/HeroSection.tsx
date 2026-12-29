import React from 'react';
import { Sparkles, Star, Heart, Code, Award, ArrowDown } from 'lucide-react';
import { triggerConfettiBurst } from '../utils/confetti';
import { soundManager } from '../utils/audio';

interface HeroSectionProps {
  onExplore: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExplore }) => {
  const handleCelebrate = () => {
    soundManager.playBirthdayTada();
    triggerConfettiBurst();
    onExplore();
  };

  return (
    <section id="hero" className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 py-20 overflow-hidden bg-gradient-to-b from-[#050B1A] via-[#102B50]/40 to-[#050B1A]">
      {/* Floating background decorative elements */}
      <div className="absolute top-10 left-10 text-[#FFD700]/30 animate-pulse">
        <Star className="w-12 h-12 fill-[#FFD700]" />
      </div>
      <div className="absolute top-20 right-16 text-[#D4AF37]/40 animate-bounce">
        <Sparkles className="w-10 h-10" />
      </div>
      <div className="absolute bottom-16 left-20 text-[#3B82F6]/30 animate-pulse">
        <Heart className="w-8 h-8 fill-[#3B82F6]" />
      </div>

      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        {/* Kicker badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#102B50]/80 border border-[#D4AF37]/40 text-[#FFD700] text-sm font-semibold shadow-lg backdrop-blur-md">
          <Heart className="w-4 h-4 fill-[#FFD700]" />
          <span>TO MY DEAR BROTHER</span>
        </div>

        {/* Main Title */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white drop-shadow-lg">
            HAPPY BIRTHDAY,{' '}
            <span className="bg-gradient-to-r from-[#FFD700] via-[#D4AF37] to-[#FFD700] bg-clip-text text-transparent">
              JAVED MIR!
            </span>
          </h1>
          <p className="text-xl sm:text-2xl font-medium text-slate-300 max-w-2xl mx-auto">
            Software Engineer <span className="text-[#D4AF37] mx-2">·</span> Brilliant Mind <span className="text-[#D4AF37] mx-2">·</span> Amazing Brother
          </p>
        </div>

        {/* Subtitle description */}
        <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
          Today we celebrate an extraordinary person who brings innovation, wisdom, joy, and endless pride to our family.
        </p>

        {/* Highlights badges */}
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#102B50]/50 border border-[#D4AF37]/20 text-slate-200 text-sm">
            <Code className="w-4 h-4 text-[#FFD700]" />
            <span>Clean Code & Big Dreams</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#102B50]/50 border border-[#D4AF37]/20 text-slate-200 text-sm">
            <Award className="w-4 h-4 text-[#FFD700]" />
            <span>Exceptional Achievements</span>
          </div>
        </div>

        {/* CTA Button */}
        <div className="pt-6">
          <button
            onClick={handleCelebrate}
            className="px-8 py-5 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] text-[#050B1A] font-extrabold text-lg shadow-2xl shadow-[#D4AF37]/40 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 mx-auto group"
          >
            <Sparkles className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
            LET'S CELEBRATE 🎉
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="pt-12 flex justify-center">
          <button
            onClick={onExplore}
            className="text-slate-400 hover:text-[#FFD700] transition-colors flex flex-col items-center gap-2 text-xs font-medium"
          >
            <span>Scroll to explore surprise</span>
            <ArrowDown className="w-4 h-4 animate-bounce text-[#FFD700]" />
          </button>
        </div>
      </div>
    </section>
  );
};
