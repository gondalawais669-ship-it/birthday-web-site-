import React, { useState } from 'react';
import { Code, Terminal, Cpu, Play, CheckCircle2, Sparkles } from 'lucide-react';
import { soundManager } from '../utils/audio';
import { triggerConfettiBurst } from '../utils/confetti';

export const EngineerSection: React.FC = () => {
  const [running, setRunning] = useState(false);
  const [output, setOutput] = useState<string>('Click "Compile & Run" to execute Javed Mir\'s success script...');

  const runCodeSnippet = () => {
    soundManager.playMagicSparkle();
    setRunning(true);
    setOutput('Compiling code for Javed Mir...');
    setTimeout(() => {
      setOutput('Executing: achieveGreatness()...\nBuilding success pipeline...\nAll tests passed successfully! 🚀\nStatus: 0 bugs, 100% happiness & prosperity.');
      setRunning(false);
      triggerConfettiBurst();
    }, 1000);
  };

  return (
    <section id="engineer" className="py-24 px-4 bg-gradient-to-b from-[#050B1A] via-[#102B50]/30 to-[#050B1A] relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#102B50] border border-[#D4AF37]/30 text-[#FFD700] text-xs font-semibold tracking-wider uppercase">
            <Cpu className="w-3.5 h-3.5" />
            <span>Software Engineer Extraordinaire</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Celebrating The Brilliant Engineer!
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Where logic meets creativity and lines of code build incredible futures.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Terminal Code Window */}
          <div className="rounded-3xl bg-[#030712] border border-[#D4AF37]/30 shadow-2xl overflow-hidden">
            <div className="bg-[#102B50]/80 px-6 py-4 flex items-center justify-between border-b border-[#D4AF37]/20">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-xs font-mono text-slate-300 ml-2">javed_mir_career.ts</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-[#FFD700] font-mono">
                <Terminal className="w-4 h-4" />
                <span>v2026.0</span>
              </div>
            </div>

            <div className="p-6 font-mono text-sm space-y-4 text-slate-300">
              <div className="text-slate-500">// Javed Mir's Core Philosophy</div>
              <div>
                <span className="text-purple-400">while</span> (<span>dreams</span>) &#123;
                <div className="pl-4 text-blue-400">keepWorking();</div>
                &#125;
              </div>
              <div>
                <span className="text-purple-400">if</span> (<span>hardWork && passion</span>) &#123;
                <div className="pl-4 text-emerald-400">success++;</div>
                <div className="pl-4 text-emerald-400">innovation++;</div>
                &#125;
              </div>
              <div>
                <span className="text-purple-400">function</span> <span className="text-yellow-300">achieveGreatness</span>() &#123;
                <div className="pl-4 text-purple-400">return</div> <span className="text-orange-400">"Extraordinary Career & Endless Blessings"</span>;
                &#125;
              </div>

              <div className="pt-4 border-t border-slate-800">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-slate-400">Terminal Output:</span>
                  <button
                    onClick={runCodeSnippet}
                    disabled={running}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-[#050B1A] font-bold text-xs hover:opacity-90 transition-all flex items-center gap-1.5 shadow-md disabled:opacity-50"
                  >
                    <Play className="w-3.5 h-3.5 fill-[#050B1A]" />
                    {running ? 'Running...' : 'Compile & Run'}
                  </button>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-emerald-400 whitespace-pre-line font-mono">
                  {output}
                </div>
              </div>
            </div>
          </div>

          {/* Feature Highlights & Wishes */}
          <div className="space-y-6">
            <div className="p-8 rounded-3xl bg-[#102B50]/30 border border-[#D4AF37]/30 backdrop-blur-xl shadow-xl space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#FFD700] shrink-0">
                  <Code className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    Brilliant Problem Solver
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    You approach complex software challenges with clarity, elegance, and determination. Your engineering mindset makes everything work seamlessly.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#FFD700] shrink-0">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    Limitless Future
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    May your code always compile on the first try, your bugs instantly disappear, your projects succeed beyond expectations, and your career reach extraordinary heights!
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#D4AF37]/20 flex items-center gap-3 text-[#FFD700] text-sm font-semibold">
                <CheckCircle2 className="w-5 h-5" />
                <span>Verified: Javed Mir is an absolute superstar engineer!</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
