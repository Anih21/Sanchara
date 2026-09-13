import React, { useState, useMemo } from 'react';
import { 
  Calculator, Users, Calendar, Sparkles, CheckCircle2, ArrowRight, 
  Download, MessageSquare, Building2, Plane, ShieldCheck 
} from 'lucide-react';

export default function OffsiteCostEstimator({ onOpenProposalModal }) {
  const [teamSize, setTeamSize] = useState(35);
  const [duration, setDuration] = useState("3N/4D");
  const [tier, setTier] = useState("luxury");
  const [destinationType, setDestinationType] = useState("heritage");

  // Dynamic estimate calculator
  const estimate = useMemo(() => {
    let baseRatePerPaxPerDay = 7500; // Base INR per pax per day
    if (tier === "premium") baseRatePerPaxPerDay = 5500;
    if (tier === "ultra") baseRatePerPaxPerDay = 11500;

    let multiplier = 1;
    if (destinationType === "mountain") multiplier = 1.15;
    if (destinationType === "beach") multiplier = 1.1;
    if (destinationType === "international") multiplier = 2.4;

    const days = duration === "2N/3D" ? 3 : duration === "3N/4D" ? 4 : 5;
    const perPersonEstimated = Math.round((baseRatePerPaxPerDay * days * multiplier) / 500) * 500;
    const totalMin = perPersonEstimated * teamSize;
    const totalMax = Math.round(totalMin * 1.15 / 1000) * 1000;

    return {
      perPerson: perPersonEstimated.toLocaleString("en-IN"),
      totalRange: `₹${(totalMin / 100000).toFixed(1)}L – ₹${(totalMax / 100000).toFixed(1)}L`,
      days,
    };
  }, [teamSize, duration, tier, destinationType]);

  const handleSendToWhatsApp = () => {
    const text = `Hi Atharva & Shreyash, I configured an offsite estimate on Sanchara.in:\n- Team Size: ${teamSize} pax\n- Duration: ${duration}\n- Destination: ${destinationType.toUpperCase()}\n- Tier: ${tier.toUpperCase()}\n- Estimated Budget: ~${estimate.totalRange}\nPlease share a formal customized corporate quote.`;
    window.open(`https://wa.me/918237344369?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section id="estimator" className="relative py-24 bg-sanchara-dark overflow-hidden border-t border-white/5">
      {/* Visual background gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sanchara-gold/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sanchara-gold/10 border border-sanchara-gold/30 text-sanchara-gold text-xs font-semibold uppercase tracking-[0.2em]">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Corporate Planner</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            Offsite Budget & Itinerary <span className="font-serif italic font-normal text-sanchara-gold">Estimator</span>
          </h2>
          <p className="text-gray-300 font-light text-sm sm:text-base leading-relaxed">
            Tailor-made for HR leaders, CXOs, and event committees. Configure your team size and preferences for an instant realistic budget preview and transparent pricing.
          </p>
        </div>

        {/* Dual Panel Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
          
          {/* Left Panel: Configuration Controls (7 cols) */}
          <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl space-y-7">
            
            {/* 1. Team Size Slider */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs uppercase tracking-wider text-sanchara-gold font-bold flex items-center gap-2">
                  <Users className="w-4 h-4" /> 1. Team Size (Employees / Pax)
                </label>
                <span className="px-3 py-1 rounded-xl bg-sanchara-gold text-sanchara-dark font-display font-bold text-sm shadow-md">
                  {teamSize} People
                </span>
              </div>
              <input
                type="range"
                min="15"
                max="300"
                step="5"
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="w-full h-2 bg-sanchara-border rounded-lg appearance-none cursor-pointer accent-sanchara-gold"
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-2">
                <span>15 Pax (Leadership Core)</span>
                <span>75 Pax (Department)</span>
                <span>150 Pax (Business Unit)</span>
                <span>300+ (Company All-Hands)</span>
              </div>
            </div>

            {/* 2. Duration Selector */}
            <div>
              <label className="text-xs uppercase tracking-wider text-sanchara-gold font-bold flex items-center gap-2 mb-3">
                <Calendar className="w-4 h-4" /> 2. Trip Duration
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: "2N/3D", label: "2 Nights / 3 Days", desc: "Weekend Offsite" },
                  { id: "3N/4D", label: "3 Nights / 4 Days", desc: "Strategic Summit" },
                  { id: "4N/5D", label: "4 Nights / 5 Days", desc: "Incentive Retreat" },
                ].map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setDuration(d.id)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      duration === d.id
                        ? "bg-sanchara-gold/15 border-sanchara-gold text-white shadow-glow-gold"
                        : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10"
                    }`}
                  >
                    <div className="text-xs font-bold">{d.id}</div>
                    <div className="text-[10px] text-gray-400">{d.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Destination Vibe */}
            <div>
              <label className="text-xs uppercase tracking-wider text-sanchara-gold font-bold flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4" /> 3. Destination Setting
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: "heritage", label: "Royal Forts", sub: "Rajasthan / MP" },
                  { id: "beach", label: "Beaches & Sun", sub: "Goa / Andaman" },
                  { id: "mountain", label: "Mountain Peaks", sub: "Kashmir / Himachal" },
                  { id: "international", label: "International", sub: "Dubai / Thailand" },
                ].map((vibe) => (
                  <button
                    key={vibe.id}
                    onClick={() => setDestinationType(vibe.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      destinationType === vibe.id
                        ? "bg-sanchara-gold text-sanchara-dark font-bold border-sanchara-gold"
                        : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10"
                    }`}
                  >
                    <div className="text-xs font-semibold truncate">{vibe.label}</div>
                    <div className="text-[10px] opacity-80 truncate">{vibe.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Accommodation Tier */}
            <div>
              <label className="text-xs uppercase tracking-wider text-sanchara-gold font-bold flex items-center gap-2 mb-3">
                <Building2 className="w-4 h-4" /> 4. Hospitality Grade
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: "premium", label: "Premium 4-Star", desc: "Corporate standard" },
                  { id: "luxury", label: "Luxury 5-Star", desc: "Taj / Oberoi / Marriott" },
                  { id: "ultra", label: "Palace / Villa", desc: "Exclusive private buyout" },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTier(t.id)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      tier === t.id
                        ? "bg-sanchara-gold/15 border-sanchara-gold text-white shadow-glow-gold"
                        : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10"
                    }`}
                  >
                    <div className="text-xs font-bold">{t.label}</div>
                    <div className="text-[10px] text-gray-400">{t.desc}</div>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Panel: Estimated Breakdown & Instant Actions (5 cols) */}
          <div className="lg:col-span-5 rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-[#18202F] to-sanchara-card border border-sanchara-gold/30 shadow-2xl flex flex-col justify-between">
            
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs uppercase tracking-wider font-bold text-gray-400">
                  Estimated Trip Investment
                </span>
                <span className="text-[11px] text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20 font-medium">
                  Transparent Quote
                </span>
              </div>

              {/* Estimated figures */}
              <div className="space-y-1">
                <div className="text-3xl sm:text-4xl font-display font-bold text-sanchara-gold">
                  {estimate.totalRange}
                </div>
                <p className="text-xs text-gray-300">
                  Total estimated for <strong className="text-white font-bold">{teamSize} team members</strong> ({duration})
                </p>
                <p className="text-[11px] text-gray-400">
                  Approximately <span className="text-white font-semibold">₹{estimate.perPerson}</span> per person all-inclusive.
                </p>
              </div>

              {/* What this estimate includes */}
              <div className="space-y-2.5 pt-2">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-sanchara-gold" />
                  What is included in this quote:
                </h4>
                {[
                  "Coordinated flight/train bookings & luxury road transfers",
                  `${tier === 'premium' ? '4-Star' : tier === 'luxury' ? '5-Star' : 'Heritage Palace'} hotel accommodation & buffet meals`,
                  "Air-conditioned conference hall with audio-visual equipment",
                  "Curated team-building outdoor activity & guide on ground",
                  "Gala celebratory dinner with acoustic live music/DJ",
                  "Single point-of-contact 24/7 dedicated concierge"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-gray-300 font-light">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sanchara-gold shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-8 space-y-3">
              <button
                onClick={() => onOpenProposalModal({
                  name: `${destinationType.toUpperCase()} Offsite (${duration})`,
                  idealTeamSize: `${teamSize} People`,
                  category: destinationType
                })}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-sanchara-gold via-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-sanchara-dark font-bold text-xs uppercase tracking-wider shadow-glow-gold flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                <span>Request Detailed Corporate PDF Proposal</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleSendToWhatsApp}
                className="w-full py-3 rounded-xl border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10 text-xs font-semibold flex items-center justify-center gap-2 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Share this Estimate via WhatsApp</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
