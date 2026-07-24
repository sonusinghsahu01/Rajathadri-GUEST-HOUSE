import React, { useState } from 'react';
import { NavTab, LegalPageKey } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { RoomCards } from './components/RoomCards';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { StickyActionButtons } from './components/StickyActionButtons';
import { LegalPageModal } from './components/LegalPageModal';

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavTab>('home');
  const [legalModalKey, setLegalModalKey] = useState<LegalPageKey | null>(null);

  const handleSelectTab = (tab: NavTab) => {
    setCurrentTab(tab);
    const element = document.getElementById(tab);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] font-sans text-stone-900 flex flex-col selection:bg-[#C9A227] selection:text-white">
      
      {/* Sticky Top Header */}
      <Header
        currentTab={currentTab}
        onSelectTab={handleSelectTab}
      />

      {/* Single Page Sections */}
      <main className="flex-1">
        <Hero
          onOpenBookingModal={() => {}}
          onExploreRooms={() => handleSelectTab('rooms')}
        />
        <RoomCards onOpenBookingModal={() => {}} />
        <GallerySection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        onSelectTab={handleSelectTab}
        onOpenLegalModal={(key) => setLegalModalKey(key)}
      />

      {/* Floating Sticky Mobile Action Buttons */}
      <StickyActionButtons
        onOpenBookingModal={() => {}}
      />

      {/* Legal Pages Modal */}
      <LegalPageModal
        pageKey={legalModalKey}
        onClose={() => setLegalModalKey(null)}
        onSelectPage={(key) => setLegalModalKey(key)}
      />

    </div>
  );
}

