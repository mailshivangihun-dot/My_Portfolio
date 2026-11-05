import React, { useState, useEffect } from 'react';
import { Leaf, MapPin, ArrowUp, Dna } from 'lucide-react';
import { LinkedinIcon, InstagramIcon } from './SocialIcons';
import { nutritionistProfile } from '../data/nutritionData';
import { getStoredPrograms, fetchProgramsFromSupabase } from '../lib/programsService';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onOpenBooking: _onOpenBooking }) {
  const [footerPrograms, setFooterPrograms] = useState(() => getStoredPrograms());

  useEffect(() => {
    fetchProgramsFromSupabase().then((res) => {
      if (res && res.length > 0) {
        setFooterPrograms(res);
      }
    });
  }, []);

  useEffect(() => {
    const handleUpdate = () => {
      setFooterPrograms(getStoredPrograms());
    };
    window.addEventListener('programs_updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener('programs_updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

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
              Whether you need race-day glycogen optimization, body recomposition, or clinical DNA testing.
            </p>
          </div>

          <a
            href="#services"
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
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.3s ease',
            }}
          >
            <span>Explore Programs & Services</span>
          </a>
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
                  background: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 14px rgba(0, 0, 0, 0.28)',
                  flexShrink: 0,
                }}
              >
                <img
                  src="/sh-logo.png"
                  alt="Shivangi Hun"
                  style={{ width: '30px', height: '30px', objectFit: 'contain', display: 'block' }}
                />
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
                href={nutritionistProfile.instagramUrl}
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
                onMouseEnter={(e) => (e.currentTarget.style.background = '#E1306C')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)')}
                aria-label="Instagram Profile @curlygirlinsports"
              >
                <InstagramIcon size={18} />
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
              <a href="#my-stories" style={{ color: '#D5DDD8', fontSize: '0.9rem', transition: 'color 0.2s ease' }} onMouseEnter={(e) => e.target.style.color = '#FFFFFF'} onMouseLeave={(e) => e.target.style.color = '#D5DDD8'}>My Stories</a>
              <a href="#how-it-works" style={{ color: '#D5DDD8', fontSize: '0.9rem', transition: 'color 0.2s ease' }} onMouseEnter={(e) => e.target.style.color = '#FFFFFF'} onMouseLeave={(e) => e.target.style.color = '#D5DDD8'}>How It Works</a>
              <a href="#services" style={{ color: '#D5DDD8', fontSize: '0.9rem', transition: 'color 0.2s ease' }} onMouseEnter={(e) => e.target.style.color = '#FFFFFF'} onMouseLeave={(e) => e.target.style.color = '#D5DDD8'}>Programs & Services</a>
              <a href="#testimonials" style={{ color: '#D5DDD8', fontSize: '0.9rem', transition: 'color 0.2s ease' }} onMouseEnter={(e) => e.target.style.color = '#FFFFFF'} onMouseLeave={(e) => e.target.style.color = '#D5DDD8'}>Review</a>
              <a href="#faq" style={{ color: '#D5DDD8', fontSize: '0.9rem', transition: 'color 0.2s ease' }} onMouseEnter={(e) => e.target.style.color = '#FFFFFF'} onMouseLeave={(e) => e.target.style.color = '#D5DDD8'}>FAQ</a>
            </div>
          </div>

          {/* Col 3: Programs & Services */}
          <div>
            <h4 style={{ fontSize: '0.88rem', fontWeight: 700, color: '#DEC89A', marginBottom: '18px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Programs & Services
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {(footerPrograms || []).filter(p => p.published !== false).slice(0, 4).map((p) => (
                <a
                  key={p.id}
                  href="#services"
                  style={{ color: '#D5DDD8', fontSize: '0.9rem', transition: 'color 0.2s ease' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#DEC89A'}
                  onMouseLeave={e => e.currentTarget.style.color = '#D5DDD8'}
                >
                  {p.title}
                </a>
              ))}
              <a
                href="#dna-kit"
                style={{ color: '#FAD02C', fontSize: '0.9rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px', transition: 'color 0.2s ease' }}
                onMouseEnter={e => e.currentTarget.style.color = '#FFFFFF'}
                onMouseLeave={e => e.currentTarget.style.color = '#FAD02C'}
              >
                <Dna size={14} />
                <span>Sports DNA Kit</span>
              </a>
            </div>
          </div>

          {/* Col 4: Location & Practice */}
          <div>
            <h4 style={{ fontSize: '0.88rem', fontWeight: 700, color: '#DEC89A', marginBottom: '18px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Clinical Practice & Inquiries
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.88rem', color: '#D5DDD8' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <MapPin size={18} color="#DEC89A" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>Centre for Sports Science (CSS), Gate No. 8, Sree Kanteerava Stadium, Kasturba Road, Bengaluru, India</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: '#DEC89A', fontWeight: 700 }}>🌐 Virtual:</span>
                <span>Worldwide via Encrypted HD Video</span>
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
            © {CURRENT_YEAR} Shivangi Hun Nutrition & Sports Science. All rights reserved.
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
