import React, { useState, useEffect } from 'react';
import { Leaf, Calendar, Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';

export default function Navbar({ onOpenBooking }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'The 4 Pillars', href: '#pillars' },
    { name: 'Fuel Plate', href: '#plate-builder' },
    { name: 'Macro Engine', href: '#calculator' },
    { name: 'Whole Foods', href: '#superfoods' },
    { name: 'Programs', href: '#services' },
    { name: 'Stories', href: '#testimonials' },
  ];

  return (
    <header 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'all 0.3s ease',
        background: isScrolled 
          ? 'rgba(250, 248, 245, 0.94)' 
          : 'rgba(250, 248, 245, 0.8)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: isScrolled 
          ? '1px solid rgba(232, 227, 218, 0.95)' 
          : '1px solid rgba(232, 227, 218, 0.6)',
        padding: isScrolled ? '14px 0' : '20px 0',
        boxShadow: isScrolled ? '0 4px 20px rgba(25, 34, 30, 0.04)' : 'none',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Brand Logo */}
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
          <div 
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: 'var(--color-forest)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(20, 56, 43, 0.25)',
              position: 'relative',
            }}
          >
            <Leaf size={20} color="#FAF8F5" />
            <span 
              style={{
                position: 'absolute',
                top: '-2px',
                right: '-2px',
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: 'var(--color-gold)',
                border: '1.5px solid #FAF8F5'
              }}
            />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span 
                style={{ 
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.35rem', 
                  fontWeight: 600, 
                  color: 'var(--text-primary)', 
                  letterSpacing: '-0.01em',
                  lineHeight: 1.1,
                }}
              >
                Shivangi Hun
              </span>
              <span 
                style={{
                  fontSize: '0.66rem',
                  padding: '2px 7px',
                  borderRadius: '4px',
                  background: 'var(--color-forest-light)',
                  color: 'var(--color-forest)',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                }}
              >
                MSc UK
              </span>
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600, marginTop: '2px' }}>
              Lead Sports Nutritionist & Dietitian
            </div>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '30px' }} className="desktop-nav">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              style={{
                fontSize: '0.92rem',
                fontWeight: 500,
                color: 'var(--text-secondary)',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-forest)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Button & Mobile Menu Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <button
            onClick={() => onOpenBooking('Navbar Header')}
            className="btn btn-primary"
            style={{
              padding: '11px 22px',
              fontSize: '0.88rem',
              display: 'inline-flex',
            }}
          >
            <Calendar size={16} />
            <span>Book Consultation</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-toggle"
            aria-label="Toggle navigation"
            style={{
              display: 'none',
              background: '#FFFFFF',
              border: '1px solid var(--card-border)',
              borderRadius: '10px',
              padding: '8px',
              color: 'var(--text-primary)',
            }}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div 
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: '#FAF8F5',
            borderBottom: '1px solid var(--card-border)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            boxShadow: '0 16px 36px rgba(0,0,0,0.08)'
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                fontSize: '1.05rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
                padding: '8px 0',
                borderBottom: '1px solid var(--card-border)'
              }}
            >
              {link.name}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenBooking('Mobile Menu');
            }}
            className="btn btn-primary"
            style={{ marginTop: '8px', width: '100%' }}
          >
            <Calendar size={18} />
            <span>Book 1-on-1 Consultation</span>
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 960px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: flex !important;
          }
        }
      `}</style>
    </header>
  );
}
