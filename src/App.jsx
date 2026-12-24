import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ScrollExpandSection from './components/ScrollExpandSection';
import HowItWorks from './components/HowItWorks';
import AboutShivangi from './components/AboutShivangi';
import MyStories from './components/MyStories';
import ServicesSection from './components/ServicesSection';
import NutritionQuiz from './components/NutritionQuiz';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import DnaKitPage from './components/DnaKitPage';
import { DNA_KIT_PATH, PUBLIC_PAGES, getViewFromLocation } from './lib/pageRoutes';

// Lazy-load AdminDashboard so regular visitors don't load admin portal chunks upfront
const AdminDashboard = React.lazy(() => import('./components/AdminDashboard'));

// initialView is set when prerendering, where there is no address to read
export default function App({ initialView }) {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState('');
  const [currentView, setCurrentView] = useState(() => initialView ?? getViewFromLocation());

  // Follow the address when it changes (back/forward, #dashboard, old #dna-kit links)
  useEffect(() => {
    const handleLocationChange = () => {
      const { hash } = window.location;
      setCurrentView(getViewFromLocation());
      if (currentView !== 'dna-kit' && (hash === '#dna-kit' || hash === '#book-dna')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, [currentView]);

  useEffect(() => {
    document.title = (PUBLIC_PAGES[currentView] || PUBLIC_PAGES.site).title;
  }, [currentView]);

  const navigate = (url, view) => {
    window.history.pushState(null, '', url);
    setCurrentView(view);
  };

  const handleOpenBooking = (programTitle = '') => {
    setSelectedProgram(programTitle);
    setBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingModalOpen(false);
  };

  const handleOpenDnaPage = () => {
    navigate(DNA_KIT_PATH, 'dna-kit');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExitDnaPage = () => {
    navigate('/#services', 'site');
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
    navigate('/', 'site');
  };

  const handleNavigateHomeFromNav = (href) => {
    if (currentView !== 'site') {
      navigate(`/${href || ''}`, 'site');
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
