/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { BookingInquiryBar } from './components/BookingInquiryBar';
import { WelcomeSection } from './components/WelcomeSection';
import { RoomsSection } from './components/RoomsSection';
import { GallerySection } from './components/GallerySection';
import { DiningSection } from './components/DiningSection';
import { ExperiencesSection } from './components/ExperiencesSection';
import { WhyWintaSection } from './components/WhyWintaSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';

const MainContent: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedRoomForBooking, setSelectedRoomForBooking] = useState('single-room');
  const [bookingCriteria, setBookingCriteria] = useState<{
    checkIn: string;
    checkOut: string;
    adults: number;
    children: number;
  } | undefined>(undefined);

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      const navOffset = 72;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleOpenBooking = (roomType?: string) => {
    if (roomType) {
      setSelectedRoomForBooking(roomType);
    }
    setIsBookingModalOpen(true);
  };

  const handleBarSearch = (criteria: {
    checkIn: string;
    checkOut: string;
    adults: number;
    children: number;
    roomType: string;
  }) => {
    setBookingCriteria({
      checkIn: criteria.checkIn,
      checkOut: criteria.checkOut,
      adults: criteria.adults,
      children: criteria.children,
    });
    setSelectedRoomForBooking(criteria.roomType === 'all' ? 'single-room' : criteria.roomType);
    setIsBookingModalOpen(true);
  };

  const handleInquireExperience = () => {
    setSelectedRoomForBooking('single-room');
    setIsBookingModalOpen(true);
  };

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && ['rooms', 'dining', 'experiences', 'about', 'contact'].includes(hash)) {
        scrollToSection(hash);
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1E293B] flex flex-col font-sans selection:bg-[#C59B27]/25 selection:text-[#0F3D3E]">
      <Header
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenBooking={() => handleOpenBooking()}
      />

      <main className="flex-1">
        <HeroSection
          onBookStay={() => handleOpenBooking()}
          onExploreRooms={() => scrollToSection('rooms')}
        />

        <BookingInquiryBar onSearch={handleBarSearch} />

        <WelcomeSection
          onExploreRooms={() => scrollToSection('rooms')}
          onExploreDining={() => scrollToSection('dining')}
        />

        <RoomsSection onInquireRoom={(slug) => handleOpenBooking(slug)} />

        <GallerySection />

        <DiningSection onInquireDining={() => scrollToSection('contact')} />

        <ExperiencesSection onInquireExperience={handleInquireExperience} />

        <WhyWintaSection
          onBookStay={() => handleOpenBooking()}
          onExploreRooms={() => scrollToSection('rooms')}
        />

        <ContactSection />
      </main>

      <Footer onNavigate={scrollToSection} />

      <BookingModal
        isOpen={isBookingModalOpen}
        initialRoomType={selectedRoomForBooking}
        initialCriteria={bookingCriteria}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <MainContent />
    </LanguageProvider>
  );
}
