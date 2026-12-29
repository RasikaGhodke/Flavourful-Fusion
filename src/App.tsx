/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { AboutAndOwner } from './components/AboutAndOwner';
import { ContactAndFooter } from './components/ContactAndFooter';
import { GallerySection, LightboxModal } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LocationFaqSocial } from './components/LocationFaqSocial';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ReservationSection } from './components/ReservationSection';
import { ServicesReviewsOffers } from './components/ServicesReviewsOffers';
import { SpecialitiesAndWhy } from './components/SpecialitiesAndWhy';
import { GALLERY_PHOTOS, buildWhatsAppUrl } from './data/restaurant';

export default function App() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#F7F2EA] text-[#1D1B1A] flex flex-col">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <AboutAndOwner />
        <MenuSection />
        <SpecialitiesAndWhy />
        <GallerySection onOpenPhoto={setLightboxIndex} />
        <ServicesReviewsOffers />
        <ReservationSection />
        <LocationFaqSocial onOpenPhoto={setLightboxIndex} />
        <ContactAndFooter />
      </main>

      {/* Shared full-screen lightbox for Gallery and Instagram strip */}
      <LightboxModal
        photos={GALLERY_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />

      {/* Persistent compact floating WhatsApp button (fits comfortably within mobile sticky budget) */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Flavorful Fusion on WhatsApp"
        title="Chat on WhatsApp (+91 70391 20953)"
        className="fixed bottom-5 right-5 z-40 w-13 h-13 rounded-full bg-[#264A32] hover:bg-[#2E5A3C] text-[#FCF9F4] border border-[#C8A252]/50 shadow-lg flex items-center justify-center transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A252]"
      >
        <MessageCircle className="w-6 h-6" strokeWidth={1.9} />
      </a>
    </div>
  );
}
