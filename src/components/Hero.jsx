import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, MapPin, Users, Calendar, ShieldCheck, Compass, Play, Pause } from 'lucide-react';

const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1920&q=85",
    caption: "Varanasi Ghats & Ganga Aarti",
    location: "Uttar Pradesh",
    theme: "Spiritual Renewal & Leadership Clarity",
    tagline: "As featured on our signature corporate brochure"
  },
  {
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1920&q=85",
    caption: "Udaipur & Royal Forts of Rajasthan",
    location: "Rajasthan Circuit",
    theme: "Royal Palaces, Grand Galas & Executive Summits",
    tagline: "Inspire your teams with majestic heritage"
  },
  {
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1920&q=85",
    caption: "Alleppey Backwaters & Houseboat Flotillas",
    location: "Kerala",
    theme: "Mindful Strategy & Tropical Well-being",
    tagline: "Unplug, bond and recharge in nature's calm"
  },
  {
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1920&q=85",
    caption: "Dubai Marina & Desert Luxury Safaris",
    location: "United Arab Emirates",
    theme: "Global Mega Offsites & High Performer Incentives",
    tagline: "World-class corporate conventions beyond borders"
  }
];

export const heroStats = [
  { label: "Group Scalability", value: "15 – 500+", sub: "Seamless execution" },
  { label: "Transparent Pricing", value: "100%", sub: "Zero hidden charges" },
  { label: "On-Ground Concierge", value: "24 / 7", sub: "Single point of contact" },
  { label: "Handcrafted Itineraries", value: "Bespoke", sub: "Tailored for corporate goals" }
];

export default function Hero({ onOpenProposalModal, onFilterSearch }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Quick form search states
  const [selectedVibe, setSelectedVibe] = useState("all");
  const [selectedSize, setSelectedSize] = useState("25-50");
  const [selectedRegion, setSelectedRegion] = useState("all");

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleQuickSearch = (e) => {
    e.preventDefault();
    if (onFilterSearch) {
      onFilterSearch({ vibe: selectedVibe, size: selectedSize, region: selectedRegion });
    }
    const target = document.getElementById('india-map');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-28 pb-12 overflow-hidden">
      {/* Background Slideshow with Smooth Crossfade */}
      <div className="absolute inset-0 z-0">
        {heroSlides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? "opacity-100 scale-105" : "opacity-0 scale-100"
            }`}
            style={{ transition: 'opacity 1.2s ease-in-out, transform 8s ease' }}
          >
            <img
              src={slide.image}
              alt={slide.caption}
              className="w-full h-full object-cover object-center brightness-75 contrast-110"
            />
          </div>
        ))}
        {/* Editorial Vignette & Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-sanchara-dark via-sanchara-dark/60 to-black/70" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/30 to-black/80 pointer-events-none" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-12">
        <div className="max-w-3xl space-y-6">
          
          {/* Eyebrow / Tagline from Brochure */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-panel border border-sanchara-gold/40 text-sanchara-gold text-xs tracking-[0.2em] uppercase font-semibold">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Explore • Experience • Remember</span>
          </div>

          {/* Main Headline from Brochure Page 1 */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-bold text-white tracking-tight leading-[1.08]">
            Journeys built for <br />
            <span className="font-serif italic font-normal text-sanchara-gold bg-gradient-to-r from-sanchara-gold via-amber-300 to-amber-500 bg-clip-text text-transparent">
              your whole team.
            </span>
          </h1>

          {/* Subtitle from Brochure Page 1 */}
          <p className="text-lg sm:text-xl text-gray-200 font-light leading-relaxed max-w-2xl">
            From a 15-person leadership offsite to a company-wide incentive trip — we handle transport, 5-star stays, local guides and every detail on the ground, across India and abroad.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => onOpenProposalModal()}
              className="px-7 py-4 rounded-xl bg-gradient-to-r from-sanchara-gold via-amber-500 to-sanchara-gold-dark text-sanchara-dark font-bold text-sm tracking-wider uppercase shadow-glow-gold hover:shadow-glow-gold-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <span>Get Custom Offsite Proposal</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#india-map"
              className="px-6 py-4 rounded-xl glass-panel text-white hover:text-sanchara-gold hover:border-sanchara-gold/50 transition-all font-semibold text-sm tracking-wider uppercase flex items-center gap-2"
            >
              <Compass className="w-4 h-4 text-sanchara-gold" />
              <span>Explore India Map</span>
            </a>
          </div>

          {/* Slide indicator & Active Venue Tag */}
          <div className="flex items-center gap-4 pt-4 text-xs text-gray-300">
            <div className="flex items-center gap-1.5">
              {heroSlides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === currentSlide ? "w-8 bg-sanchara-gold shadow-glow-gold" : "w-2 bg-white/30"
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-gray-300"
              title={isPlaying ? "Pause auto-slide" : "Resume auto-slide"}
            >
              {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            </button>

            <span className="text-gray-400">|</span>
            <div className="flex items-center gap-1.5 text-sanchara-gold">
              <MapPin className="w-3.5 h-3.5" />
              <span className="font-medium text-white">{heroSlides[currentSlide].caption}</span>
              <span className="text-gray-400 hidden sm:inline">({heroSlides[currentSlide].location})</span>
            </div>
          </div>

        </div>
      </div>

      {/* Interactive Quick Offsite Planner Bar (Corporate Utility Widget) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-4">
        <form 
          onSubmit={handleQuickSearch}
          className="glass-panel rounded-2xl p-4 sm:p-5 border border-sanchara-gold/25 shadow-2xl backdrop-blur-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center"
        >
          {/* Region / Geography */}
          <div className="space-y-1">
            <label className="text-[11px] uppercase tracking-wider text-sanchara-gold font-semibold flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> Destination Region
            </label>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full bg-sanchara-dark/90 text-white rounded-lg border border-white/10 px-3 py-2.5 text-sm focus:outline-none focus:border-sanchara-gold"
            >
              <option value="all">Entire India & International</option>
              <option value="north">North India (Kashmir, Ladakh, Hills)</option>
              <option value="west">West India (Rajasthan, Gujarat)</option>
              <option value="south">South India (Goa, Kerala, Coorg)</option>
              <option value="east">East India (Varanasi, Konark)</option>
              <option value="northeast">Northeast (Meghalaya, Assam)</option>
              <option value="islands">Islands (Andaman & Nicobar)</option>
              <option value="international">Beyond India (Dubai, Thailand)</option>
            </select>
          </div>

          {/* Travel Theme */}
          <div className="space-y-1">
            <label className="text-[11px] uppercase tracking-wider text-sanchara-gold font-semibold flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" /> Offsite Experience
            </label>
            <select
              value={selectedVibe}
              onChange={(e) => setSelectedVibe(e.target.value)}
              className="w-full bg-sanchara-dark/90 text-white rounded-lg border border-white/10 px-3 py-2.5 text-sm focus:outline-none focus:border-sanchara-gold"
            >
              <option value="all">All Experiences</option>
              <option value="Mountains & Valleys">Mountains & Valleys</option>
              <option value="Beaches & Islands">Beaches & Islands</option>
              <option value="Heritage & Culture">Heritage & Culture</option>
              <option value="Wildlife & Nature">Wildlife & Nature</option>
              <option value="Spiritual Journeys">Spiritual Journeys</option>
            </select>
          </div>

          {/* Group Size */}
          <div className="space-y-1">
            <label className="text-[11px] uppercase tracking-wider text-sanchara-gold font-semibold flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" /> Team Size
            </label>
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="w-full bg-sanchara-dark/90 text-white rounded-lg border border-white/10 px-3 py-2.5 text-sm focus:outline-none focus:border-sanchara-gold"
            >
              <option value="15-25">15 – 25 pax (Leadership Retreat)</option>
              <option value="25-50">25 – 50 pax (Department Offsite)</option>
              <option value="50-100">50 – 100 pax (Annual Strategy Summit)</option>
              <option value="100-500+">100 – 500+ pax (Company-wide Incentive)</option>
            </select>
          </div>

          {/* Submit Search button */}
          <div className="pt-2 sm:pt-0">
            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-sanchara-gold to-amber-600 hover:from-amber-400 hover:to-amber-500 text-sanchara-dark font-bold text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all"
            >
              <span>Explore Matching Venues</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Corporate Trust Badges Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-4 border-t border-white/10">
          {heroStats.map((stat, i) => (
            <div key={i} className="flex flex-col">
              <span className="text-xl sm:text-2xl font-display font-bold text-sanchara-gold">
                {stat.value}
              </span>
              <span className="text-xs font-semibold text-white tracking-wide">
                {stat.label}
              </span>
              <span className="text-[11px] text-gray-400">
                {stat.sub}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
