import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ScrollExpandSection from './components/ScrollExpandSection';
import HowItWorks from './components/HowItWorks';
import AboutShivangi from './components/AboutShivangi';
import MyStories from './components/MyStories';
import ServicesSection from './components/ServicesSection';
import NutritionQuiz from './components/NutritionQuiz';
import Testimonials from './components/Testimonials';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import FloatingNutritionBg from './components/FloatingNutritionBg';
import DnaKitPage from './components/DnaKitPage';

// Lazy-load AdminDashboard so regular visitors don't load admin portal chunks upfront
const AdminDashboard = React.lazy(() => import('./components/AdminDashboard'));

function isDnaRoute(hash) {
  return hash === '#dna-kit' || hash === '#book-dna' || hash.startsWith('#dna-');
}

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState('');
  const [currentView, setCurrentView] = useState(() => {
    const hash = window.location.hash;
    if (hash === '#dashboard' || hash === '#admin') return 'dashboard';
    if (isDnaRoute(hash)) return 'dna-kit';
    return 'site';
  });

  // Listen to hash changes for deep linking (#dashboard, #dna-kit, etc.)
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === '#dashboard' || hash === '#admin') {
        setCurrentView('dashboard');
      } else if (isDnaRoute(hash)) {
        if (currentView !== 'dna-kit') {
          setCurrentView('dna-kit');
          if (hash === '#dna-kit' || hash === '#book-dna') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }
      } else if (currentView !== 'site') {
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

  const handleOpenDnaPage = () => {
    window.location.hash = '#dna-kit';
    setCurrentView('dna-kit');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExitDnaPage = () => {
    window.location.hash = '#services';
    setCurrentView('site');
    setTimeout(() => {
      const el = document.getElementById('services');
      if (el) {
        const navHeight = 84;
        const targetPos = el.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 60);
  };

  const handleExitDashboard = () => {
    window.location.hash = '';
    setCurrentView('site');
  };

  const handleNavigateHomeFromNav = (href) => {
    if (currentView !== 'site') {
      window.location.hash = href || '';
      setCurrentView('site');
      setTimeout(() => {
        if (!href || href === '#') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const target = document.querySelector(href);
        if (target) {
          const navHeight = 84;
          const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;
          window.scrollTo({ top: targetPos, behavior: 'smooth' });
        }
      }, 60);
    } else {
      if (!href || href === '#') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.querySelector(href);
      if (target) {
        const navHeight = 84;
        const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    }
  };

  // Dedicated View 1: DNA Kit & Sports Genomics Portal Page
  if (currentView === 'dna-kit') {
    return (
      <DnaKitPage
        onExit={handleExitDnaPage}
      />
    );
  }

  // Dedicated View 2: Practitioner Admin Dashboard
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
      <Navbar
        onOpenBooking={handleOpenBooking}
        onNavigateHome={handleNavigateHomeFromNav}
      />

      {/* Main Content Sections */}
      <main>
        {/* Cinematic ScrollExpand Showcase - comes in first as the hero experience */}
        <ScrollExpandSection onOpenBooking={handleOpenBooking} />

        {/* Clinical Framework & Journey: How It Works */}
        <HowItWorks onOpenBooking={handleOpenBooking} />

        {/* In-depth About Shivangi section & Educational Timeline */}
        <AboutShivangi onOpenBooking={handleOpenBooking} />

        {/* Dynamic Practitioner Stories & Athlete Case Studies */}
        <MyStories onOpenBooking={handleOpenBooking} />

        {/* Consultation Programs & High-Performance Tiers & DNA Testing */}
        <ServicesSection
          onOpenBooking={handleOpenBooking}
          onOpenDnaPage={handleOpenDnaPage}
        />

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
    </div>
  );
}
