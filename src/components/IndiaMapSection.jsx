import React, { useState, useMemo } from 'react';
import { 
  MapPin, Compass, Sparkles, Navigation, Layers, ChevronRight, 
  Mountain, Palmtree, Landmark, Trees, Eye, CheckCircle2, ArrowUpRight, Search, Route
} from 'lucide-react';
import { destinations, regions, destinationCategories } from '../data/destinations';

export default function IndiaMapSection({ onSelectDestination, externalFilter }) {
  const [activeRegion, setActiveRegion] = useState(externalFilter?.region || "all");
  const [activeCategory, setActiveCategory] = useState(externalFilter?.vibe || "all");
  const [activeCircuit, setActiveCircuit] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredPin, setHoveredPin] = useState(null);
  const [mapMode, setMapMode] = useState("regional"); // 'regional' | 'thematic' | 'circuits'

  // Pre-defined signature corporate circuits from the brochure
  const circuits = [
    {
      id: "rajasthan",
      name: "Rajasthan Royal Circuit",
      route: "Jaipur → Jodhpur → Jaisalmer → Udaipur",
      tagline: "Forts, Palaces & Desert Galas",
      destIds: ["rajasthan-circuit"],
      color: "#F59E0B"
    },
    {
      id: "himalayan",
      name: "Himalayan Leadership Trail",
      route: "Kashmir → Ladakh → Rishikesh",
      tagline: "High-Altitude Resilience & Mindfulness",
      destIds: ["kashmir", "ladakh", "rishikesh"],
      color: "#3B82F6"
    },
    {
      id: "coastal",
      name: "Coastal & Tropical Offsites",
      route: "Goa → Kerala Backwaters → Andaman",
      tagline: "Beachfront Conventions & Yacht Retreats",
      destIds: ["goa", "kerala", "andaman-nicobar"],
      color: "#06B6D4"
    },
    {
      id: "spiritual",
      name: "Sacred Rivers & Heritage Corridor",
      route: "Varanasi → Agra → Amritsar",
      tagline: "Cultural Depth & Transcendental Offsites",
      destIds: ["varanasi", "agra", "amritsar"],
      color: "#10B981"
    }
  ];

  // Filtered destinations list
  const filteredDestinations = useMemo(() => {
    return destinations.filter((dest) => {
      // Exclude international from the India Map unless selected
      if (activeRegion !== "international" && dest.region === "international" && activeRegion !== "all") {
        return false;
      }
      const matchesRegion = activeRegion === "all" || dest.region === activeRegion;
      const matchesCategory = activeCategory === "all" || dest.category === activeCategory;
      const matchesSearch = !searchQuery || 
        dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.state.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCircuit = !activeCircuit || 
        circuits.find(c => c.id === activeCircuit)?.destIds.includes(dest.id);

      return matchesRegion && matchesCategory && matchesSearch && matchesCircuit;
    });
  }, [activeRegion, activeCategory, searchQuery, activeCircuit]);

  const handleCircuitToggle = (circuitId) => {
    if (activeCircuit === circuitId) {
      setActiveCircuit(null);
    } else {
      setActiveCircuit(circuitId);
      setActiveRegion("all");
    }
  };

  const getCategoryIcon = (catName) => {
    switch(catName) {
      case "Mountains & Valleys": return <Mountain className="w-3.5 h-3.5" />;
      case "Beaches & Islands": return <Palmtree className="w-3.5 h-3.5" />;
      case "Heritage & Culture": return <Landmark className="w-3.5 h-3.5" />;
      case "Wildlife & Nature": return <Trees className="w-3.5 h-3.5" />;
      case "Spiritual Journeys": return <Sparkles className="w-3.5 h-3.5" />;
      default: return <Compass className="w-3.5 h-3.5" />;
    }
  };

  return (
    <section id="india-map" className="relative py-24 bg-sanchara-dark overflow-hidden border-t border-b border-white/5">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-amber-500/5 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header based on Page 2 */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sanchara-gold/10 border border-sanchara-gold/30 text-sanchara-gold text-xs font-semibold uppercase tracking-[0.2em] mb-3">
              <Navigation className="w-3.5 h-3.5" />
              <span>Explore Incredible India</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
              Interactive Map of <span className="font-serif italic font-normal text-sanchara-gold">India</span>
            </h2>
            <p className="text-gray-300 font-light mt-2 max-w-2xl text-sm sm:text-base">
              From Mountains to Beaches, Deserts to Heritage — India has it all! Click any regional zone, corporate circuit, or map pin to inspect offsite amenities and detailed itineraries.
            </p>
          </div>

          {/* Map View Mode Switcher */}
          <div className="flex items-center p-1 rounded-xl bg-white/5 border border-white/10 text-xs font-medium self-start md:self-auto">
            <button
              onClick={() => { setMapMode("regional"); setActiveCircuit(null); }}
              className={`px-3 py-2 rounded-lg transition-all ${
                mapMode === "regional" ? "bg-sanchara-gold text-sanchara-dark font-bold shadow-md" : "text-gray-400 hover:text-white"
              }`}
            >
              Regional Zones
            </button>
            <button
              onClick={() => { setMapMode("thematic"); setActiveCircuit(null); }}
              className={`px-3 py-2 rounded-lg transition-all ${
                mapMode === "thematic" ? "bg-sanchara-gold text-sanchara-dark font-bold shadow-md" : "text-gray-400 hover:text-white"
              }`}
            >
              Thematic Experiences
            </button>
            <button
              onClick={() => setMapMode("circuits")}
              className={`px-3 py-2 rounded-lg transition-all ${
                mapMode === "circuits" ? "bg-sanchara-gold text-sanchara-dark font-bold shadow-md" : "text-gray-400 hover:text-white"
              }`}
            >
              Corporate Circuits
            </button>
          </div>
        </div>

        {/* Filter Controls Row */}
        <div className="glass-panel rounded-2xl p-4 mb-8 border border-white/10 shadow-lg">
          
          {/* Conditional Filters based on selected View Mode */}
          {mapMode === "regional" && (
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              <span className="text-xs uppercase tracking-wider text-sanchara-gold font-bold whitespace-nowrap mr-2 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" /> Regions:
              </span>
              {regions.map((reg) => (
                <button
                  key={reg.id}
                  onClick={() => setActiveRegion(reg.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs whitespace-nowrap transition-all flex items-center gap-2 ${
                    activeRegion === reg.id
                      ? "bg-white text-sanchara-dark font-bold shadow-glow-gold"
                      : "bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10"
                  }`}
                >
                  {reg.color && <span className="w-2 h-2 rounded-full" style={{ backgroundColor: reg.color }} />}
                  <span>{reg.label}</span>
                </button>
              ))}
            </div>
          )}

          {mapMode === "thematic" && (
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              <span className="text-xs uppercase tracking-wider text-sanchara-gold font-bold whitespace-nowrap mr-2 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" /> Themes:
              </span>
              {destinationCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs whitespace-nowrap transition-all flex items-center gap-2 ${
                    activeCategory === cat.id
                      ? "bg-sanchara-gold text-sanchara-dark font-bold shadow-glow-gold"
                      : "bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10"
                  }`}
                >
                  {getCategoryIcon(cat.label)}
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
          )}

          {mapMode === "circuits" && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
              <span className="text-xs uppercase tracking-wider text-sanchara-gold font-bold whitespace-nowrap mr-2 flex items-center gap-1.5">
                <Route className="w-3.5 h-3.5" /> Signature Circuits:
              </span>
              {circuits.map((circ) => (
                <button
                  key={circ.id}
                  onClick={() => handleCircuitToggle(circ.id)}
                  className={`px-4 py-2 rounded-xl text-xs whitespace-nowrap transition-all text-left border ${
                    activeCircuit === circ.id
                      ? "bg-sanchara-gold text-sanchara-dark font-bold border-sanchara-gold shadow-glow-gold"
                      : "bg-white/5 text-gray-300 hover:bg-white/10 border-white/10"
                  }`}
                >
                  <div className="font-semibold">{circ.name}</div>
                  <div className="text-[10px] opacity-80">{circ.route}</div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Dual Layout: Interactive Map Canvas + Interactive Destination Drawer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Scalable Interactive Vector SVG India Map (7 cols) */}
          <div className="lg:col-span-7 glass-panel rounded-3xl p-4 sm:p-6 border border-sanchara-gold/20 shadow-2xl relative">
            
            {/* Map Header Status & Stats */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
                  Interactive Vector Map
                </span>
              </div>
              <span className="text-xs text-sanchara-gold bg-sanchara-gold/10 px-3 py-1 rounded-full border border-sanchara-gold/20 font-medium">
                {filteredDestinations.length} Active Hotspots
              </span>
            </div>

            {/* SVG Interactive Map Container */}
            <div className="relative aspect-[4/5] sm:aspect-[1/1] w-full max-w-xl mx-auto flex items-center justify-center bg-gradient-to-b from-[#101622] via-[#0b0f17] to-[#0d121c] rounded-2xl p-4 border border-white/5 overflow-hidden">
              
              {/* Compass Rose in Corner */}
              <div className="absolute top-6 left-6 pointer-events-none opacity-40">
                <svg width="48" height="48" viewBox="0 0 100 100" fill="none">
                  <circle cx="50" cy="50" r="45" stroke="#D4A373" strokeWidth="1" strokeDasharray="3 3"/>
                  <polygon points="50,12 55,50 45,50" fill="#D4A373"/>
                  <polygon points="50,88 55,50 45,50" fill="#718096"/>
                  <polygon points="88,50 50,55 50,45" fill="#718096"/>
                  <polygon points="12,50 50,55 50,45" fill="#718096"/>
                  <text x="50" y="9" fill="#D4A373" fontSize="10" textAnchor="middle" fontWeight="bold">N</text>
                  <text x="50" y="98" fill="#718096" fontSize="10" textAnchor="middle">S</text>
                  <text x="96" y="53" fill="#718096" fontSize="10" textAnchor="middle">E</text>
                  <text x="5" y="53" fill="#718096" fontSize="10" textAnchor="middle">W</text>
                </svg>
              </div>

              {/* High-Accuracy Vector Outline of India with Regional Paths */}
              <svg 
                viewBox="0 0 800 950" 
                className="w-full h-full filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)] select-none"
              >
                <defs>
                  {/* Subtle terrain gradients */}
                  <linearGradient id="mapGradientNorth" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1E293B" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#0F172A" stopOpacity="0.7" />
                  </linearGradient>
                  <linearGradient id="mapGradientPeninsula" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#1C2433" />
                    <stop offset="100%" stopColor="#0F1522" />
                  </linearGradient>
                  {/* Pin Glow filter */}
                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Simplified Accurate Contours for India Subcontinent */}
                {/* 1. Northern Himalayan Arch (J&K, Ladakh, Himachal, Uttarakhand) */}
                <path
                  d="M 280,70 Q 320,30 360,50 Q 420,50 440,90 Q 460,130 430,160 Q 450,210 470,230 L 410,250 L 320,240 Q 250,210 260,150 Q 250,110 280,70 Z"
                  className={`transition-all duration-300 ${activeRegion === 'north' ? 'fill-blue-900/50 stroke-blue-400 stroke-2' : 'fill-[#172033]/80 stroke-sanchara-gold/25'}`}
                  strokeWidth="1.5"
                />

                {/* 2. Western Desert & Gujarat (Rajasthan, Gujarat) */}
                <path
                  d="M 260,220 L 330,240 L 320,380 L 270,440 Q 210,450 170,430 Q 140,480 190,520 Q 240,530 250,470 L 300,480 L 290,560 Q 230,580 220,540 L 190,470 Q 160,390 200,320 L 260,220 Z"
                  className={`transition-all duration-300 ${activeRegion === 'west' ? 'fill-amber-900/50 stroke-amber-400 stroke-2' : 'fill-[#192233]/70 stroke-sanchara-gold/25'}`}
                  strokeWidth="1.5"
                />

                {/* 3. Central Heartland (Madhya Pradesh & Chhattisgarh) */}
                <path
                  d="M 330,240 L 440,240 L 510,320 L 510,460 L 440,540 L 350,540 L 320,440 L 330,300 Z"
                  className={`transition-all duration-300 ${activeRegion === 'central' ? 'fill-red-900/50 stroke-red-400 stroke-2' : 'fill-[#151D2C]/70 stroke-sanchara-gold/25'}`}
                  strokeWidth="1.5"
                />

                {/* 4. Gangetic Plains & East (UP, Bihar, West Bengal, Odisha) */}
                <path
                  d="M 440,230 Q 560,240 600,280 L 610,400 Q 580,500 550,580 L 460,540 L 510,410 L 440,320 Z"
                  className={`transition-all duration-300 ${activeRegion === 'east' ? 'fill-emerald-900/50 stroke-emerald-400 stroke-2' : 'fill-[#162130]/70 stroke-sanchara-gold/25'}`}
                  strokeWidth="1.5"
                />

                {/* 5. Northeast Seven Sisters (Assam, Meghalaya, Arunachal, etc.) */}
                <path
                  d="M 610,270 Q 670,230 730,250 Q 770,290 740,350 Q 730,420 680,430 L 650,380 Q 640,340 610,310 Z"
                  className={`transition-all duration-300 ${activeRegion === 'northeast' ? 'fill-purple-900/50 stroke-purple-400 stroke-2' : 'fill-[#182338]/70 stroke-sanchara-gold/25'}`}
                  strokeWidth="1.5"
                />

                {/* 6. Peninsular South (Maharashtra, Goa, Karnataka, AP, Telangana, Tamil Nadu, Kerala) */}
                <path
                  d="M 270,480 L 360,540 L 460,540 Q 510,630 460,740 L 390,880 Q 360,930 350,890 L 300,750 Q 260,650 270,550 Z"
                  className={`transition-all duration-300 ${activeRegion === 'south' ? 'fill-cyan-900/50 stroke-cyan-400 stroke-2' : 'fill-[#141C2A]/80 stroke-sanchara-gold/25'}`}
                  strokeWidth="1.5"
                />

                {/* 7. Andaman & Nicobar Archipelago */}
                <g className={`transition-all duration-300 ${activeRegion === 'islands' ? 'fill-pink-500 stroke-pink-300' : 'fill-sanchara-gold/60 stroke-sanchara-gold'}`}>
                  <ellipse cx="690" cy="720" rx="6" ry="18" />
                  <ellipse cx="698" cy="770" rx="5" ry="15" />
                  <ellipse cx="704" cy="820" rx="4" ry="12" />
                  <text x="660" y="700" fill="#D4A373" fontSize="12" fontWeight="bold">Andaman & Nicobar</text>
                </g>

                {/* 8. Lakshadweep Archipelago */}
                <g className={`transition-all duration-300 ${activeRegion === 'islands' ? 'fill-pink-500 stroke-pink-300' : 'fill-sanchara-gold/50 stroke-sanchara-gold'}`}>
                  <ellipse cx="230" cy="780" rx="3" ry="5" />
                  <ellipse cx="235" cy="800" rx="3" ry="6" />
                  <ellipse cx="240" cy="820" rx="3" ry="5" />
                  <text x="160" y="800" fill="#D4A373" fontSize="10" fontWeight="bold">Lakshadweep</text>
                </g>

                {/* Signature Circuit Connection Arcs when Circuit View is active */}
                {activeCircuit === "rajasthan" && (
                  <path
                    d="M 280,340 Q 230,370 200,400 T 260,420"
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="3"
                    strokeDasharray="6 6"
                    className="animate-pulse"
                  />
                )}
                {activeCircuit === "himalayan" && (
                  <path
                    d="M 330,130 Q 380,100 420,110 T 430,240"
                    fill="none"
                    stroke="#3B82F6"
                    strokeWidth="3"
                    strokeDasharray="6 6"
                    className="animate-pulse"
                  />
                )}
                {activeCircuit === "coastal" && (
                  <path
                    d="M 270,680 Q 300,780 340,840 T 690,750"
                    fill="none"
                    stroke="#06B6D4"
                    strokeWidth="3"
                    strokeDasharray="6 6"
                    className="animate-pulse"
                  />
                )}
                {activeCircuit === "spiritual" && (
                  <path
                    d="M 460,320 L 530,380"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="3"
                    strokeDasharray="6 6"
                    className="animate-pulse"
                  />
                )}

                {/* Interactive Map Pins mapped to Coordinates */}
                {filteredDestinations.map((dest) => {
                  const isHovered = hoveredPin?.id === dest.id;
                  // Map percentage coords (x: 0-100, y: 0-100) to SVG viewbox (800x950)
                  const cx = (dest.mapCoords.x / 100) * 800;
                  const cy = (dest.mapCoords.y / 100) * 950;

                  return (
                    <g 
                      key={dest.id} 
                      className="cursor-pointer group"
                      onClick={() => onSelectDestination(dest)}
                      onMouseEnter={() => setHoveredPin(dest)}
                      onMouseLeave={() => setHoveredPin(null)}
                    >
                      {/* Pulse ring */}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isHovered ? "22" : "14"}
                        className="fill-sanchara-gold/20 map-pin-pulse"
                      />
                      
                      {/* Outer Pin Circle */}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isHovered ? "10" : "7"}
                        className={`transition-all duration-200 ${
                          isHovered 
                            ? "fill-amber-400 stroke-white stroke-2 drop-shadow-md" 
                            : dest.featured 
                              ? "fill-sanchara-gold stroke-sanchara-dark stroke-2" 
                              : "fill-slate-200 stroke-sanchara-dark stroke-1"
                        }`}
                      />

                      {/* Inner Dot */}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isHovered ? "4" : "2.5"}
                        className={isHovered ? "fill-sanchara-dark" : "fill-white"}
                      />

                      {/* Floating Text Label */}
                      <text
                        x={cx}
                        y={cy - 12}
                        textAnchor="middle"
                        className={`text-[11px] font-semibold tracking-wide transition-all pointer-events-none ${
                          isHovered 
                            ? "fill-white font-bold drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]" 
                            : "fill-gray-300 opacity-80"
                        }`}
                      >
                        {dest.name}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Interactive Tooltip Card Hover Overlay */}
              {hoveredPin && (
                <div 
                  className="absolute z-30 pointer-events-none p-3 rounded-xl glass-panel border border-sanchara-gold/40 shadow-2xl w-64 animate-in fade-in zoom-in-95 duration-150"
                  style={{
                    top: `${Math.min(Math.max(hoveredPin.mapCoords.y - 15, 8), 70)}%`,
                    left: `${Math.min(Math.max(hoveredPin.mapCoords.x - 10, 8), 65)}%`
                  }}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="w-2 h-2 rounded-full bg-sanchara-gold" />
                    <span className="text-[10px] uppercase tracking-wider text-sanchara-gold font-bold">
                      {hoveredPin.regionLabel}
                    </span>
                    <span className="text-[10px] text-gray-400 ml-auto">
                      {hoveredPin.idealTeamSize}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white font-display">
                    {hoveredPin.name}
                  </h4>
                  <p className="text-[11px] text-gray-300 line-clamp-2 mt-0.5">
                    {hoveredPin.tagline}
                  </p>
                  <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-sanchara-gold font-medium">
                    <span>Click to explore itinerary</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </div>
                </div>
              )}

              {/* Map Footer Prompt */}
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-gray-400 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/5">
                <span>📍 Click any glowing pin to view full details & sample itinerary</span>
                <span className="text-sanchara-gold hidden sm:inline">Zoomed to Pan-India</span>
              </div>
            </div>

            {/* Region Legend Pills */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs text-gray-300">
              <span className="text-[11px] text-gray-500 uppercase tracking-wider">Regions:</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> North</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> West</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-red-500" /> Central</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> East</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-purple-500" /> Northeast</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-cyan-500" /> South</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-pink-500" /> Islands</span>
            </div>
          </div>

          {/* Right Column: Live Destination Explorer Drawer (5 cols) */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            
            {/* Search Input Box */}
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search places (e.g. Varanasi, Goa, Ladakh, Rajasthan)..."
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-sanchara-card border border-white/10 text-white placeholder-gray-400 text-sm focus:outline-none focus:border-sanchara-gold focus:ring-1 focus:ring-sanchara-gold"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")} 
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Destination List Cards with Quick View */}
            <div className="space-y-3 max-h-[620px] overflow-y-auto pr-1">
              {filteredDestinations.length === 0 ? (
                <div className="p-8 text-center rounded-2xl glass-panel border border-white/10 text-gray-400">
                  <Compass className="w-8 h-8 mx-auto text-sanchara-gold mb-2 opacity-60" />
                  <p className="text-sm font-medium text-white">No destinations found</p>
                  <p className="text-xs mt-1">Try clearing filters or changing search keywords.</p>
                  <button
                    onClick={() => { setActiveRegion("all"); setActiveCategory("all"); setSearchQuery(""); setActiveCircuit(null); }}
                    className="mt-4 px-4 py-2 rounded-lg bg-sanchara-gold/20 text-sanchara-gold text-xs font-semibold hover:bg-sanchara-gold/30"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                filteredDestinations.map((dest) => (
                  <div
                    key={dest.id}
                    onClick={() => onSelectDestination(dest)}
                    onMouseEnter={() => setHoveredPin(dest)}
                    onMouseLeave={() => setHoveredPin(null)}
                    className="group glass-panel rounded-2xl p-4 border border-white/10 hover:border-sanchara-gold/50 transition-all cursor-pointer hover:bg-sanchara-cardHover relative overflow-hidden"
                  >
                    {/* Active highlight indicator */}
                    <div className="absolute top-0 left-0 bottom-0 w-1 bg-gradient-to-b from-sanchara-gold to-amber-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    <div className="flex gap-4">
                      {/* Image Thumbnail */}
                      <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0 relative">
                        <img
                          src={dest.images[0]}
                          alt={dest.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <span className="absolute bottom-1 right-1 text-[9px] bg-black/70 text-white px-1.5 py-0.5 rounded backdrop-blur-sm">
                          {dest.category.split(' ')[0]}
                        </span>
                      </div>

                      {/* Content details */}
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-[10px] uppercase font-bold text-sanchara-gold tracking-wider">
                              {dest.regionLabel} • {dest.state}
                            </span>
                            <span className="text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-gray-300">
                              {dest.idealTeamSize}
                            </span>
                          </div>

                          <h3 className="text-base font-bold text-white font-display group-hover:text-sanchara-gold transition-colors truncate mt-0.5">
                            {dest.name}
                          </h3>
                          <p className="text-xs text-gray-400 truncate">
                            {dest.subtitle}
                          </p>
                          <p className="text-[11px] text-gray-300 line-clamp-2 mt-1 font-light">
                            {dest.tagline}
                          </p>
                        </div>

                        {/* Card bottom meta */}
                        <div className="flex items-center justify-between pt-2 mt-2 border-t border-white/5 text-[11px]">
                          <span className="text-gray-400 flex items-center gap-1 truncate max-w-[160px]">
                            <Compass className="w-3 h-3 text-sanchara-gold shrink-0" />
                            {dest.corporateVibe.split('&')[0]}
                          </span>
                          <span className="text-sanchara-gold font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                            View Itinerary <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Quick brochure quote banner */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-sanchara-gold/15 to-transparent border border-sanchara-gold/30 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">
                  Looking for a custom state or circuit?
                </p>
                <p className="text-[11px] text-gray-300 mt-0.5">
                  We organize bespoke offsites to any city, hill, or beach in India.
                </p>
              </div>
              <a
                href="#founders"
                className="px-3 py-1.5 rounded-lg bg-sanchara-gold text-sanchara-dark font-bold text-xs uppercase tracking-wider shrink-0 hover:bg-amber-400 transition-colors"
              >
                Talk to Founders
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
