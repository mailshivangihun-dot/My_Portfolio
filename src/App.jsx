import React, { useState } from 'react';
import Navbar from './components/Navbar';
import CredentialsBar from './components/CredentialsBar';
import ScrollExpandSection from './components/ScrollExpandSection';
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

// Lazy-load AdminDashboard so regular visitors don't load admin portal chunks upfront
const AdminDashboard = React.lazy(() => import('./components/AdminDashboard'));

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState('');
  const [currentView, setCurrentView] = useState(() => {
    return window.location.hash === '#dashboard' || window.location.hash === '#admin' ? 'dashboard' : 'site';
  });

  // Listen to hash change so visiting #dashboard or clicking links opens dashboard
  React.useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === '#dashboard' || window.location.hash === '#admin') {
        setCurrentView('dashboard');
      } else if (currentView === 'dashboard') {
        setCurrentView('site');
      }
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, [currentView]);

  const handleOpenBooking = (programTitle = '') => {
    setSelectedProgram(programTitle);
    setBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingModalOpen(false);
  };

  const handleOpenDashboard = () => {
    window.location.hash = '#dashboard';
    setCurrentView('dashboard');
  };

  const handleExitDashboard = () => {
    window.location.hash = '';
    setCurrentView('site');
  };

  // If in dashboard view, render full-screen Admin Dashboard (with Practitioner Authentication)
  if (currentView === 'dashboard') {
    return (
      <React.Suspense
        fallback={
          <div
            style={{
              minHeight: '100vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#0E261C',
              color: '#DEC89A',
              fontFamily: 'system-ui, sans-serif',
              fontWeight: 600,
            }}
          >
            Loading Practitioner Portal...
          </div>
        }
      >
        <AdminDashboard onExit={handleExitDashboard} />
      </React.Suspense>
    );
  }

  return (
    <div className="app-root">
      {/* Floating Living Nutrition Whole-Food Ambient Elements */}
      <FloatingNutritionBg />

      {/* Top Sticky Navigation */}
      <Navbar onOpenBooking={handleOpenBooking} onOpenDashboard={handleOpenDashboard} />

      {/* Main Content Sections */}
      <main>
        {/* Cinematic ScrollExpand Showcase - comes in first as the hero experience */}
        <ScrollExpandSection onOpenBooking={handleOpenBooking} />

        {/* Credentials & Institutional Affiliations Bar */}
        <CredentialsBar />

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
      <Footer onOpenBooking={handleOpenBooking} onOpenDashboard={handleOpenDashboard} />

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
