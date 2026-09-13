import React from 'react';
import { Phone, Mail, Instagram, ArrowUp, Sparkles, MessageSquare, Compass, ShieldCheck } from 'lucide-react';

export default function Footer({ onOpenProposalModal }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-black text-gray-400 border-t border-white/10 pt-16 pb-12 overflow-hidden">
      
      {/* Background subtle radial glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-sanchara-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Col (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sanchara-gold to-amber-700 flex items-center justify-center p-2 shadow-glow-gold">
                <svg viewBox="0 0 100 100" fill="none" className="w-full h-full text-sanchara-dark">
                  <path d="M22 28 C 45 10, 85 24, 65 48 C 48 68, 75 88, 85 76" stroke="currentColor" strokeWidth="12" strokeLinecap="round"/>
                  <circle cx="50" cy="50" r="7" fill="currentColor"/>
                </svg>
              </div>
              <div>
                <span className="font-display tracking-[0.22em] text-lg font-bold text-white uppercase">
                  Sanchara
                </span>
                <p className="text-[9px] uppercase tracking-[0.25em] text-gray-400">
                  Corporate & Group Travel
                </p>
              </div>
            </div>

            <p className="text-xs text-gray-400 font-light leading-relaxed max-w-sm">
              Journeys built for your whole team. From 15-person executive retreats to company-wide incentive trips — handling transport, stay, guides, and ground logistics across India and abroad.
            </p>

            <div className="text-xs tracking-[0.25em] text-sanchara-gold uppercase font-semibold">
              Explore • Experience • Remember
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">
              Destinations
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#india-map" className="hover:text-sanchara-gold transition-colors">North India (Himalayas)</a></li>
              <li><a href="#india-map" className="hover:text-sanchara-gold transition-colors">Rajasthan Royal Circuit</a></li>
              <li><a href="#india-map" className="hover:text-sanchara-gold transition-colors">Goa & Coastal Retreats</a></li>
              <li><a href="#india-map" className="hover:text-sanchara-gold transition-colors">Kerala Backwaters</a></li>
              <li><a href="#india-map" className="hover:text-sanchara-gold transition-colors">Varanasi Spiritual Ghats</a></li>
              <li><a href="#international" className="hover:text-sanchara-gold transition-colors">Dubai & Thailand</a></li>
            </ul>
          </div>

          {/* Corporate Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">
              Corporate Travel
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#inclusions" className="hover:text-sanchara-gold transition-colors">What Teams Get (01-06)</a></li>
              <li><a href="#estimator" className="hover:text-sanchara-gold transition-colors">Budget & Cost Estimator</a></li>
              <li><a href="#founders" className="hover:text-sanchara-gold transition-colors">Why Teams Choose Us</a></li>
              <li><button onClick={() => onOpenProposalModal()} className="hover:text-sanchara-gold transition-colors text-left">Request Custom Deck</button></li>
              <li><a href="https://wa.me/918237344369" target="_blank" rel="noopener noreferrer" className="hover:text-sanchara-gold transition-colors">HR WhatsApp Desk</a></li>
            </ul>
          </div>

          {/* Founder Contact & Official Channels */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">
              Contact Founders
            </h4>
            <div className="space-y-2 text-xs">
              <div>
                <span className="text-[10px] text-gray-500 block uppercase">Atharva (Co-Founder)</span>
                <a href="tel:8237344369" className="text-white hover:text-sanchara-gold transition-colors font-medium">
                  +91 82373 44369
                </a>
              </div>

              <div>
                <span className="text-[10px] text-gray-500 block uppercase">Shreyash (Co-Founder)</span>
                <a href="tel:8767204443" className="text-white hover:text-sanchara-gold transition-colors font-medium">
                  +91 87672 04443
                </a>
              </div>

              <div className="pt-1">
                <a href="mailto:Sanchara0226@gmail.com" className="text-gray-300 hover:text-sanchara-gold transition-colors block truncate">
                  Sanchara0226@gmail.com
                </a>
                <a href="https://instagram.com/sanchara.in" target="_blank" rel="noopener noreferrer" className="text-sanchara-gold hover:underline block mt-0.5 font-medium">
                  @Sanchara.in
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar with Credits & Scroll to top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} SANCHARA TRAVELS. All rights reserved.</span>
            <span className="text-gray-600">|</span>
            <span className="text-sanchara-gold">SANCHARA.IN</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-sanchara-gold transition-colors flex items-center gap-1.5"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>

      {/* Persistent Floating WhatsApp Quick Button */}
      <a
        href="https://wa.me/918237344369?text=Hello%20Sanchara%20Travels!%20I%20would%20like%20to%20inquire%20about%20a%20corporate%20group%20trip."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Atharva"
        className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-emerald-500 text-white shadow-2xl hover:bg-emerald-400 hover:scale-110 active:scale-95 transition-all flex items-center justify-center border-2 border-white/20 group"
      >
        <MessageSquare className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 font-semibold text-xs">
          Chat with Founder
        </span>
      </a>
    </footer>
  );
}
