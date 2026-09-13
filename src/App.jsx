import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import IndiaMapSection from './components/IndiaMapSection';
import CuratedSlideshow from './components/CuratedSlideshow';
import InternationalSection from './components/InternationalSection';
import CorporateInclusions from './components/CorporateInclusions';
import OffsiteCostEstimator from './components/OffsiteCostEstimator';
import WhySanchara from './components/WhySanchara';
import FoundersContact from './components/FoundersContact';
import Footer from './components/Footer';
import DestinationModal from './components/DestinationModal';
import CorporateProposalModal from './components/CorporateProposalModal';

export default function App() {
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [proposalModalOpen, setProposalModalOpen] = useState(false);
  const [proposalPrefill, setProposalPrefill] = useState(null);
  const [heroFilter, setHeroFilter] = useState(null);

  const handleOpenProposal = (prefill = null) => {
    setProposalPrefill(prefill);
    setProposalModalOpen(true);
  };

  const handleCloseProposal = () => {
    setProposalModalOpen(false);
    setProposalPrefill(null);
  };

  const handleHeroFilter = (filterObj) => {
    setHeroFilter(filterObj);
  };

  return (
    <div className="min-h-screen bg-sanchara-dark text-slate-100 flex flex-col font-sans selection:bg-sanchara-gold selection:text-sanchara-dark">
      {/* Top Fixed Navigation */}
      <Navbar 
        onOpenProposalModal={() => handleOpenProposal()} 
        onSelectDestination={setSelectedDestination}
      />

      {/* Hero Section */}
      <Hero 
        onOpenProposalModal={() => handleOpenProposal()}
        onFilterSearch={handleHeroFilter}
      />

      {/* Interactive India Map (Various perspectives: Regional, Thematic, Circuits) */}
      <IndiaMapSection 
        onSelectDestination={setSelectedDestination}
        externalFilter={heroFilter}
      />

      {/* Featured Destination Slideshows of Famous Places */}
      <CuratedSlideshow 
        onSelectDestination={setSelectedDestination}
      />

      {/* Beyond India / International Getaways (Dubai, Thailand) */}
      <InternationalSection 
        onSelectDestination={setSelectedDestination}
        onOpenProposalModal={handleOpenProposal}
      />

      {/* Corporate Inclusions (What your team gets, at every destination) */}
      <CorporateInclusions 
        onOpenProposalModal={() => handleOpenProposal()}
      />

      {/* Interactive Offsite Budget & Duration Estimator */}
      <OffsiteCostEstimator 
        onOpenProposalModal={handleOpenProposal}
      />

      {/* Why Teams Choose Sanchara (Brochure Core Differentiators) */}
      <WhySanchara />

      {/* Founders Spotlight & Corporate Inquiry Form */}
      <FoundersContact />

      {/* Footer */}
      <Footer 
        onOpenProposalModal={() => handleOpenProposal()}
      />

      {/* Interactive Destination Pop-up Modal */}
      <DestinationModal 
        destination={selectedDestination}
        onClose={() => setSelectedDestination(null)}
        onOpenProposalModal={handleOpenProposal}
      />

      {/* Corporate Proposal / Quote Request Modal */}
      <CorporateProposalModal 
        isOpen={proposalModalOpen}
        onClose={handleCloseProposal}
        prefillData={proposalPrefill}
      />
    </div>
  );
}
