/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Subcomponents
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SectionJourney from './components/SectionJourney';
import SectionWhy from './components/SectionWhy';
import SectionStats from './components/SectionStats';
import SectionValues from './components/SectionValues';
import SectionDoctors from './components/SectionDoctors';
import SectionGallery from './components/SectionGallery';
import SectionPress from './components/SectionPress';
import SectionNextStations from './components/SectionNextStations';
import SectionContact from './components/SectionContact';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedStationId, setSelectedStationId] = useState<string | undefined>(undefined);
  const [showFloatingCta, setShowFloatingCta] = useState(false);

  // Monitor scroll for Floating CTA
  useEffect(() => {
    const handleScroll = () => {
      // Show CTA after scrolling 500px
      setShowFloatingCta(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openBooking = (stationId?: string) => {
    setSelectedStationId(stationId);
    setIsBookingOpen(true);
  };

  const closeBooking = () => {
    setIsBookingOpen(false);
    setSelectedStationId(undefined);
  };

  return (
    <div id="landing-page-root" className="min-h-screen flex flex-col relative select-text">
      
      {/* Structural Meta description and structured data for search engine simulation */}
      <h1 className="sr-only">Vision Bus - Sáng Mắt, Sáng Cả Niềm Tin - Bệnh viện Mắt Sài Gòn Kiên Giang</h1>

      {/* Sticky Navbar */}
      <Navbar onOpenBooking={() => openBooking()} />

      {/* Main Sections */}
      <main className="flex-grow">
        {/* HERO SECTION */}
        <Hero onOpenBooking={() => openBooking()} />

        {/* SECTION 01: Hành trình mang ánh sáng */}
        <SectionJourney />

        {/* SECTION 02: Vì sao Vision Bus ra đời */}
        <SectionWhy />

        {/* SECTION 03: Trạm dừng Vision Bus (Counters) */}
        <SectionStats />

        {/* SECTION 04: Điều gì tạo nên sự khác biệt? */}
        <SectionValues />

        {/* SECTION 05: Những người giữ ánh sáng (Doctors) */}
        <SectionDoctors />

        {/* SECTION 06: Khoảnh khắc của niềm tin (Gallery + Lightbox) */}
        <SectionGallery />

        {/* SECTION 07: Báo chí nói gì về chúng tôi? */}
        <SectionPress />

        {/* SECTION 08: Trạm dừng kế tiếp (Timeline Schedule) */}
        <SectionNextStations onOpenBookingWithStation={openBooking} />

        {/* SECTION 09: Kết nối cùng Vision Bus (Hospital info + Maps + Booking) */}
        <SectionContact />
      </main>

      {/* FOOTER */}
      <Footer />

      {/* FLOATING CONVERSION CTA (Bottom left or right pulsing pill) */}
      <AnimatePresence>
        {showFloatingCta && (
          <motion.button
            id="floating-cta-booking"
            initial={{ opacity: 0, scale: 0.8, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: 50 }}
            onClick={() => openBooking()}
            className="fixed bottom-6 left-6 z-40 flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-primary to-accent hover:brightness-105 active:scale-95 text-white font-bold text-xs rounded-full shadow-lg hover:shadow-primary/20 transition-all cursor-pointer"
          >
            {/* Pulsing ring indicator */}
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
            </span>
            <Calendar className="w-4 h-4" />
            <span>Đăng ký khám miễn phí</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* LIGHTBOX / BOOKING REGISTRATION SYSTEM MODAL */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={closeBooking}
        preselectedStationId={selectedStationId}
      />

    </div>
  );
}

