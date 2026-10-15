import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Flame, 
  Award, 
  Trophy, 
  GraduationCap, 
  CheckCircle,
  Activity,
  HeartHandshake
} from 'lucide-react';
import FloatingNutritionBg from './FloatingNutritionBg';

export default function Hero({ onOpenBooking }) {
  return (
    <section 
      style={{
        position: 'relative',
        minHeight: '100vh',
        paddingTop: '130px',
        paddingBottom: '80px',
        background: 'radial-gradient(ellipse at 80% 20%, rgba(16, 185, 129, 0.22) 0%, rgba(6, 24, 17, 0.98) 60%), #061811',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <FloatingNutritionBg />

      {/* Ambient background glows */}
      <div 
        style={{
          position: 'absolute',
          top: '15%',
          left: '5%',
          width: '380px',
          height: '380px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(46, 196, 182, 0.15) 0%, transparent 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }}
      />
      <div 
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '10%',
          width: '420px',
          height: '420px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(245, 158, 11, 0.12) 0%, transparent 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '1.15fr 0.85fr',
            gap: '48px',
            alignItems: 'center',
          }}
          className="hero-grid"
        >
          {/* Left Hero Content */}
          <div>
            {/* Top pill status */}
            <div 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 18px',
                borderRadius: '999px',
                background: 'rgba(16, 185, 129, 0.14)',
                border: '1px solid rgba(16, 185, 129, 0.35)',
                color: '#34d399',
                fontSize: '0.85rem',
                fontWeight: 600,
                letterSpacing: '0.04em',
                marginBottom: '24px',
                boxShadow: '0 4px 16px rgba(16, 185, 129, 0.15)',
              }}
            >
              <span 
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#10b981',
                  boxShadow: '0 0 10px #10b981',
                  animation: 'pulseGlow 2s infinite ease-in-out',
                }}
              />
              <span>LEAD SPORTS NUTRITIONIST & CLINICAL DIETITIAN</span>
            </div>

            {/* Main Headline */}
            <h1 
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.1rem)',
                fontWeight: 800,
                color: '#ffffff',
                lineHeight: 1.12,
                letterSpacing: '-0.03em',
                marginBottom: '20px',
              }}
            >
              Fuel Peak Athletic Output &{' '}
              <span 
                style={{
                  background: 'linear-gradient(135deg, #34d399 0%, #a7f3d0 50%, #f59e0b 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  display: 'inline-block',
                }}
              >
                Metabolic Vitality
              </span>
            </h1>

            {/* Subtitle / Bio summary */}
            <p 
              style={{
                fontSize: '1.18rem',
                color: '#cbd5e1',
                lineHeight: 1.65,
                marginBottom: '32px',
                maxWidth: '620px',
              }}
            >
              Hi, I’m <strong>Shivangi Hun</strong> (MSc Loughborough University, UK). 
              I design bio-individual fueling systems for national Olympians, 
              paralympians, and ambitious humans—transforming sports biochemistry 
              into high-energy living without restrictive food misery.
            </p>

            {/* Hero CTAs */}
            <div 
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '16px',
                marginBottom: '42px',
              }}
            >
              <button
                onClick={() => onOpenBooking('Hero Discovery Consultation')}
                className="btn btn-primary"
                style={{ padding: '16px 32px', fontSize: '1.05rem' }}
              >
                <span>Book 1-on-1 Consultation</span>
                <ArrowRight size={18} />
              </button>

              <a
                href="#plate-builder"
                className="btn btn-secondary"
                style={{ padding: '16px 28px', fontSize: '1rem' }}
              >
                <Sparkles size={18} color="#34d399" />
                <span>Interactive Fuel Plate</span>
              </a>

              <a
                href="#calculator"
                className="btn"
                style={{ 
                  background: 'rgba(245, 158, 11, 0.15)',
                  color: '#fbbf24',
                  border: '1px solid rgba(245, 158, 11, 0.3)',
                  padding: '16px 24px',
                  fontSize: '0.95rem'
                }}
              >
                <Activity size={18} />
                <span>Calculate Your Macros</span>
              </a>
            </div>

            {/* Quick Credential Highlights */}
            <div 
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '20px',
                paddingTop: '20px',
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#e2e8f0', fontSize: '0.88rem' }}>
                <CheckCircle size={16} color="#34d399" />
                <span>MSc Loughborough Univ. UK (#1 Worldwide)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#e2e8f0', fontSize: '0.88rem' }}>
                <CheckCircle size={16} color="#34d399" />
                <span>Lead Nutritionist, Centre for Sports Science (CSS)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#e2e8f0', fontSize: '0.88rem' }}>
                <CheckCircle size={16} color="#34d399" />
                <span>Paralympic & Track Athlete Specialist</span>
              </div>
            </div>
          </div>

          {/* Right Hero Visual: Uploaded Kitchen Portrait with Nutrition Glow */}
          <div 
            style={{
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {/* Glowing background ring */}
            <div 
              style={{
                position: 'absolute',
                inset: '-18px',
                borderRadius: '32px',
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.4) 0%, rgba(245, 158, 11, 0.25) 50%, rgba(6, 182, 212, 0.3) 100%)',
                filter: 'blur(20px)',
                opacity: 0.75,
                zIndex: 1,
              }}
            />

            {/* Image Card Container */}
            <div 
              style={{
                position: 'relative',
                zIndex: 2,
                borderRadius: '28px',
                padding: '10px',
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
                width: '100%',
                maxWidth: '460px',
              }}
            >
              <div 
                style={{
                  position: 'relative',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  aspectRatio: '1 / 1.05',
                }}
              >
                <img 
                  src="/shivangi-hun.jpg" 
                  alt="Shivangi Hun - Lead Sports Nutritionist in her kitchen with fresh produce" 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center top',
                    transform: 'scale(1.02)',
                    transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
                />

                {/* Subtle gradient vignette at bottom */}
                <div 
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(6, 24, 17, 0.85) 0%, transparent 45%)',
                    pointerEvents: 'none',
                  }}
                />

                {/* Photo Caption Overlay */}
                <div 
                  style={{
                    position: 'absolute',
                    bottom: '16px',
                    left: '16px',
                    right: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <h3 style={{ color: '#ffffff', fontSize: '1.15rem', fontWeight: 700, margin: 0 }}>
                      Shivangi Hun
                    </h3>
                    <p style={{ color: '#a7f3d0', fontSize: '0.8rem', fontWeight: 500, margin: 0 }}>
                      Real food, real science, real performance
                    </p>
                  </div>
                  <div 
                    style={{
                      background: 'rgba(16, 185, 129, 0.25)',
                      border: '1px solid rgba(16, 185, 129, 0.5)',
                      borderRadius: '8px',
                      padding: '4px 10px',
                      color: '#ffffff',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                    }}
                  >
                    MSc UK
                  </div>
                </div>
              </div>

              {/* Floating Badge 1: Top Right - Status */}
              <div 
                style={{
                  position: 'absolute',
                  top: '-16px',
                  right: '-12px',
                  background: 'rgba(6, 24, 17, 0.92)',
                  border: '1px solid rgba(46, 196, 182, 0.35)',
                  borderRadius: '16px',
                  padding: '10px 16px',
                  boxShadow: '0 12px 28px rgba(0,0,0,0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  zIndex: 3,
                  animation: 'floatSlow 7s ease-in-out infinite',
                }}
              >
                <div 
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '10px',
                    background: 'rgba(16, 185, 129, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#10b981',
                  }}
                >
                  <Trophy size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', fontWeight: 600 }}>
                    Athletes Fueling
                  </div>
                  <div style={{ fontSize: '0.9rem', color: '#ffffff', fontWeight: 700 }}>
                    National & Olympic Track
                  </div>
                </div>
              </div>

              {/* Floating Badge 2: Bottom Left - Metabolic Science */}
              <div 
                style={{
                  position: 'absolute',
                  bottom: '-22px',
                  left: '-14px',
                  background: 'rgba(6, 24, 17, 0.94)',
                  border: '1px solid rgba(245, 158, 11, 0.35)',
                  borderRadius: '16px',
                  padding: '12px 18px',
                  boxShadow: '0 12px 28px rgba(0,0,0,0.45)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  zIndex: 3,
                  animation: 'floatReverse 8s ease-in-out infinite',
                }}
              >
                <div 
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    background: 'rgba(245, 158, 11, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#f59e0b',
                  }}
                >
                  <Flame size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.74rem', color: '#94a3b8', textTransform: 'uppercase', fontWeight: 600 }}>
                    Client Transformations
                  </div>
                  <div style={{ fontSize: '0.96rem', color: '#ffffff', fontWeight: 800 }}>
                    1,200+ Fuel Protocols
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
            text-align: center;
          }
          .hero-grid p {
            margin-left: auto;
            margin-right: auto;
          }
          .hero-grid > div:first-child {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>
    </section>
  );
}
