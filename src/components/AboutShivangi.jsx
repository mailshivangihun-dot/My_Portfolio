import React from 'react';
import { 
  GraduationCap, 
  Award, 
  BookOpen, 
  ArrowUpRight, 
  MapPin, 
  Heart
} from 'lucide-react';
import { LinkedinIcon, InstagramIcon } from './SocialIcons';
import { nutritionistProfile } from '../data/nutritionData';
import { useScrollReveal, useParallax } from '../hooks/useScrollAnimations';

export default function AboutShivangi({ onOpenBooking }) {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.15 });
  const parallaxOffset = useParallax(0.08);

  return (
    <section id="about" ref={sectionRef} className="section section-alt" style={{ overflow: 'hidden' }}>
      <div className="container">
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '0.9fr 1.1fr',
            gap: '64px',
            alignItems: 'center',
          }}
          className="about-grid"
        >
          {/* Left Column: Visual frame with 1. Clip-Path Geometric Reveal */}
          <div style={{ position: 'relative', width: '100%', maxWidth: '520px', margin: '0 auto' }}>
            {/* 2. Parallax background decorative frame */}
            <div 
              className="about-bg-frame"
              style={{
                position: 'absolute',
                top: '-16px',
                left: '-16px',
                width: '100%',
                height: '100%',
                borderRadius: '30px',
                background: 'var(--color-forest-light)',
                zIndex: 1,
                transform: `translateY(${parallaxOffset * 0.3}px)`,
                transition: 'transform 0.1s linear',
              }}
            />

            {/* 1. Main Picture Frame with Clip-Path Reveal */}
            <div 
              className={`clip-reveal-poly ${isRevealed ? 'revealed' : ''}`}
              style={{
                position: 'relative',
                zIndex: 2,
                borderRadius: '26px',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-lg)',
                border: 'clamp(3px, 1vw, 6px) solid #FFFFFF',
              }}
            >
              <img 
                src="/shivangi-hun.jpg" 
                alt="Shivangi Hun preparing whole food meals in kitchen"
                className="about-profile-img"
                style={{
                  width: '100%',
                  height: 'clamp(320px, 46vh, 530px)',
                  objectFit: 'cover',
                  objectPosition: 'center 20%',
                }}
              />

              {/* In-image accreditation overlay */}
              <div 
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: 'clamp(14px, 3vw, 24px)',
                  background: 'linear-gradient(to top, rgba(20, 56, 43, 0.95) 0%, rgba(20, 56, 43, 0.4) 65%, transparent 100%)',
                  color: '#FFFFFF',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <MapPin size={16} color="#DEC89A" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: 'clamp(0.74rem, 1.8vw, 0.84rem)', color: '#FAF8F5' }}>
                    Bengaluru, India & Global Virtual Consultations
                  </span>
                </div>
                <h3 style={{ fontSize: 'clamp(1.2rem, 3vw, 1.45rem)', fontWeight: 600, color: '#FFFFFF', margin: 0, fontFamily: 'var(--font-heading)' }}>
                  Shivangi Hun
                </h3>
                <p style={{ fontSize: 'clamp(0.74rem, 1.8vw, 0.84rem)', color: '#DEC89A', margin: 0 }}>
                  Lead Sports Nutritionist, Centre for Sports Science (CSS)
                </p>
              </div>
            </div>

            {/* Floating Persona Pill: Voracious Reader & Conversationalist */}
            <div 
              className="about-persona-pill"
              style={{
                position: 'absolute',
                top: '24px',
                right: '-16px',
                zIndex: 3,
                background: '#FFFFFF',
                borderRadius: '16px',
                padding: 'clamp(8px, 2vw, 12px) clamp(12px, 2vw, 18px)',
                boxShadow: 'var(--shadow-md)',
                border: '1px solid var(--card-border)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                maxWidth: 'calc(100% - 20px)',
              }}
            >
              <div 
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  background: 'var(--color-gold-soft)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-gold)',
                  flexShrink: 0,
                }}
              >
                <BookOpen size={16} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Passions</div>
                <div style={{ fontSize: 'clamp(0.76rem, 1.8vw, 0.85rem)', fontWeight: 700, color: 'var(--text-primary)', wordBreak: 'break-word' }}>Voracious Reader & Conversationalist</div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio, Academic Credentials & Philosophy with 1. Fade/Slide & Staggered Reveals */}
          <div className={`reveal-init stagger-1 ${isRevealed ? 'revealed' : ''}`}>
            <div className="pill-badge pill-badge-forest">
              <Award size={14} />
              <span>MEET YOUR NUTRITIONIST</span>
            </div>

            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '18px' }}>
              Turning Nutritional Biochemistry into <span style={{ fontStyle: 'italic', color: 'var(--color-leaf)' }}>Championship Energy</span>
            </h2>

            <p style={{ fontSize: '1.08rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '22px' }}>
              {nutritionistProfile.bio}
            </p>

            {/* Philosophy Callout Quote in Editorial Serif */}
            <div 
              style={{
                background: '#FFFFFF',
                borderRadius: '0 16px 16px 0',
                padding: '22px 26px',
                boxShadow: 'var(--shadow-sm)',
                marginBottom: '30px',
                border: '1px solid var(--card-border)',
                borderLeftWidth: '4px',
                borderLeftColor: 'var(--color-leaf)',
              }}
            >
              <p style={{ fontFamily: 'var(--font-heading)', fontStyle: 'italic', color: 'var(--text-primary)', fontSize: '1.18rem', lineHeight: 1.5, margin: 0 }}>
                "{nutritionistProfile.philosophy}"
              </p>
              <div style={{ marginTop: '10px', fontSize: '0.84rem', fontWeight: 700, color: 'var(--color-leaf)', fontFamily: 'var(--font-body)' }}>
                — Shivangi Hun, MSc (Loughborough UK)
              </div>
            </div>

            {/* Education Timeline Cards with Staggered Cascade & 2. Draw-on Scroll SVG Indicator */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '34px', position: 'relative' }}>
              {/* Vertical SVG connecting line */}
              <div style={{ position: 'absolute', left: '39px', top: '24px', bottom: '24px', width: '2px', zIndex: 0, pointerEvents: 'none' }}>
                <svg width="2" height="100%" style={{ overflow: 'visible' }}>
                  <line 
                    x1="1" y1="0" x2="1" y2="100%" 
                    stroke="var(--color-leaf)" 
                    strokeWidth="2" 
                    strokeDasharray="400"
                    strokeDashoffset={isRevealed ? 0 : 400}
                    style={{ transition: 'stroke-dashoffset 1.4s cubic-bezier(0.16, 1, 0.3, 1)', opacity: 0.3 }}
                  />
                </svg>
              </div>

              {nutritionistProfile.education.map((edu, index) => (
                <div 
                  key={index}
                  className={`reveal-init stagger-${index + 2} ${isRevealed ? 'revealed' : ''}`}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '14px',
                    padding: '16px 20px',
                    background: '#FFFFFF',
                    borderRadius: '16px',
                    border: '1px solid var(--card-border)',
                    boxShadow: '0 2px 8px rgba(25, 34, 30, 0.02)',
                    position: 'relative',
                    zIndex: 1,
                    transition: 'all 0.25s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateX(4px)';
                    e.currentTarget.style.borderColor = 'var(--color-forest)';
                    e.currentTarget.style.boxShadow = '0 6px 18px rgba(20, 56, 43, 0.06)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateX(0)';
                    e.currentTarget.style.borderColor = 'var(--card-border)';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(25, 34, 30, 0.02)';
                  }}
                >
                  <div 
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      background: 'var(--color-forest-light)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--color-forest)',
                      flexShrink: 0,
                    }}
                  >
                    <GraduationCap size={20} />
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <h4 style={{ fontSize: '1.02rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0, fontFamily: 'var(--font-heading)' }}>
                        {edu.degree}
                      </h4>
                      <span style={{ fontSize: '0.72rem', background: 'var(--color-forest-light)', color: 'var(--color-forest)', padding: '2px 8px', borderRadius: '4px', fontWeight: 700 }}>
                        {edu.year}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-forest)', margin: '2px 0' }}>
                      {edu.institution}
                    </div>
                    <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: 0 }}>
                      {edu.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="about-actions-row" style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <button
                onClick={() => onOpenBooking('About Section Consultation')}
                className="btn btn-primary"
              >
                <span>Book 1-on-1 Consultation</span>
                <ArrowUpRight size={18} />
              </button>

              <a
                href={nutritionistProfile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                <LinkedinIcon size={18} color="#0077b5" />
                <span>View LinkedIn Profile</span>
              </a>

              <a
                href={nutritionistProfile.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                <InstagramIcon size={18} color="#E1306C" />
                <span>Instagram @curlygirlinsports</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
        @media (max-width: 640px) {
          .about-bg-frame {
            top: -6px !important;
            left: -6px !important;
            border-radius: 20px !important;
          }
          .about-persona-pill {
            right: 8px !important;
            top: 14px !important;
          }
          .about-actions-row {
            flex-direction: column;
            width: 100%;
          }
          .about-actions-row .btn {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
