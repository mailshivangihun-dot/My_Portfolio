import React, { useState } from 'react';
import Navbar from './components/Navbar';
import CredentialsBar from './components/CredentialsBar';
import ScrollExpandSection from './components/ScrollExpandSection';
import PillarsSection from './components/PillarsSection';
import InteractivePlate from './components/InteractivePlate';
import HowItWorks from './components/HowItWorks';
import AboutShivangi from './components/AboutShivangi';
import SuperfoodVault from './components/SuperfoodVault';
import ServicesSection from './components/ServicesSection';
import NutritionQuiz from './components/NutritionQuiz';
import Testimonials from './components/Testimonials';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import FloatingNutritionBg from './components/FloatingNutritionBg';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState('');

  const handleOpenBooking = (programTitle = '') => {
    setSelectedProgram(programTitle);
    setBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingModalOpen(false);
  };

  return (
    <div className="app-root">
      {/* Floating Living Nutrition Whole-Food Ambient Elements */}
      <FloatingNutritionBg />

      {/* Top Sticky Navigation */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Content Sections */}
      <main>
        {/* Cinematic ScrollExpand Showcase - comes in first as the hero experience */}
        <ScrollExpandSection onOpenBooking={handleOpenBooking} />

        {/* Credentials & Institutional Affiliations Bar */}
        <CredentialsBar />


        {/* The 4 Science-Backed Fueling Pillars */}
        <PillarsSection />

        {/* Interactive Feature 1: The Bio-Individual Plate Builder */}
        <InteractivePlate />

        {/* Clinical Framework & Journey: How It Works */}
        <HowItWorks onOpenBooking={handleOpenBooking} />

        {/* In-depth About Shivangi section & Educational Timeline */}
        <AboutShivangi onOpenBooking={handleOpenBooking} />

        {/* Whole Food Micronutrient Vault (featuring ingredients on her counter) */}
        <SuperfoodVault />

        {/* Consultation Programs & High-Performance Tiers */}
        <ServicesSection onOpenBooking={handleOpenBooking} />

        {/* Interactive Feature 3: 60-Second Nutrition Diagnostic Quiz */}
        <NutritionQuiz onOpenBooking={handleOpenBooking} />

        {/* Verified Athlete & Client Testimonials */}
        <Testimonials />

        {/* Frequently Asked Questions */}
        <FAQSection onOpenBooking={handleOpenBooking} />
      </main>

      {/* Footer */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* Interactive Booking / Discovery Consultation Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={handleCloseBooking}
        preselectedProgram={selectedProgram}
      />

      {/* Floating Direct WhatsApp Access */}
      <FloatingWhatsApp />
    </div>
  );
}
