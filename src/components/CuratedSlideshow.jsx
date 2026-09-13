import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronLeft, ChevronRight, Sparkles, MapPin, Users, Calendar, 
  ArrowRight, ShieldCheck, Heart, Plane, CheckCircle2 
} from 'lucide-react';
import { destinations } from '../data/destinations';

export default function CuratedSlideshow({ onSelectDestination }) {
  // Curate famous destinations from brochure
  const famousDestinations = destinations.filter(d => 
    ["varanasi", "rajasthan-circuit", "kashmir", "goa", "kerala", "ladakh", "andaman-nicobar", "meghalaya-shillong"].includes(d.id)
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const filteredPlaces = categoryFilter === "all" 
    ? famousDestinations 
    : famousDestinations.filter(d => d.category.toLowerCase().includes(categoryFilter.toLowerCase()));

  useEffect(() => {
    if (!isAutoPlaying || filteredPlaces.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredPlaces.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, filteredPlaces.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredPlaces.length) % filteredPlaces.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredPlaces.length);
  };

  const currentItem = filteredPlaces[currentIndex] || famousDestinations[0];

  return (
    <section id="slideshow" className="relative py-24 bg-sanchara-card overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-sanchara-gold/5 blur-[140px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-sanchara-gold text-xs font-semibold uppercase tracking-[0.2em] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Signature Corporate Destinations</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
              Famous Places in <span className="font-serif italic font-normal text-sanchara-gold">India</span>
            </h2>
            <p className="text-gray-300 font-light mt-2 max-w-2xl text-sm sm:text-base">
              Slide through our most requested corporate offsite hotspots. Designed for executive team alignment, annual milestone trips, and unforgettable team celebrations.
            </p>
          </div>

          {/* Quick theme category tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {[
              { id: "all", label: "All Famous Places" },
              { id: "heritage", label: "Heritage & Forts" },
              { id: "mountains", label: "Mountain Escapes" },
              { id: "beaches", label: "Beaches & Islands" },
              { id: "spiritual", label: "Spiritual Ghats" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setCategoryFilter(tab.id); setCurrentIndex(0); }}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                  categoryFilter === tab.id
                    ? "bg-sanchara-gold text-sanchara-dark font-bold shadow-glow-gold"
                    : "bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Showcase Slideshow Container */}
        <div 
          className="relative rounded-3xl overflow-hidden glass-panel border border-sanchara-gold/25 shadow-2xl transition-all duration-500"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
          onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            touchEndX.current = e.changedTouches[0].clientX;
            if (touchStartX.current - touchEndX.current > 50) handleNext();
            if (touchEndX.current - touchStartX.current > 50) handlePrev();
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px]">
            
            {/* Left Image Area with Multi-Photo indicator (7 cols) */}
            <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[420px] lg:min-h-full overflow-hidden">
              <img
                key={currentItem.id}
                src={currentItem.images[0]}
                alt={currentItem.name}
                className="w-full h-full object-cover object-center transition-all duration-700 scale-100 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

              {/* Floating badges on photo */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <span className="text-xs uppercase tracking-wider font-bold px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-sanchara-gold border border-sanchara-gold/40 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {currentItem.regionLabel}
                </span>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/20">
                  {currentItem.category}
                </span>
              </div>

              {/* Mini thumbnails selector at bottom of image */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
                  <span className="text-[11px] text-gray-300">
                    Showing <span className="text-sanchara-gold font-bold">{currentIndex + 1}</span> of {filteredPlaces.length}
                  </span>
                </div>
                
                {/* Navigation arrows */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrev}
                    aria-label="Previous destination"
                    className="p-2.5 rounded-full bg-black/60 hover:bg-sanchara-gold hover:text-sanchara-dark text-white backdrop-blur-md border border-white/20 transition-all active:scale-95"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNext}
                    aria-label="Next destination"
                    className="p-2.5 rounded-full bg-black/60 hover:bg-sanchara-gold hover:text-sanchara-dark text-white backdrop-blur-md border border-white/20 transition-all active:scale-95"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Information Area (5 cols) */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-b from-sanchara-card to-sanchara-dark">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs uppercase tracking-widest text-sanchara-gold font-bold">
                    {currentItem.state}
                  </span>
                  <span className="text-xs text-gray-300 bg-white/5 px-2.5 py-1 rounded-lg border border-white/10 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-sanchara-gold" />
                    {currentItem.idealTeamSize}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-1">
                  {currentItem.name}
                </h3>
                <p className="text-xs text-sanchara-gold font-medium mb-3">
                  {currentItem.subtitle}
                </p>

                <p className="text-sm text-gray-300 leading-relaxed font-light mb-6">
                  {currentItem.description}
                </p>

                {/* Team building highlights */}
                <div className="space-y-2.5 mb-6">
                  <h4 className="text-xs font-bold text-gray-200 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-sanchara-gold" />
                    Why Teams Love This Destination:
                  </h4>
                  {currentItem.teamHighlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-sanchara-gold shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* Logistics Badges */}
                <div className="grid grid-cols-2 gap-2 text-[11px] text-gray-300 pt-3 border-t border-white/10">
                  <div className="bg-white/5 p-2 rounded-lg">
                    <span className="text-gray-400 block text-[10px]">Best Offsite Season:</span>
                    <span className="font-semibold text-white">{currentItem.bestSeason}</span>
                  </div>
                  <div className="bg-white/5 p-2 rounded-lg">
                    <span className="text-gray-400 block text-[10px]">Airport Connectivity:</span>
                    <span className="font-semibold text-white truncate block">{currentItem.nearestAirport.split(',')[0]}</span>
                  </div>
                </div>
              </div>

              {/* Action Button: Open Pop-Up Modal */}
              <div className="pt-6 mt-4 border-t border-white/10">
                <button
                  onClick={() => onSelectDestination(currentItem)}
                  className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-sanchara-gold via-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-sanchara-dark font-bold text-xs uppercase tracking-wider shadow-glow-gold hover:shadow-glow-gold-lg flex items-center justify-center gap-2 transition-all active:scale-95"
                >
                  <span>Open Full Details & 3-Day Itinerary Pop-Up</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>

          {/* Bottom Slide Dots Indicator */}
          <div className="flex items-center justify-center gap-2 py-3 bg-black/40 border-t border-white/5">
            {filteredPlaces.map((place, idx) => (
              <button
                key={place.id}
                onClick={() => setCurrentIndex(idx)}
                className={`transition-all rounded-full ${
                  idx === currentIndex 
                    ? "w-8 h-2 bg-sanchara-gold shadow-glow-gold" 
                    : "w-2 h-2 bg-white/20 hover:bg-white/40"
                }`}
                aria-label={`Jump to slide ${place.name}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
