/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BirthdayMessage } from './components/BirthdayMessage';
import { EngineerSection } from './components/EngineerSection';
import { WishesCards } from './components/WishesCards';
import { BirthdayCake } from './components/BirthdayCake';
import { SurpriseGift } from './components/SurpriseGift';
import { PhotoGallery } from './components/PhotoGallery';
import { FinalSection } from './components/FinalSection';

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'message', 'engineer', 'wishes', 'cake', 'gift', 'gallery', 'finale'];
      const scrollPosition = window.scrollY + 300;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050B1A] text-white selection:bg-[#D4AF37] selection:text-[#050B1A] font-sans antialiased">
      {showWelcome && (
        <WelcomeScreen onOpen={() => setShowWelcome(false)} />
      )}

      <Navbar onReplay={() => setShowWelcome(true)} activeSection={activeSection} />

      <main>
        <HeroSection onExplore={() => scrollToSection('message')} />
        <BirthdayMessage />
        <EngineerSection />
        <WishesCards />
        <BirthdayCake />
        <SurpriseGift />
        <PhotoGallery />
        <FinalSection onReplay={() => setShowWelcome(true)} />
      </main>
    </div>
  );
}
