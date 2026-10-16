import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Trophy, 
  Award, 
  CheckCircle,
  Activity,
  Flame,
  ShieldCheck
} from 'lucide-react';

export default function Hero({ onOpenBooking }) {
  return (
    <section 
      style={{
        position: 'relative',
        minHeight: '94vh',
        paddingTop: '140px',
        paddingBottom: '90px',
        background: 'radial-gradient(ellipse at 85% 20%, rgba(42, 126, 75, 0.08) 0%, transparent 60%), radial-gradient(ellipse at 15% 75%, rgba(224, 83, 21, 0.06) 0%, transparent 60%), var(--bg-primary)',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {/* Subtle organic background lines / rings */}
      <div 
        style={{
          position: 'absolute',
          top: '12%',
          left: '2%',
          width: '450px',
          height: '450px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(42, 126, 75, 0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '1.15fr 0.85fr',
            gap: '56px',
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
                padding: '7px 18px',
                borderRadius: '999px',
                background: 'rgba(42, 126, 75, 0.09)',
                border: '1px solid rgba(42, 126, 75, 0.22)',
                color: 'var(--color-leaf)',
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: '0.07em',
                textTransform: 'uppercase',
                marginBottom: '28px',
              }}
            >
              <span 
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: 'var(--color-leaf)',
                  boxShadow: '0 0 10px rgba(42, 126, 75, 0.6)',
                }}
              />
              <span>Lead Sports Nutritionist & Clinical Dietitian</span>
            </div>

            {/* Main Headline in Editorial Serif */}
            <h1 
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.7rem, 5.2vw, 4.3rem)',
                fontWeight: 600,
                color: 'var(--text-primary)',
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                marginBottom: '22px',
              }}
            >
              Fueling Peak Athletic Output &{' '}
              <span 
                style={{
                  fontStyle: 'italic',
                  color: 'var(--color-forest)',
                  fontWeight: 400,
                }}
              >
                Metabolic Vitality
              </span>
            </h1>

            {/* Subtitle / Bio summary */}
            <p 
              style={{
                fontSize: '1.15rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                marginBottom: '36px',
                maxWidth: '620px',
              }}
            >
              I’m <strong>Shivangi Hun</strong> (MSc Loughborough University, UK). 
              I design bespoke nutritional systems for national champions, 
              paralympians, and driven achievers—translating physiological biochemistry 
              into effortless stamina, clear focus, and sustainable vitality.
            </p>

            {/* Hero CTAs */}
            <div 
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '16px',
                marginBottom: '46px',
              }}
            >
              <button
                onClick={() => onOpenBooking('Hero Consultation')}
                className="btn btn-primary"
                style={{ padding: '16px 34px', fontSize: '1rem' }}
              >
                <span>Book 1-on-1 Consultation</span>
                <ArrowRight size={18} />
              </button>

              <a
                href="#plate-builder"
                className="btn btn-secondary"
                style={{ padding: '16px 28px', fontSize: '0.96rem' }}
              >
                <Sparkles size={18} color="var(--color-gold)" />
                <span>Interactive Fuel Plate</span>
              </a>

              <a
                href="#calculator"
                className="btn btn-secondary"
                style={{ padding: '16px 26px', fontSize: '0.96rem' }}
              >
                <Activity size={18} color="var(--color-forest)" />
                <span>Calculate Your Macros</span>
              </a>
            </div>

            {/* Credentials Row */}
            <div 
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '24px',
                paddingTop: '24px',
                borderTop: '1px solid var(--card-border)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)', fontSize: '0.88rem', fontWeight: 500 }}>
                <CheckCircle size={16} color="var(--color-leaf)" />
                <span>MSc Loughborough Univ. UK (#1 Worldwide)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)', fontSize: '0.88rem', fontWeight: 500 }}>
                <CheckCircle size={16} color="var(--color-leaf)" />
                <span>Lead Nutritionist, CSS Kanteerava</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)', fontSize: '0.88rem', fontWeight: 500 }}>
                <CheckCircle size={16} color="var(--color-leaf)" />
                <span>Paralympic & National Track Specialist</span>
              </div>
            </div>
          </div>

          {/* Right Visual: Shivangi's Portrait in Refined Off-White Matting */}
          <div 
            style={{
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {/* Elegant Soft Shadow Halo */}
            <div 
              style={{
                position: 'absolute',
                inset: '-12px',
                borderRadius: '34px',
                background: 'linear-gradient(135deg, rgba(20, 56, 43, 0.08) 0%, rgba(184, 134, 11, 0.08) 100%)',
                filter: 'blur(20px)',
                zIndex: 1,
              }}
            />

            {/* Card Frame */}
            <div 
              style={{
                position: 'relative',
                zIndex: 2,
                borderRadius: '28px',
                padding: '12px',
                background: '#FFFFFF',
                border: '1px solid var(--card-border)',
                boxShadow: '0 20px 50px rgba(25, 34, 30, 0.08)',
                width: '100%',
                maxWidth: '470px',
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
                  alt="Shivangi Hun - Lead Sports Nutritionist in her kitchen" 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center top',
                    transform: 'scale(1.01)',
                    transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1.01)')}
                />

                {/* Subtle soft gradient at bottom for caption legibility */}
                <div 
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(20, 56, 43, 0.85) 0%, transparent 42%)',
                    pointerEvents: 'none',
                  }}
                />

                {/* Photo Caption Overlay */}
                <div 
                  style={{
                    position: 'absolute',
                    bottom: '18px',
                    left: '18px',
                    right: '18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <h3 style={{ color: '#FAF8F5', fontSize: '1.25rem', fontFamily: 'var(--font-heading)', fontWeight: 600, margin: 0 }}>
                      Shivangi Hun
                    </h3>
                    <p style={{ color: '#DEC89A', fontSize: '0.82rem', margin: 0, fontWeight: 500 }}>
                      Lead Sports Nutritionist, Centre for Sports Science
                    </p>
                  </div>
                  <div 
                    style={{
                      background: 'rgba(255, 255, 255, 0.2)',
                      backdropFilter: 'blur(8px)',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      borderRadius: '8px',
                      padding: '4px 10px',
                      color: '#FAF8F5',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                    }}
                  >
                    MSc UK
                  </div>
                </div>
              </div>

              {/* Floating Badge 1: Top Right */}
              <div 
                style={{
                  position: 'absolute',
                  top: '-16px',
                  right: '-14px',
                  background: '#FFFFFF',
                  border: '1px solid var(--card-border)',
                  borderRadius: '16px',
                  padding: '12px 18px',
                  boxShadow: '0 12px 28px rgba(25, 34, 30, 0.09)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  zIndex: 3,
                  animation: 'floatGentle 6s ease-in-out infinite',
                }}
              >
                <div 
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    background: 'var(--color-gold-soft)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-gold)',
                  }}
                >
                  <Trophy size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                    Athletic Focus
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 700 }}>
                    National & Olympic Track
                  </div>
                </div>
              </div>

              {/* Floating Badge 2: Bottom Left */}
              <div 
                style={{
                  position: 'absolute',
                  bottom: '-20px',
                  left: '-14px',
                  background: '#FFFFFF',
                  border: '1px solid var(--card-border)',
                  borderRadius: '16px',
                  padding: '12px 18px',
                  boxShadow: '0 12px 28px rgba(25, 34, 30, 0.09)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  zIndex: 3,
                }}
              >
                <div 
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    background: 'rgba(224, 83, 21, 0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-citrus)',
                  }}
                >
                  <Flame size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                    Coaching Impact
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 700 }}>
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
