import React from 'react';
import { Leaf, MapPin, Mail, Phone, ArrowUp, Heart } from 'lucide-react';
import { LinkedinIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons';
import { nutritionistProfile } from '../data/nutritionData';

export default function Footer({ onOpenBooking, onOpenDashboard }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer 
      style={{
        background: '#0E261D',
        color: '#FAF8F5',
        paddingTop: '80px',
        paddingBottom: '40px',
        borderTop: '1px solid rgba(222, 200, 154, 0.2)',
        position: 'relative',
      }}
    >
      <div className="container">
        {/* Top Call to Action Banner */}
        <div 
          style={{
            background: 'linear-gradient(135deg, rgba(42, 126, 75, 0.15) 0%, rgba(194, 120, 3, 0.12) 100%)',
            border: '1px solid rgba(42, 126, 75, 0.35)',
            borderRadius: '24px',
            padding: 'clamp(24px, 4vw, 44px) clamp(20px, 4vw, 48px)',
            marginBottom: 'clamp(36px, 6vw, 64px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '24px',
          }}
          className="footer-cta-card"
        >
          <div>
            <span style={{ fontSize: '0.78rem', color: '#FAD02C', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              READY TO ELEVATE YOUR FUELING?
            </span>
            <h3 style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.1rem)', fontWeight: 600, color: '#FAF8F5', marginTop: '6px', marginBottom: '8px', fontFamily: 'var(--font-heading)', wordWrap: 'break-word' }}>
              Start Your Bio-Individual Nutrition Protocol
            </h3>
            <p style={{ color: '#D5DDD8', fontSize: 'clamp(0.9rem, 2vw, 0.98rem)', margin: 0, maxWidth: '580px' }}>
              Whether you need race-day glycogen optimization, body recomposition, or clinical gut therapy.
            </p>
          </div>

          <button
            onClick={() => onOpenBooking('Footer CTA')}
            className="btn"
            style={{ 
              background: 'linear-gradient(135deg, var(--color-leaf) 0%, #1B6339 100%)', 
              color: '#FFFFFF',
              padding: 'clamp(12px, 3vw, 16px) clamp(20px, 4vw, 36px)', 
              fontSize: 'clamp(0.9rem, 2vw, 1rem)',
              fontWeight: 700,
              border: 'none',
              borderRadius: '999px',
              boxShadow: '0 8px 24px rgba(42, 126, 75, 0.4)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
          >
            <span>Book Consultation Today</span>
          </button>
        </div>

        {/* 4 Column Footer Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
            gap: '40px',
            marginBottom: '60px',
          }}
          className="footer-grid"
        >
          {/* Col 1: Brand & Bio */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
              <div 
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: 'var(--color-leaf)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  boxShadow: '0 4px 12px rgba(42, 126, 75, 0.35)',
                }}
              >
                <Leaf size={20} />
              </div>
              <span style={{ fontSize: '1.4rem', fontWeight: 600, color: '#FAF8F5', letterSpacing: '-0.01em', fontFamily: 'var(--font-heading)' }}>
                Shivangi Hun
              </span>
            </div>
            <p style={{ color: '#D5DDD8', fontSize: '0.9rem', lineHeight: 1.65, marginBottom: '22px' }}>
              Lead Sports Nutritionist at Centre for Sports Science (CSS), Sree Kanteerava Stadium. 
              MSc Sports & Clinical Nutrition (Loughborough University, UK). Empowering peak physical vitality through nutritional biochemistry.
            </p>

            <div style={{ display: 'flex', gap: '12px' }}>
              <a
                href={nutritionistProfile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: 'rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FAF8F5',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = '#0077b5')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)')}
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon size={18} />
              </a>

              <a
                href={nutritionistProfile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: 'rgba(37, 211, 102, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#25D366',
                  border: '1px solid rgba(37, 211, 102, 0.35)',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#25D366';
                  e.currentTarget.style.color = '#FFFFFF';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(37, 211, 102, 0.15)';
                  e.currentTarget.style.color = '#25D366';
                }}
                aria-label={`Chat on WhatsApp: ${nutritionistProfile.whatsappNumber}`}
              >
                <WhatsAppIcon size={18} />
              </a>

              <a
                href={`mailto:${nutritionistProfile.email}`}
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: 'rgba(222, 200, 154, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#DEC89A',
                  border: '1px solid rgba(222, 200, 154, 0.35)',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#DEC89A';
                  e.currentTarget.style.color = '#0b1912';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(222, 200, 154, 0.15)';
                  e.currentTarget.style.color = '#DEC89A';
                }}
                aria-label={`Email Shivangi Hun: ${nutritionistProfile.email}`}
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 style={{ fontSize: '0.88rem', fontWeight: 700, color: '#DEC89A', marginBottom: '18px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Navigation
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <a href="#about" style={{ color: '#D5DDD8', fontSize: '0.9rem', transition: 'color 0.2s ease' }} onMouseEnter={(e) => e.target.style.color = '#FFFFFF'} onMouseLeave={(e) => e.target.style.color = '#D5DDD8'}>About Shivangi</a>
              <a href="#how-it-works" style={{ color: '#D5DDD8', fontSize: '0.9rem', transition: 'color 0.2s ease' }} onMouseEnter={(e) => e.target.style.color = '#FFFFFF'} onMouseLeave={(e) => e.target.style.color = '#D5DDD8'}>How It Works</a>
              <a href="#superfoods" style={{ color: '#D5DDD8', fontSize: '0.9rem', transition: 'color 0.2s ease' }} onMouseEnter={(e) => e.target.style.color = '#FFFFFF'} onMouseLeave={(e) => e.target.style.color = '#D5DDD8'}>Whole Food Vault</a>
              <a href="#faq" style={{ color: '#D5DDD8', fontSize: '0.9rem', transition: 'color 0.2s ease' }} onMouseEnter={(e) => e.target.style.color = '#FFFFFF'} onMouseLeave={(e) => e.target.style.color = '#D5DDD8'}>FAQ</a>
              <a 
                href="#dashboard" 
                onClick={(e) => { e.preventDefault(); if (onOpenDashboard) onOpenDashboard(); else window.location.hash = '#dashboard'; }}
                style={{ color: '#DEC89A', fontSize: '0.88rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px', transition: 'color 0.2s ease', marginTop: '6px' }}
                onMouseEnter={(e) => e.target.style.color = '#FFFFFF'}
                onMouseLeave={(e) => e.target.style.color = '#DEC89A'}
              >
                🔒 Practitioner Portal (PIN)
              </a>
            </div>
          </div>

          {/* Col 3: Programs */}
          <div>
            <h4 style={{ fontSize: '0.88rem', fontWeight: 700, color: '#DEC89A', marginBottom: '18px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Programs
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <span style={{ color: '#D5DDD8', fontSize: '0.9rem' }}>Elite Athlete Fueling</span>
              <span style={{ color: '#D5DDD8', fontSize: '0.9rem' }}>Metabolic & Fat Loss Recomp</span>
              <span style={{ color: '#D5DDD8', fontSize: '0.9rem' }}>Clinical & Gut Restoration</span>
              <span style={{ color: '#D5DDD8', fontSize: '0.9rem' }}>60-Min Strategy Deep Dive</span>
            </div>
          </div>

          {/* Col 4: Location & Contact */}
          <div>
            <h4 style={{ fontSize: '0.88rem', fontWeight: 700, color: '#DEC89A', marginBottom: '18px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Clinical Practice & Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.88rem', color: '#D5DDD8' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <MapPin size={18} color="#DEC89A" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>Centre for Sports Science (CSS), Sree Kanteerava Stadium, Kasturba Road, Bengaluru, India</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: '#DEC89A', fontWeight: 700 }}>🌐 Virtual:</span>
                <span>Worldwide via Encrypted HD Video</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Mail size={18} color="#DEC89A" style={{ flexShrink: 0 }} />
                <a
                  href={`mailto:${nutritionistProfile.email}`}
                  style={{ color: '#D5DDD8', textDecoration: 'none', transition: 'color 0.2s ease' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#D5DDD8')}
                >
                  {nutritionistProfile.email}
                </a>
              </div>
              <div>
                <a
                  href={nutritionistProfile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '9px 16px',
                    borderRadius: '12px',
                    background: 'rgba(37, 211, 102, 0.14)',
                    border: '1px solid rgba(37, 211, 102, 0.35)',
                    color: '#25D366',
                    fontWeight: 600,
                    fontSize: '0.88rem',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                    marginTop: '4px',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#25D366';
                    e.currentTarget.style.color = '#FFFFFF';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(37, 211, 102, 0.14)';
                    e.currentTarget.style.color = '#25D366';
                  }}
                >
                  <WhatsAppIcon size={18} />
                  <span>WhatsApp: {nutritionistProfile.whatsappNumber}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Disclaimer */}
        <div 
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            fontSize: '0.82rem',
            color: '#A2B0A9',
          }}
        >
          <div>
            © {new Date().getFullYear()} Shivangi Hun Nutrition & Sports Science. All rights reserved.
          </div>

          <div>
            <span>Evidence-Based Nutritional Practice</span>
          </div>

          <button
            onClick={scrollToTop}
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: '8px',
              padding: '6px 14px',
              color: '#FAF8F5',
              fontSize: '0.78rem',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
            }}
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .footer-cta-card {
            text-align: center;
            justify-content: center !important;
          }
        }
        @media (max-width: 600px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
