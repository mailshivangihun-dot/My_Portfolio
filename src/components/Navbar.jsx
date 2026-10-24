import React, { useState, useEffect } from 'react';
import { Leaf, Calendar, Menu, X, ArrowUpRight, Lock } from 'lucide-react';
import { useScrollProgress, useSmartNavigation } from '../hooks/useScrollAnimations';
import './Navbar.css';

export default function Navbar({ onOpenBooking, onOpenDashboard }) {
  const { visible: navVisible, isScrolled } = useSmartNavigation();
  const scrollProgress = useScrollProgress();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Whole Foods', href: '#superfoods' },
    { name: 'Programs', href: '#services' },
    { name: 'Stories', href: '#testimonials' },
  ];

  useEffect(() => {
    const sectionIds = ['how-it-works', 'about', 'superfoods', 'services', 'testimonials'];

    const handleScroll = () => {
      const scrollY = window.scrollY;

      if (scrollY < 200) {
        setActiveSection('');
        return;
      }

      const threshold = 180;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= threshold && rect.bottom >= 60) {
            setActiveSection(`#${sectionIds[i]}`);
            return;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      const navHeight = 84;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* 2. Scroll-Linked Progressive Reading Progress Bar */}
      <div 
        className="reading-progress-bar" 
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin="0"
        aria-valuemax="100"
      />

      {/* 4. Sticky Magnetic Smart Navigation */}
      <header 
        className={`nav-header ${isScrolled ? 'nav-header-scrolled' : 'nav-header-top'} ${navVisible ? 'nav-visible' : 'nav-hidden'}`}
      >
      <div className="nav-container">
        {/* Brand Identity */}
        <a 
          href="#" 
          onClick={(e) => handleNavClick(e, '#')}
          className="nav-brand"
        >
          <div className="nav-brand-logo">
            <Leaf size={21} className="nav-leaf-icon" />
            <span className="nav-gold-dot" />
          </div>
          <div className="nav-brand-text">
            <div className="nav-brand-name-row">
              <span className="nav-brand-name">Shivangi Hun</span>
              <span className="nav-badge-uk">MSc UK</span>
            </div>
            <div className="nav-brand-subtitle">
              Sports Nutritionist & Dietitian
            </div>
          </div>
        </a>

        {/* Centered Floating Nav Dock with Spaced Words */}
        <div className="nav-dock-container">
          <nav className="nav-dock" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`nav-link-pill ${isActive ? 'active' : ''}`}
                >
                  {isActive && <span className="nav-link-dot" />}
                  <span>{link.name}</span>
                </a>
              );
            })}
          </nav>
        </div>

        {/* Action CTAs */}
        <div className="nav-cta-wrapper">
          <button
            onClick={() => onOpenBooking('Navbar Header')}
            className="nav-cta-btn"
          >
            <span className="nav-cta-beam" />
            <Calendar size={16} className="nav-cta-cal-icon" />
            <span className="nav-cta-text">Book Consultation</span>
            <ArrowUpRight size={14} className="nav-cta-arrow-icon" />
          </button>

          {/* Discreet Nutritionist Portal Lock Button */}
          <button
            onClick={onOpenDashboard}
            className="nav-portal-icon-btn"
            title="Nutritionist Dashboard (PIN Protected)"
            aria-label="Practitioner Portal"
            style={{
              background: 'rgba(20, 56, 43, 0.08)',
              border: '1px solid rgba(20, 56, 43, 0.15)',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              minWidth: '40px',
              minHeight: '40px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-forest)',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--color-forest)';
              e.currentTarget.style.color = '#DEC89A';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(20, 56, 43, 0.08)';
              e.currentTarget.style.color = 'var(--color-forest)';
            }}
          >
            <Lock size={15} />
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="nav-mobile-toggle"
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="nav-mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile Navigation Menu">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`nav-mobile-link ${isActive ? 'active' : ''}`}
              >
                <span>{link.name}</span>
                <ArrowUpRight size={16} style={{ opacity: 0.5 }} />
              </a>
            );
          })}
          
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenDashboard();
            }}
            className="nav-mobile-portal-link"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 6px',
              background: 'none',
              border: 'none',
              borderBottom: '1px solid var(--card-border)',
              color: 'var(--color-forest)',
              fontSize: '0.96rem',
              fontWeight: 600,
              cursor: 'pointer',
              width: '100%',
              textAlign: 'left',
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Lock size={15} />
              <span>Practitioner Portal (PIN)</span>
            </span>
            <ArrowUpRight size={16} style={{ opacity: 0.5 }} />
          </button>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenBooking('Mobile Menu');
            }}
            className="btn btn-primary"
            style={{ marginTop: '12px', width: '100%', padding: '14px', minHeight: '46px' }}
          >
            <Calendar size={18} />
            <span>Book 1-on-1 Consultation</span>
          </button>
        </div>
      )}
    </header>
    </>
  );
}
