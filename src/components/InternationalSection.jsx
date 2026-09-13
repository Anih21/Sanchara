import React from 'react';
import { Globe, Plane, Sparkles, Building2, Palmtree, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { destinations } from '../data/destinations';

export default function InternationalSection({ onSelectDestination, onOpenProposalModal }) {
  const internationalPlaces = destinations.filter(d => d.region === "international");

  return (
    <section id="international" className="relative py-24 bg-sanchara-dark overflow-hidden border-t border-white/5">
      {/* Background visual ambience */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-amber-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header from Page 3 */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sanchara-gold/10 border border-sanchara-gold/30 text-sanchara-gold text-xs font-semibold uppercase tracking-[0.2em]">
            <Globe className="w-3.5 h-3.5" />
            <span>Beyond India</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            International <span className="font-serif italic font-normal text-sanchara-gold">Getaways</span>
          </h2>
          <p className="text-gray-300 font-light text-sm sm:text-base leading-relaxed">
            Take your corporate offsite to global horizons. Seamless visa facilitation, international flight group bookings, 5-star resort buyouts, and multilingual ground coordinators.
          </p>
        </div>

        {/* 2 Signature International Cards (Dubai & Thailand) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {internationalPlaces.map((place) => (
            <div
              key={place.id}
              className="group rounded-3xl overflow-hidden glass-panel border border-white/10 hover:border-sanchara-gold/50 transition-all shadow-2xl flex flex-col justify-between"
            >
              {/* Image Section with Header */}
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src={place.images[0]}
                  alt={place.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-sanchara-card via-black/40 to-black/20" />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="text-xs uppercase font-bold tracking-widest px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-sanchara-gold border border-sanchara-gold/40">
                    {place.state}
                  </span>
                  <span className="text-xs px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white">
                    {place.idealTeamSize}
                  </span>
                </div>

                <div className="absolute bottom-4 left-6 right-6">
                  <h3 className="text-3xl font-display font-bold text-white tracking-tight">
                    {place.name}
                  </h3>
                  <p className="text-xs text-sanchara-gold font-medium uppercase tracking-wider mt-0.5">
                    {place.subtitle}
                  </p>
                </div>
              </div>

              {/* Content Details */}
              <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-sm text-gray-300 font-light leading-relaxed mb-6">
                    {place.description}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-sanchara-gold" />
                      Corporate Inclusions:
                    </h4>
                    {place.teamHighlights.map((hl, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-sanchara-gold shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Trigger */}
                <div className="pt-6 border-t border-white/10 flex items-center justify-between gap-4">
                  <button
                    onClick={() => onSelectDestination(place)}
                    className="text-xs text-sanchara-gold font-bold uppercase tracking-wider hover:underline flex items-center gap-1"
                  >
                    <span>View Itinerary Pop-up</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onOpenProposalModal(place)}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sanchara-gold to-amber-600 hover:from-amber-400 hover:to-amber-500 text-sanchara-dark font-bold text-xs uppercase tracking-wider shadow-glow-gold transition-all"
                  >
                    Inquire for {place.name}
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Custom International Request Banner (Direct Quote from Page 3) */}
        <div className="glass-panel rounded-3xl p-8 border border-sanchara-gold/30 shadow-2xl relative overflow-hidden text-center max-w-4xl mx-auto">
          <div className="relative z-10 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-sanchara-gold">
              Worldwide Group Travel
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
              “Other international destinations are arranged on request”
            </h3>
            <p className="text-sm text-gray-300 font-light max-w-xl mx-auto leading-relaxed">
              Talk to us about where your team wants to go. From Singapore and Bali to Japan, Switzerland, or Turkey — we coordinate bespoke group visas, direct flights, and 5-star hospitality.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onOpenProposalModal({ name: "Custom International Destination", regionLabel: "International" })}
                className="px-8 py-3.5 rounded-xl bg-white text-sanchara-dark hover:bg-sanchara-gold font-bold text-xs uppercase tracking-wider shadow-lg transition-all"
              >
                Tell Us Your Dream Destination
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
