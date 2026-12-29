import React from 'react';
import { Heart, Briefcase, Star, ShieldCheck, Sparkles } from 'lucide-react';

export const WishesCards: React.FC = () => {
  const cards = [
    {
      title: "Health & Happiness",
      message: "May Allah bless you with excellent health, endless happiness, and deep inner peace throughout your life.",
      icon: <Heart className="w-7 h-7 text-[#FFD700]" />,
    },
    {
      title: "Career Success",
      message: "May your professional journey as a software engineer bring you incredible achievements, leadership, and prestigious opportunities.",
      icon: <Briefcase className="w-7 h-7 text-[#FFD700]" />,
    },
    {
      title: "Dreams Come True",
      message: "May every ambitious dream you hold become a reality and every milestone you set become a triumphant achievement.",
      icon: <Star className="w-7 h-7 text-[#FFD700]" />,
    },
    {
      title: "Endless Blessings",
      message: "May Allah fill your life with boundless love, unwavering prosperity, success, and countless divine blessings.",
      icon: <ShieldCheck className="w-7 h-7 text-[#FFD700]" />,
    },
  ];

  return (
    <section id="wishes" className="py-24 px-4 bg-[#050B1A] relative overflow-hidden">
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-[#102B50]/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#102B50] border border-[#D4AF37]/30 text-[#FFD700] text-xs font-semibold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Heartfelt Blessings</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Special Wishes For Javed Mir
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Four pillars of happiness, success, and prosperity dedicated to my dear brother.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, index) => (
            <div
              key={index}
              className="p-8 rounded-3xl bg-[#102B50]/40 border border-[#D4AF37]/30 backdrop-blur-xl shadow-xl hover:shadow-2xl hover:shadow-[#D4AF37]/20 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#102B50] to-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  {card.icon}
                </div>
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  {card.title}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {card.message}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#D4AF37]/20 flex items-center justify-between text-xs text-[#FFD700] font-semibold">
                <span>Wish 0{index + 1}</span>
                <span>✨ Forever</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
