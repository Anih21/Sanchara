import React from 'react';
import { UserCheck, Receipt, ShieldCheck, Globe2, Sparkles, CheckCircle2 } from 'lucide-react';
import { whyChooseSanchara } from '../data/destinations';

export default function WhySanchara() {
  const getIcon = (idx) => {
    switch(idx) {
      case 0: return <UserCheck className="w-6 h-6" />;
      case 1: return <Receipt className="w-6 h-6" />;
      case 2: return <ShieldCheck className="w-6 h-6" />;
      case 3: return <Globe2 className="w-6 h-6" />;
      default: return <Sparkles className="w-6 h-6" />;
    }
  };

  return (
    <section className="relative py-24 bg-sanchara-dark overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header from Page 4 */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sanchara-gold/10 border border-sanchara-gold/30 text-sanchara-gold text-xs font-semibold uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Sanchara Difference</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            Why teams choose <span className="font-serif italic font-normal text-sanchara-gold">Sanchara</span>
          </h2>
          <p className="text-gray-300 font-light text-sm sm:text-base leading-relaxed">
            Corporate group travel comes with high stakes. We eliminate logistical anxiety so you can focus on team bonding and executive goals.
          </p>
        </div>

        {/* 4 Pillars Grid from Page 4 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseSanchara.map((item, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-3xl p-7 border border-white/10 hover:border-sanchara-gold/40 transition-all hover:-translate-y-1 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-sanchara-gold/10 text-sanchara-gold border border-sanchara-gold/20 flex items-center justify-center mb-6">
                  {getIcon(idx)}
                </div>

                <h3 className="text-lg font-display font-bold text-white mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-300 font-light leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center gap-2 text-xs font-semibold text-sanchara-gold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{item.tagline}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
