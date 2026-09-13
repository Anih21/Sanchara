import React, { useState } from 'react';
import { 
  Phone, Mail, Instagram, MessageSquare, Send, CheckCircle2, 
  Sparkles, User, Building, Users, Calendar, MapPin, ArrowRight 
} from 'lucide-react';
import { founders } from '../data/destinations';
import confetti from 'canvas-confetti';

export default function FoundersContact() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    destination: "",
    groupSize: "25-50",
    travelDates: "",
    notes: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate immediate response
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // fail gracefully
      }
    }, 800);
  };

  return (
    <section id="founders" className="relative py-24 bg-sanchara-card overflow-hidden">
      {/* Background ambient glows */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-sanchara-gold/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header from Page 4 */}
        <div className="max-w-3xl mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sanchara-gold/10 border border-sanchara-gold/30 text-sanchara-gold text-xs font-semibold uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Let's Plan Your Next Trip</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            Get in touch, and tell us <br />
            <span className="font-serif italic font-normal text-sanchara-gold">who's coming.</span>
          </h2>
          <p className="text-gray-300 font-light text-sm sm:text-base leading-relaxed">
            Share your group size, dates and destination — in India or abroad — and we'll put together a trip that works for your whole team, start to finish.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Founder Access Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-sanchara-gold/30 shadow-2xl space-y-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-sanchara-gold font-bold">
                  Direct Leadership Access
                </span>
                <h3 className="text-2xl font-display font-bold text-white mt-1">
                  Talk to a founder directly
                </h3>
                <p className="text-xs text-gray-300 font-light mt-1">
                  No account managers or junior reps. Sanchara founders personally curate high-impact corporate offsites.
                </p>
              </div>

              {/* Atharva & Shreyash Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {founders.map((founder) => (
                  <div 
                    key={founder.name}
                    className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-sanchara-gold/40 transition-all flex flex-col justify-between space-y-4"
                  >
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-sanchara-gold font-bold block">
                        {founder.role}
                      </span>
                      <h4 className="text-lg font-display font-bold text-white">
                        {founder.name}
                      </h4>
                      <a 
                        href={`tel:${founder.phone}`}
                        className="text-sm font-semibold text-gray-200 hover:text-sanchara-gold transition-colors block mt-1"
                      >
                        {founder.phone}
                      </a>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                      <a
                        href={`https://wa.me/${founder.cleanPhone}?text=${encodeURIComponent("Hello! I would like to plan a corporate group offsite with Sanchara.")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 px-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/25 text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <MessageSquare className="w-3 h-3" />
                        <span>WhatsApp</span>
                      </a>

                      <a
                        href={`tel:${founder.phone}`}
                        className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                        title="Call directly"
                      >
                        <Phone className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Official Channels from Brochure */}
              <div className="pt-4 border-t border-white/10 space-y-3 text-xs text-gray-300">
                <a
                  href="mailto:Sanchara0226@gmail.com"
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-sanchara-gold/10 text-sanchara-gold flex items-center justify-center">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block uppercase">Official Email</span>
                    <span className="text-white font-medium group-hover:text-sanchara-gold transition-colors">
                      Sanchara0226@gmail.com
                    </span>
                  </div>
                </a>

                <a
                  href="https://instagram.com/sanchara.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-pink-500/10 text-pink-400 flex items-center justify-center">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block uppercase">Instagram Handle</span>
                    <span className="text-white font-medium group-hover:text-sanchara-gold transition-colors">
                      @Sanchara.in
                    </span>
                  </div>
                </a>
              </div>

              {/* Scan to Follow QR Box from Page 4 */}
              <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-sanchara-gold font-bold">
                    Official Instagram
                  </span>
                  <div className="text-xs text-gray-300 font-semibold mt-0.5">
                    Scan or Follow @Sanchara.in
                  </div>
                  <span className="text-[10px] text-gray-400">See real offsite reels & BTS</span>
                </div>

                {/* Styled QR placeholder */}
                <div className="w-14 h-14 bg-white p-1 rounded-xl shadow-lg shrink-0 flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="w-full h-full text-black">
                    <rect width="100" height="100" fill="white" />
                    <rect x="10" y="10" width="30" height="30" fill="black" />
                    <rect x="15" y="15" width="20" height="20" fill="white" />
                    <rect x="20" y="20" width="10" height="10" fill="black" />
                    <rect x="60" y="10" width="30" height="30" fill="black" />
                    <rect x="65" y="15" width="20" height="20" fill="white" />
                    <rect x="70" y="20" width="10" height="10" fill="black" />
                    <rect x="10" y="60" width="30" height="30" fill="black" />
                    <rect x="15" y="65" width="20" height="20" fill="white" />
                    <rect x="20" y="70" width="10" height="10" fill="black" />
                    <rect x="50" y="50" width="10" height="10" fill="black" />
                    <rect x="70" y="70" width="15" height="15" fill="black" />
                    <rect x="50" y="70" width="10" height="10" fill="black" />
                  </svg>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Corporate Booking Inquiry Form (7 cols) */}
          <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl">
            
            {submitted ? (
              <div className="p-8 text-center space-y-4 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto shadow-glow-gold">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-display font-bold text-white">
                  Trip Details Received!
                </h3>
                <p className="text-sm text-gray-300 font-light max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-white font-semibold">{formData.name}</strong>. Atharva and Shreyash have been alerted. We are assembling a custom corporate deck for <strong className="text-sanchara-gold">{formData.company || "your team"}</strong> and will connect within 2 hours.
                </p>
                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={() => { setSubmitted(false); }}
                    className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                  <a
                    href="https://wa.me/918237344369"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 rounded-xl bg-emerald-500 text-sanchara-dark font-bold text-xs uppercase tracking-wider transition-all"
                  >
                    Ping on WhatsApp Now
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="text-2xl font-display font-bold text-white">
                    Request a Customized Offsite Proposal
                  </h3>
                  <p className="text-xs text-gray-400 font-light mt-1">
                    Fill in your initial ideas. We will return with a detailed day-by-day corporate itinerary, 5-star hotel options, and transparent quote.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-xs uppercase tracking-wider text-sanchara-gold font-semibold flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5" /> Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Rohan Sharma"
                      className="w-full bg-sanchara-dark/90 text-white rounded-xl border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-sanchara-gold"
                    />
                  </div>

                  {/* Company */}
                  <div className="space-y-1">
                    <label className="text-xs uppercase tracking-wider text-sanchara-gold font-semibold flex items-center gap-1.5">
                      <Building className="w-3.5 h-3.5" /> Company / Organization *
                    </label>
                    <input
                      type="text"
                      required
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="e.g. Razorpay / Zomato / Swiggy"
                      className="w-full bg-sanchara-dark/90 text-white rounded-xl border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-sanchara-gold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div className="space-y-1">
                    <label className="text-xs uppercase tracking-wider text-sanchara-gold font-semibold flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5" /> Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      className="w-full bg-sanchara-dark/90 text-white rounded-xl border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-sanchara-gold"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1">
                    <label className="text-xs uppercase tracking-wider text-sanchara-gold font-semibold flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5" /> Mobile / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full bg-sanchara-dark/90 text-white rounded-xl border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-sanchara-gold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Destination */}
                  <div className="space-y-1">
                    <label className="text-xs uppercase tracking-wider text-sanchara-gold font-semibold flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" /> Preferred Destination(s)
                    </label>
                    <input
                      type="text"
                      name="destination"
                      value={formData.destination}
                      onChange={handleChange}
                      placeholder="e.g. Varanasi, Goa, Udaipur, Dubai"
                      className="w-full bg-sanchara-dark/90 text-white rounded-xl border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-sanchara-gold"
                    />
                  </div>

                  {/* Group Size */}
                  <div className="space-y-1">
                    <label className="text-xs uppercase tracking-wider text-sanchara-gold font-semibold flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" /> Expected Team Size
                    </label>
                    <select
                      name="groupSize"
                      value={formData.groupSize}
                      onChange={handleChange}
                      className="w-full bg-sanchara-dark/90 text-white rounded-xl border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-sanchara-gold"
                    >
                      <option value="15-25">15 – 25 Pax (Executive Core)</option>
                      <option value="25-50">25 – 50 Pax (Department Offsite)</option>
                      <option value="50-100">50 – 100 Pax (Annual Strategy)</option>
                      <option value="100-300+">100 – 300+ Pax (Company-Wide)</option>
                    </select>
                  </div>
                </div>

                {/* Dates & Specific notes */}
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-wider text-sanchara-gold font-semibold flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> Tentative Month or Specific Dates
                  </label>
                  <input
                    type="text"
                    name="travelDates"
                    value={formData.travelDates}
                    onChange={handleChange}
                    placeholder="e.g. Mid November 2026 or Q4 Offsite"
                    className="w-full bg-sanchara-dark/90 text-white rounded-xl border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-sanchara-gold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-wider text-sanchara-gold font-semibold flex items-center gap-1.5">
                    Special Requests or Offsite Goals
                  </label>
                  <textarea
                    rows={3}
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Tell us what matters: AV conference setup, team sports, awards gala, private boat cruise..."
                    className="w-full bg-sanchara-dark/90 text-white rounded-xl border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-sanchara-gold resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-sanchara-gold via-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-sanchara-dark font-bold text-xs uppercase tracking-wider shadow-glow-gold hover:shadow-glow-gold-lg flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50"
                >
                  {loading ? (
                    <span>Generating Custom Itinerary...</span>
                  ) : (
                    <>
                      <span>Submit Details & Receive Itinerary Proposal</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

                <p className="text-[11px] text-gray-400 text-center font-light">
                  🔒 Strictly corporate confidential. We never spam. Transparent quotes covering transport, stay, guides, and GST invoices.
                </p>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
