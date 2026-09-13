import React, { useState } from 'react';
import { 
  X, MapPin, Users, Calendar, Plane, Sparkles, CheckCircle2, 
  ArrowRight, ShieldCheck, Clock, MessageSquare, Phone, ChevronLeft, ChevronRight 
} from 'lucide-react';

export default function DestinationModal({ destination, onClose, onOpenProposalModal }) {
  if (!destination) return null;

  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  const handleProposalClick = () => {
    onClose();
    if (onOpenProposalModal) {
      onOpenProposalModal(destination);
    }
  };

  const founderWhatsAppUrl = `https://wa.me/918237344369?text=${encodeURIComponent(
    `Hello Atharva & Shreyash, we are interested in planning a corporate offsite to ${destination.name} with Sanchara Travels. Please share availability and customized packages.`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Click outside backdrop */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Content Box */}
      <div className="relative z-10 w-full max-w-4xl bg-sanchara-dark border border-sanchara-gold/30 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Header Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-sanchara-card/90 backdrop-blur-md border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-sanchara-gold animate-pulse" />
            <span className="text-xs uppercase tracking-widest text-sanchara-gold font-bold">
              {destination.regionLabel} • {destination.state}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
          
          {/* Hero Section of Modal with Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
              <img
                src={destination.images[activePhotoIdx] || destination.images[0]}
                alt={destination.name}
                className="w-full h-full object-cover transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

              {/* Prev / Next controls for photo gallery */}
              {destination.images.length > 1 && (
                <>
                  <button
                    onClick={() => setActivePhotoIdx((prev) => (prev - 1 + destination.images.length) % destination.images.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-sanchara-gold hover:text-sanchara-dark text-white backdrop-blur-sm transition-all"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setActivePhotoIdx((prev) => (prev + 1) % destination.images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-sanchara-gold hover:text-sanchara-dark text-white backdrop-blur-sm transition-all"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Image info tag */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                <span className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10">
                  {destination.tagline}
                </span>
                <span className="bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 text-sanchara-gold font-bold">
                  Photo {activePhotoIdx + 1} of {destination.images.length}
                </span>
              </div>
            </div>

            {/* Thumbnail Selectors */}
            {destination.images.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {destination.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActivePhotoIdx(idx)}
                    className={`relative w-20 h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                      idx === activePhotoIdx ? "border-sanchara-gold scale-105" : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Destination Header Title & Subtitle */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs uppercase font-bold px-3 py-1 rounded-full bg-sanchara-gold/15 text-sanchara-gold border border-sanchara-gold/30">
                {destination.category}
              </span>
              <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-gray-200">
                Corporate Vibe: {destination.corporateVibe}
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
              {destination.name}
            </h2>
            <p className="text-sm text-sanchara-gold font-medium mt-1">
              {destination.subtitle}
            </p>
            <p className="text-sm sm:text-base text-gray-300 font-light leading-relaxed mt-3">
              {destination.description}
            </p>
          </div>

          {/* Key Offsite Logistics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-white/5 border border-white/10">
            <div className="space-y-1">
              <span className="text-[11px] text-gray-400 uppercase tracking-wider block">Ideal Team Size</span>
              <div className="text-sm font-bold text-white flex items-center gap-1.5">
                <Users className="w-4 h-4 text-sanchara-gold" />
                <span>{destination.idealTeamSize}</span>
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-[11px] text-gray-400 uppercase tracking-wider block">Best Season</span>
              <div className="text-sm font-bold text-white flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-sanchara-gold" />
                <span>{destination.bestSeason}</span>
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-[11px] text-gray-400 uppercase tracking-wider block">Nearest Airport</span>
              <div className="text-sm font-bold text-white flex items-center gap-1.5 truncate">
                <Plane className="w-4 h-4 text-sanchara-gold shrink-0" />
                <span className="truncate">{destination.nearestAirport}</span>
              </div>
            </div>
          </div>

          {/* Why Teams Love It / Highlights */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-white font-display flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-sanchara-gold" />
              Signature Corporate Experiences in {destination.name}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {destination.teamHighlights.map((highlight, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-sanchara-card border border-white/10 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sanchara-gold shrink-0 mt-0.5" />
                  <span className="text-xs text-gray-300 leading-relaxed font-light">{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sample 3-Day Itinerary Timeline */}
          {destination.sampleItinerary && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white font-display flex items-center gap-2">
                  <Clock className="w-4 h-4 text-sanchara-gold" />
                  Sample Corporate Offsite Itinerary
                </h3>
                <span className="text-[11px] text-sanchara-gold bg-sanchara-gold/10 px-2.5 py-0.5 rounded-full">
                  Fully Customizable
                </span>
              </div>

              <div className="space-y-3 relative before:absolute before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-sanchara-gold/30">
                {destination.sampleItinerary.map((item, idx) => (
                  <div key={idx} className="relative pl-10">
                    {/* Timeline bullet */}
                    <div className="absolute left-2.5 top-1.5 w-3 h-3 rounded-full bg-sanchara-gold -translate-x-1/2 border-2 border-sanchara-dark shadow-glow-gold" />
                    
                    <div className="p-4 rounded-xl bg-sanchara-card border border-white/10">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-sanchara-gold uppercase">
                          {item.day}:
                        </span>
                        <span className="text-sm font-semibold text-white">
                          {item.title}
                        </span>
                      </div>
                      <p className="text-xs text-gray-300 font-light leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* What Sanchara Handles for this Trip (From Brochure) */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-sanchara-gold/10 to-transparent border border-sanchara-gold/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-sanchara-gold shrink-0" />
              <div className="text-xs text-gray-300">
                <strong className="text-white block font-semibold">Included in Sanchara Offsite:</strong>
                Flights/trains coordination, vetted 5-star hotel buyout, dedicated tour guide, and 24/7 on-ground executive manager.
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="sticky bottom-0 z-20 flex flex-col sm:flex-row items-center justify-between gap-3 px-6 py-4 bg-sanchara-card/95 backdrop-blur-md border-t border-white/10">
          <div className="text-xs text-gray-400 hidden sm:block">
            Want to speak with Atharva or Shreyash directly?
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <a
              href={founderWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10 text-xs font-semibold flex items-center justify-center gap-2 transition-colors shrink-0"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Founder</span>
            </a>

            <button
              onClick={handleProposalClick}
              className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-gradient-to-r from-sanchara-gold to-amber-600 hover:from-amber-400 hover:to-amber-500 text-sanchara-dark font-bold text-xs uppercase tracking-wider shadow-glow-gold flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <span>Get Custom Quote for {destination.name}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
