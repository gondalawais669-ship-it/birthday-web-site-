import React, { useState } from 'react';
import { Volume2, VolumeX, Sparkles, RefreshCw, Menu, X } from 'lucide-react';
import { soundManager } from '../utils/audio';

interface NavbarProps {
  onReplay: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onReplay, activeSection }) => {
  const [isMuted, setIsMuted] = useState(soundManager.getIsMuted());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleSound = () => {
    const muted = soundManager.toggleMute();
    setIsMuted(muted);
    if (!muted) {
      soundManager.playMagicSparkle();
    }
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#050B1A]/90 backdrop-blur-md border-b border-[#D4AF37]/20 px-6 py-4 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('hero')}>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#FFD700] flex items-center justify-center text-[#050B1A] font-bold shadow-lg shadow-[#D4AF37]/30">
            JM
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 block">
              Javed Mir
            </span>
            <span className="text-xs text-[#D4AF37] tracking-widest uppercase font-medium">
              Software Engineer
            </span>
          </div>
        </div>

        {/* Zone 2: Nav Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-300">
          <button
            onClick={() => scrollToSection('message')}
            className={`hover:text-[#FFD700] transition-colors whitespace-nowrap shrink-0 ${activeSection === 'message' ? 'text-[#FFD700]' : ''}`}
          >
            Message
          </button>
          <button
            onClick={() => scrollToSection('engineer')}
            className={`hover:text-[#FFD700] transition-colors whitespace-nowrap shrink-0 ${activeSection === 'engineer' ? 'text-[#FFD700]' : ''}`}
          >
            Engineer
          </button>
          <button
            onClick={() => scrollToSection('wishes')}
            className={`hover:text-[#FFD700] transition-colors whitespace-nowrap shrink-0 ${activeSection === 'wishes' ? 'text-[#FFD700]' : ''}`}
          >
            Wishes
          </button>
          <button
            onClick={() => scrollToSection('cake')}
            className={`hover:text-[#FFD700] transition-colors whitespace-nowrap shrink-0 ${activeSection === 'cake' ? 'text-[#FFD700]' : ''}`}
          >
            Cake
          </button>
          <button
            onClick={() => scrollToSection('gift')}
            className={`hover:text-[#FFD700] transition-colors whitespace-nowrap shrink-0 ${activeSection === 'gift' ? 'text-[#FFD700]' : ''}`}
          >
            Gift
          </button>
          <button
            onClick={() => scrollToSection('gallery')}
            className={`hover:text-[#FFD700] transition-colors whitespace-nowrap shrink-0 ${activeSection === 'gallery' ? 'text-[#FFD700]' : ''}`}
          >
            Gallery
          </button>
        </nav>

        {/* Zone 3: Primary Action & Controls */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={toggleSound}
            className="p-2.5 rounded-xl bg-[#102B50] border border-[#D4AF37]/30 text-[#FFD700] hover:bg-[#102B50]/80 transition-all shadow-md flex items-center gap-2 text-xs font-medium"
            title={isMuted ? "Unmute celebratory music" : "Mute music"}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 animate-pulse" />}
            <span className="hidden sm:inline">{isMuted ? "Sound Off" : "Music On"}</span>
          </button>

          <button
            onClick={() => {
              soundManager.playMagicSparkle();
              onReplay();
            }}
            className="hidden sm:flex px-4 py-2.5 text-xs font-semibold text-[#050B1A] bg-gradient-to-r from-[#D4AF37] to-[#FFD700] rounded-xl hover:opacity-95 transition-all shadow-lg shadow-[#D4AF37]/30 items-center gap-2 whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            Replay Intro
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl bg-[#102B50] border border-[#D4AF37]/30 text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#050B1A]/95 backdrop-blur-xl border-b border-[#D4AF37]/30 px-6 py-6 flex flex-col gap-4 shadow-2xl">
          <button
            onClick={() => scrollToSection('message')}
            className="text-left text-slate-200 font-medium py-2 border-b border-white/10 hover:text-[#FFD700]"
          >
            Heartfelt Message
          </button>
          <button
            onClick={() => scrollToSection('engineer')}
            className="text-left text-slate-200 font-medium py-2 border-b border-white/10 hover:text-[#FFD700]"
          >
            Software Engineer Zone
          </button>
          <button
            onClick={() => scrollToSection('wishes')}
            className="text-left text-slate-200 font-medium py-2 border-b border-white/10 hover:text-[#FFD700]"
          >
            Birthday Wishes
          </button>
          <button
            onClick={() => scrollToSection('cake')}
            className="text-left text-slate-200 font-medium py-2 border-b border-white/10 hover:text-[#FFD700]"
          >
            Birthday Cake
          </button>
          <button
            onClick={() => scrollToSection('gift')}
            className="text-left text-slate-200 font-medium py-2 border-b border-white/10 hover:text-[#FFD700]"
          >
            Surprise Gift
          </button>
          <button
            onClick={() => scrollToSection('gallery')}
            className="text-left text-slate-200 font-medium py-2 border-b border-white/10 hover:text-[#FFD700]"
          >
            Photo Gallery
          </button>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onReplay();
            }}
            className="mt-2 w-full py-3 text-center font-semibold text-[#050B1A] bg-gradient-to-r from-[#D4AF37] to-[#FFD700] rounded-xl shadow-lg flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Replay Surprise Experience
          </button>
        </div>
      )}
    </header>
  );
};
