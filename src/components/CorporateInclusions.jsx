import React from 'react';
import { 
  PlaneTakeoff, Building2, Compass, CalendarDays, Headphones, Users, 
  CheckCircle2, Sparkles, ShieldCheck, ArrowRight 
} from 'lucide-react';
import { corporatePerks } from '../data/destinations';

const getIcon = (iconName) => {
  switch(iconName) {
    case 'PlaneTakeoff': return <PlaneTakeoff className="w-6 h-6" />;
    case 'Building2': return <Building2 className="w-6 h-6" />;
    case 'Compass': return <Compass className="w-6 h-6" />;
    case 'CalendarDays': return <CalendarDays className="w-6 h-6" />;
    case 'Headphones': return <Headphones className="w-6 h-6" />;
    case 'Users': return <Users className="w-6 h-6" />;
    default: return <Sparkles className="w-6 h-6" />;
  }
};

export default function CorporateInclusions({ onOpenProposalModal }) {
  return (
    <section id="inclusions" className="relative py-24 bg-sanchara-card overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-96 h-96 bg-amber-500/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header from Page 3 */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sanchara-gold/10 border border-sanchara-gold/30 text-sanchara-gold text-xs font-semibold uppercase tracking-[0.2em] mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Full-Stack Corporate Travel</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
              What your team gets, <br className="hidden sm:inline" />
              <span className="font-serif italic font-normal text-sanchara-gold">at every destination.</span>
            </h2>
          </div>

          <p className="text-gray-300 font-light text-sm sm:text-base max-w-md leading-relaxed">
            Every itinerary is managed end-to-end with enterprise-level precision, zero hidden charges, and continuous executive care.
          </p>
        </div>

        {/* 6 Grid Cards (01 to 06) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {corporatePerks.map((perk) => (
            <div
              key={perk.num}
              className="group glass-panel rounded-3xl p-8 border border-white/10 hover:border-sanchara-gold/50 transition-all shadow-xl hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between"
            >
              <div>
                {/* Number & Icon Header */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-3xl font-display font-bold text-sanchara-gold/60 group-hover:text-sanchara-gold transition-colors">
                    {perk.num}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 text-sanchara-gold flex items-center justify-center group-hover:scale-110 group-hover:bg-sanchara-gold group-hover:text-sanchara-dark transition-all">
                    {getIcon(perk.icon)}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-display font-bold text-white mb-2 group-hover:text-sanchara-gold transition-colors">
                  {perk.title}
                </h3>

                {/* Description from brochure */}
                <p className="text-sm text-gray-300 font-light leading-relaxed">
                  {perk.detail}
                </p>
              </div>

              {/* Tag / Badge */}
              <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                  {perk.badge}
                </span>
                <span className="w-2 h-2 rounded-full bg-sanchara-gold opacity-40 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>

        {/* Corporate Offsite Assurance Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-white/5 via-sanchara-gold/10 to-transparent border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-base sm:text-lg font-bold text-white font-display">
              Ready to take your offsite from spreadsheet stress to seamless memories?
            </h4>
            <p className="text-xs sm:text-sm text-gray-300 font-light">
              We provide formal GST invoices, vendor compliance contracts, and company code-of-conduct adherence.
            </p>
          </div>

          <button
            onClick={() => onOpenProposalModal()}
            className="px-6 py-3 rounded-xl bg-sanchara-gold hover:bg-amber-400 text-sanchara-dark font-bold text-xs uppercase tracking-wider shadow-glow-gold transition-all shrink-0 flex items-center gap-2"
          >
            <span>Plan an Offsite Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
