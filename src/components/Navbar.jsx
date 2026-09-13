import React, { useState, useEffect } from 'react';
import { Phone, Compass, Calendar, Menu, X, ArrowUpRight, Sparkles, MessageSquare } from 'lucide-react';

export default function Navbar({ onOpenProposalModal, onSelectDestination }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Explore India Map", href: "#india-map" },
    { name: "Famous Places", href: "#slideshow" },
    { name: "Beyond India", href: "#international" },
    { name: "What Teams Get", href: "#inclusions" },
    { name: "Trip Estimator", href: "#estimator" },
    { name: "Founders", href: "#founders" },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? "bg-sanchara-dark/90 backdrop-blur-md border-b border-sanchara-gold/15 py-3 shadow-xl" 
        : "bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sanchara-gold via-amber-600 to-sanchara-gold-dark flex items-center justify-center p-2 shadow-glow-gold transition-transform group-hover:scale-105">
              {/* Sanchara Winged/Flowing Symbol */}
              <svg viewBox="0 0 100 100" fill="none" className="w-full h-full text-sanchara-dark">
                <path d="M22 28 C 45 10, 85 24, 65 48 C 48 68, 75 88, 85 76" stroke="currentColor" strokeWidth="12" strokeLinecap="round"/>
                <circle cx="50" cy="50" r="7" fill="currentColor"/>
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display tracking-[0.22em] text-xl font-bold text-white uppercase group-hover:text-sanchara-gold transition-colors">
                  Sanchara
                </span>
                <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-sanchara-gold/15 border border-sanchara-gold/30 text-sanchara-gold hidden sm:inline-block font-medium">
                  Travels
                </span>
              </div>
              <p className="text-[9px] uppercase tracking-[0.25em] text-gray-400 font-light">
                Corporate & Group Travel
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-7 text-xs tracking-wider uppercase font-medium text-gray-300">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="hover:text-sanchara-gold transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-sanchara-gold hover:after:w-full after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <a 
              href="tel:8237344369" 
              className="flex items-center gap-2 text-xs text-gray-300 hover:text-sanchara-gold transition-colors px-3 py-1.5 rounded-lg border border-white/10 hover:border-sanchara-gold/40"
            >
              <Phone className="w-3.5 h-3.5 text-sanchara-gold" />
              <span className="font-semibold tracking-wider">82373 44369</span>
            </a>

            <button
              onClick={() => onOpenProposalModal()}
              className="relative inline-flex items-center justify-center p-0.5 overflow-hidden rounded-xl font-semibold text-xs tracking-wider uppercase group bg-gradient-to-br from-sanchara-gold via-amber-500 to-amber-700 shadow-glow-gold hover:shadow-glow-gold-lg transition-all"
            >
              <span className="relative px-4 py-2.5 transition-all ease-in duration-75 bg-sanchara-dark rounded-[10px] group-hover:bg-opacity-0 text-white group-hover:text-sanchara-dark flex items-center gap-1.5 font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                Plan Your Offsite
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="xl:hidden flex items-center gap-3">
            <button
              onClick={() => onOpenProposalModal()}
              className="sm:hidden text-xs bg-sanchara-gold text-sanchara-dark px-3 py-1.5 rounded-lg font-bold"
            >
              Plan Trip
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-white"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="xl:hidden mt-4 pt-4 border-t border-white/10 glass-panel rounded-2xl p-5 space-y-3 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col space-y-3 text-sm">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-gray-200 hover:text-sanchara-gold hover:bg-white/5 transition-colors font-medium"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              <a
                href="tel:8237344369"
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-sanchara-gold/40 text-sanchara-gold text-sm font-semibold"
              >
                <Phone className="w-4 h-4" /> Call Direct: 82373 44369
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenProposalModal();
                }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-sanchara-gold to-amber-600 text-sanchara-dark font-bold text-sm tracking-wider uppercase shadow-glow-gold"
              >
                Request Custom Proposal
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
