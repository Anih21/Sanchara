import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, Sparkles, Building2, MapPin, Users, Calendar, Phone, Mail } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CorporateProposalModal({ isOpen, onClose, prefillData }) {
  if (!isOpen) return null;

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    destination: prefillData?.name || "",
    groupSize: prefillData?.idealTeamSize || "25-50",
    dates: "",
    notes: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (prefillData?.name) {
      setFormData(prev => ({
        ...prev,
        destination: prefillData.name
      }));
    }
  }, [prefillData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      try {
        confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
      } catch (e) {}
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-2xl bg-sanchara-dark border border-sanchara-gold/30 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[95vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-sanchara-card border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-sanchara-gold animate-pulse" />
            <span className="text-xs uppercase tracking-widest text-sanchara-gold font-bold">
              Corporate Offsite Proposal Request
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 overflow-y-auto">
          {submitted ? (
            <div className="p-6 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto shadow-glow-gold">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-display font-bold text-white">
                Offsite Inquiry Received!
              </h3>
              <p className="text-sm text-gray-300 font-light leading-relaxed">
                Thank you, <strong className="text-white">{formData.name}</strong>. Atharva and Shreyash will draft a tailored proposal for <strong className="text-sanchara-gold">{formData.destination || "your destination"}</strong> and connect via WhatsApp/Phone shortly.
              </p>
              <button
                onClick={onClose}
                className="mt-4 px-6 py-2.5 rounded-xl bg-sanchara-gold text-sanchara-dark font-bold text-xs uppercase tracking-wider"
              >
                Close & Return
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h3 className="text-xl font-display font-bold text-white">
                  Tell Us About Your Team's Next Offsite
                </h3>
                <p className="text-xs text-gray-400 mt-0.5">
                  15 to 500+ pax across India and international getaways.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] uppercase tracking-wider text-sanchara-gold font-semibold">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Priya Iyer"
                    className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-3.5 py-2.5 text-sm focus:border-sanchara-gold focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] uppercase tracking-wider text-sanchara-gold font-semibold">
                    Company / Team *
                  </label>
                  <input
                    type="text"
                    required
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="e.g. Infosys / CRED / Startup"
                    className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-3.5 py-2.5 text-sm focus:border-sanchara-gold focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] uppercase tracking-wider text-sanchara-gold font-semibold">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="priya@company.com"
                    className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-3.5 py-2.5 text-sm focus:border-sanchara-gold focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] uppercase tracking-wider text-sanchara-gold font-semibold">
                    Mobile / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-3.5 py-2.5 text-sm focus:border-sanchara-gold focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] uppercase tracking-wider text-sanchara-gold font-semibold">
                    Destination
                  </label>
                  <input
                    type="text"
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                    placeholder="e.g. Varanasi, Goa, Udaipur, Dubai"
                    className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-3.5 py-2.5 text-sm focus:border-sanchara-gold focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] uppercase tracking-wider text-sanchara-gold font-semibold">
                    Team Size
                  </label>
                  <select
                    name="groupSize"
                    value={formData.groupSize}
                    onChange={handleChange}
                    className="w-full bg-sanchara-dark border border-white/10 text-white rounded-xl px-3.5 py-2.5 text-sm focus:border-sanchara-gold focus:outline-none"
                  >
                    <option value="15-25">15 – 25 Pax (Leadership Core)</option>
                    <option value="25-50">25 – 50 Pax (Department Offsite)</option>
                    <option value="50-100">50 – 100 Pax (Annual Strategy)</option>
                    <option value="100-300+">100 – 300+ Pax (Company-Wide)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] uppercase tracking-wider text-sanchara-gold font-semibold">
                  Tentative Travel Window
                </label>
                <input
                  type="text"
                  name="dates"
                  value={formData.dates}
                  onChange={handleChange}
                  placeholder="e.g. October 2026 or Next Month"
                  className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-3.5 py-2.5 text-sm focus:border-sanchara-gold focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] uppercase tracking-wider text-sanchara-gold font-semibold">
                  Special Notes / Itinerary Requirements
                </label>
                <textarea
                  rows={2}
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Conference halls, team building games, beach bonfire, flight coordination..."
                  className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-3.5 py-2.5 text-sm focus:border-sanchara-gold focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sanchara-gold to-amber-600 hover:from-amber-400 hover:to-amber-500 text-sanchara-dark font-bold text-xs uppercase tracking-wider shadow-glow-gold flex items-center justify-center gap-2 transition-all"
              >
                {loading ? "Processing..." : "Get Detailed Proposal Deck"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
