import React from 'react';
import { Leaf, MapPin, Mail, Phone, ArrowUp, Heart } from 'lucide-react';
import { LinkedinIcon, InstagramIcon } from './SocialIcons';
import { nutritionistProfile } from '../data/nutritionData';

export default function Footer({ onOpenBooking }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer 
      style={{
        background: '#04120c',
        color: '#ffffff',
        paddingTop: '80px',
        paddingBottom: '36px',
        borderTop: '1px solid rgba(46, 196, 182, 0.15)',
        position: 'relative',
      }}
    >
      <div className="container">
        {/* Top Call to Action Banner */}
        <div 
          style={{
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(245, 158, 11, 0.1) 100%)',
            border: '1px solid rgba(46, 196, 182, 0.3)',
            borderRadius: '24px',
            padding: '42px 48px',
            marginBottom: '64px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '24px',
          }}
          className="footer-cta-card"
        >
          <div>
            <span style={{ fontSize: '0.8rem', color: '#34d399', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              READY TO ELEVATE YOUR FUELING?
            </span>
            <h3 style={{ fontSize: '2rem', fontWeight: 800, color: '#ffffff', marginTop: '6px', marginBottom: '8px' }}>
              Start Your Bio-Individual Nutrition Protocol
            </h3>
            <p style={{ color: '#cbd5e1', fontSize: '0.96rem', margin: 0, maxWidth: '580px' }}>
              Whether you need race-day glycogen optimization, body recomposition, or clinical gut therapy.
            </p>
          </div>

          <button
            onClick={() => onOpenBooking('Footer CTA')}
            className="btn btn-primary"
            style={{ padding: '16px 36px', fontSize: '1.05rem' }}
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
                  background: '#10b981',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                }}
              >
                <Leaf size={20} />
              </div>
              <span style={{ fontSize: '1.3rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em' }}>
                SHIVANGI HUN
              </span>
            </div>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '20px' }}>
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
                  color: '#ffffff',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  transition: 'background 0.2s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = '#0077b5')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)')}
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon size={18} />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 style={{ fontSize: '0.98rem', fontWeight: 700, color: '#ffffff', marginBottom: '18px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Explore
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <a href="#about" style={{ color: '#94a3b8', fontSize: '0.9rem', transition: 'color 0.2s ease' }} onMouseEnter={(e) => e.target.style.color = '#34d399'} onMouseLeave={(e) => e.target.style.color = '#94a3b8'}>About Shivangi</a>
              <a href="#pillars" style={{ color: '#94a3b8', fontSize: '0.9rem', transition: 'color 0.2s ease' }} onMouseEnter={(e) => e.target.style.color = '#34d399'} onMouseLeave={(e) => e.target.style.color = '#94a3b8'}>4 Science Pillars</a>
              <a href="#plate-builder" style={{ color: '#94a3b8', fontSize: '0.9rem', transition: 'color 0.2s ease' }} onMouseEnter={(e) => e.target.style.color = '#34d399'} onMouseLeave={(e) => e.target.style.color = '#94a3b8'}>Interactive Fuel Plate</a>
              <a href="#calculator" style={{ color: '#94a3b8', fontSize: '0.9rem', transition: 'color 0.2s ease' }} onMouseEnter={(e) => e.target.style.color = '#34d399'} onMouseLeave={(e) => e.target.style.color = '#94a3b8'}>Macro & Fuel Engine</a>
              <a href="#superfoods" style={{ color: '#94a3b8', fontSize: '0.9rem', transition: 'color 0.2s ease' }} onMouseEnter={(e) => e.target.style.color = '#34d399'} onMouseLeave={(e) => e.target.style.color = '#94a3b8'}>Whole Food Vault</a>
            </div>
          </div>

          {/* Col 3: Programs */}
          <div>
            <h4 style={{ fontSize: '0.98rem', fontWeight: 700, color: '#ffffff', marginBottom: '18px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Programs
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Elite Athlete Fueling</span>
              <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Metabolic & Fat Loss Recomp</span>
              <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Clinical & Gut Restoration</span>
              <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>60-Min Strategy Deep Dive</span>
              <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Corporate Wellness Keynotes</span>
            </div>
          </div>

          {/* Col 4: Location & Clinic */}
          <div>
            <h4 style={{ fontSize: '0.98rem', fontWeight: 700, color: '#ffffff', marginBottom: '18px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Clinical Locations
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.88rem', color: '#94a3b8' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <MapPin size={18} color="#34d399" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>Centre for Sports Science (CSS), Sree Kanteerava Stadium, Kasturba Road, Bengaluru, India</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ color: '#fbbf24', fontWeight: 700 }}>🌐 Virtual Practice:</span>
                <span>Worldwide via Encrypted HD Video</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Disclaimer */}
        <div 
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            paddingTop: '28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            fontSize: '0.82rem',
            color: '#64748b',
          }}
        >
          <div>
            © {new Date().getFullYear()} Shivangi Hun Nutrition & Sports Science. All rights reserved.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span>Crafted with science & vitality</span>
          </div>

          <button
            onClick={scrollToTop}
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '8px',
              padding: '6px 12px',
              color: '#ffffff',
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
