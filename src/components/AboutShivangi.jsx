import React, { useState, useRef, useCallback } from 'react';
import { 
  GraduationCap, 
  Award, 
  BookOpen, 
  ArrowUpRight, 
  MapPin, 
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { LinkedinIcon, InstagramIcon } from './SocialIcons';
import { nutritionistProfile } from '../data/nutritionData';
import { useScrollReveal, useParallax } from '../hooks/useScrollAnimations';

export default function AboutShivangi({ onOpenBooking }) {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.1 });
  const parallaxOffset = useParallax(0.08);

  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });
  const [sheen, setSheen] = useState({ x: 50, y: 50 });
  const cardRef = useRef(null);

  const handlePhotoMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    // Smooth tilt angles (-14 to 14 deg)
    const rx = (py - 0.5) * -16;
    const ry = (px - 0.5) * 16;

    setTilt({ rx, ry, active: true });
    setSheen({
      x: Math.round(px * 100),
      y: Math.round(py * 100),
    });
  }, []);

  const handlePhotoMouseLeave = useCallback(() => {
    setTilt({ rx: 0, ry: 0, active: false });
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section section-alt" style={{ overflow: 'hidden' }}>
      <div className="container">
        {/* Top Row: Picture on Left, Bio + Philosophy + CTAs on Right */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '0.9fr 1.1fr',
            gap: '56px',
            alignItems: 'center',
            marginBottom: '48px',
          }}
          className="about-grid"
        >
          {/* Left Column: Visual frame with Ambient Float & Interactive 3D Tilt */}
          <div 
            className="about-photo-wrapper"
            style={{ 
              position: 'relative', 
              width: '100%', 
              maxWidth: '500px', 
              margin: '0 auto',
              perspective: '1200px',
              WebkitPerspective: '1200px',
            }}
          >
            {/* Parallax & living background decorative frame */}
            <div 
              className="about-bg-frame"
              style={{
                position: 'absolute',
                top: '-16px',
                left: '-16px',
                width: '100%',
                height: '100%',
                borderRadius: '30px',
                background: 'linear-gradient(135deg, var(--color-forest-light) 0%, #D8EDE1 100%)',
                zIndex: 1,
                transform: `translateY(${parallaxOffset * 0.3}px)`,
                transition: 'transform 0.1s linear',
                boxShadow: '0 16px 36px rgba(22, 70, 46, 0.12)',
              }}
            />

            {/* Botanical Ambient Glow */}
            <div 
              className="about-photo-ambient-orb"
              style={{
                position: 'absolute',
                top: '-24px',
                right: '-24px',
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(194, 120, 3, 0.22) 0%, transparent 70%)',
                filter: 'blur(20px)',
                zIndex: 1,
                pointerEvents: 'none',
              }}
            />

            {/* Main Picture Frame with Reveal + Living Float + Interactive 3D Tilt */}
            <div 
              ref={cardRef}
              className={`clip-reveal-poly ${isRevealed ? 'revealed' : ''} about-photo-card ${tilt.active ? 'is-tilting' : ''}`}
              onMouseMove={handlePhotoMouseMove}
              onMouseLeave={handlePhotoMouseLeave}
              style={{
                position: 'relative',
                zIndex: 2,
                borderRadius: '26px',
                overflow: 'hidden',
                boxShadow: tilt.active 
                  ? '0 32px 64px -12px rgba(20, 56, 43, 0.35), 0 0 35px rgba(194, 120, 3, 0.2)' 
                  : 'var(--shadow-lg)',
                border: 'clamp(3px, 1vw, 6px) solid #FFFFFF',
                cursor: 'pointer',
                transform: tilt.active 
                  ? `perspective(1000px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateY(-8px) scale3d(1.025, 1.025, 1.025)`
                  : undefined,
                transition: tilt.active 
                  ? 'transform 0.1s ease-out, box-shadow 0.3s ease' 
                  : 'transform 0.65s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.65s ease',
                WebkitTransformStyle: 'preserve-3d',
                transformStyle: 'preserve-3d',
                WebkitMaskImage: '-webkit-radial-gradient(white, black)',
                willChange: 'transform, box-shadow',
              }}
            >
              {/* Profile Image with subtle zoom on hover */}
              <img 
                src="/shivangi-hun.jpg" 
                alt="Shivangi Hun preparing whole food meals in kitchen"
                className="about-profile-img"
                style={{
                  width: '100%',
                  height: 'clamp(340px, 46vh, 520px)',
                  objectFit: 'cover',
                  objectPosition: 'center 20%',
                  display: 'block',
                  transform: tilt.active ? 'scale(1.06)' : 'scale(1)',
                  transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1), filter 0.5s ease',
                  filter: tilt.active ? 'contrast(102%) brightness(101%)' : 'none',
                }}
              />

              {/* Cursor-following Dynamic Specular Light Glint */}
              <div 
                className="about-photo-sheen"
                style={{
                  position: 'absolute',
                  inset: 0,
                  pointerEvents: 'none',
                  zIndex: 3,
                  opacity: tilt.active ? 1 : 0,
                  transition: 'opacity 0.25s ease',
                  background: `radial-gradient(circle 320px at ${sheen.x}% ${sheen.y}%, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0.08) 35%, transparent 70%)`,
                }}
              />

              {/* Ambient periodic glass shimmer streak */}
              <div className="about-shimmer-sweep" />

              {/* In-image accreditation overlay */}
              <div 
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: 'clamp(14px, 3vw, 24px)',
                  background: 'linear-gradient(to top, rgba(20, 56, 43, 0.96) 0%, rgba(20, 56, 43, 0.6) 55%, transparent 100%)',
                  color: '#FFFFFF',
                  zIndex: 4,
                  transform: 'translateZ(20px)',
                  WebkitTransform: 'translateZ(20px)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  {/* Glowing live sports science beacon */}
                  <span className="live-status-beacon" title="Active Lead Practitioner">
                    <span className="beacon-ping" />
                    <span className="beacon-core" />
                  </span>
                  <MapPin size={15} color="#DEC89A" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: 'clamp(0.74rem, 1.8vw, 0.84rem)', color: '#FAF8F5', letterSpacing: '0.01em' }}>
                    Sree Kanteerava Stadium, Bengaluru & Global Virtual
                  </span>
                </div>
                <h3 style={{ fontSize: 'clamp(1.2rem, 3vw, 1.45rem)', fontWeight: 600, color: '#FFFFFF', margin: '0 0 2px 0', fontFamily: 'var(--font-heading)' }}>
                  Shivangi Hun
                </h3>
                <p style={{ fontSize: 'clamp(0.74rem, 1.8vw, 0.84rem)', color: '#DEC89A', margin: 0, fontWeight: 500 }}>
                  Lead Sports Nutritionist, Centre of Sports Science (CSS)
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
                zIndex: 5,
                background: '#FFFFFF',
                borderRadius: '16px',
                padding: 'clamp(8px, 2vw, 12px) clamp(12px, 2vw, 18px)',
                boxShadow: '0 12px 28px rgba(20, 56, 43, 0.14)',
                border: '1px solid var(--card-border)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                maxWidth: 'calc(100% - 20px)',
              }}
            >
              <div 
                className="about-persona-icon-pulse"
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

          {/* Right Column: Bio, Philosophy & Action Buttons */}
          <div className={`reveal-init stagger-1 ${isRevealed ? 'revealed' : ''}`}>
            <div className="pill-badge pill-badge-forest">
              <Award size={14} />
              <span>MEET YOUR NUTRITIONIST</span>
            </div>

            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '18px' }}>
              Turning Nutritional Biochemistry into <span style={{ fontStyle: 'italic', color: 'var(--color-leaf)' }}>Championship Energy</span>
            </h2>

            {/* Main Bio Paragraphs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
              <p style={{ fontSize: '1.02rem', color: 'var(--text-secondary)', lineHeight: 1.72, margin: 0 }}>
                {nutritionistProfile.bio}
              </p>

              <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.72, margin: 0 }}>
                {nutritionistProfile.bioExtended}
              </p>
            </div>

            {/* Philosophy Callout Quote */}
            <div 
              style={{
                background: '#FFFFFF',
                borderRadius: '0 16px 16px 0',
                padding: '20px 24px',
                boxShadow: 'var(--shadow-sm)',
                marginBottom: '26px',
                border: '1px solid var(--card-border)',
                borderLeftWidth: '4px',
                borderLeftColor: 'var(--color-leaf)',
              }}
            >
              <p style={{ fontFamily: 'var(--font-heading)', fontStyle: 'italic', color: 'var(--text-primary)', fontSize: '1.08rem', lineHeight: 1.58, margin: 0 }}>
                "{nutritionistProfile.philosophy}"
              </p>
              <div style={{ marginTop: '10px', fontSize: '0.84rem', fontWeight: 700, color: 'var(--color-leaf)', fontFamily: 'var(--font-body)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>— Shivangi Hun</span>
                <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>•</span>
                <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>Lead Sports Nutritionist, CSS</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="about-actions-row" style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <a
                href="#services"
                className="btn btn-primary"
              >
                <span>Explore Programs</span>
                <ArrowUpRight size={18} />
              </a>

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

        {/* Bottom Horizontal Shelf: Academic Degrees & Professional Certifications */}
        <div 
          className={`about-credentials-shelf reveal-init stagger-2 ${isRevealed ? 'revealed' : ''}`}
          style={{
            paddingTop: '36px',
            borderTop: '1px solid var(--card-border)',
          }}
        >
          {/* Header Row */}
          <div 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between', 
              marginBottom: '22px', 
              flexWrap: 'wrap', 
              gap: '12px' 
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div 
                style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '12px', 
                  background: 'var(--color-forest-light)', 
                  color: 'var(--color-forest)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <GraduationCap size={22} />
              </div>
              <div>
                <h3 style={{ fontSize: 'clamp(1.18rem, 2.4vw, 1.4rem)', fontWeight: 700, color: 'var(--text-primary)', margin: 0, fontFamily: 'var(--font-heading)' }}>
                  Academic Degrees & Professional Certifications
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '2px 0 0 0' }}>
                  Two Master's degrees from Loughborough University (UK) & Mount Carmel College alongside UK Anti-Doping accreditation
                </p>
              </div>
            </div>

            <div 
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                color: 'var(--color-forest)',
                background: 'var(--color-forest-light)',
                padding: '5px 14px',
                borderRadius: '999px',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}
            >
              Elite Credentials
            </div>
          </div>

          {/* 4 Cards Arranged HORIZONTALLY in a Row */}
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '18px',
            }}
            className="about-credentials-horizontal-grid"
          >
            {nutritionistProfile.education.map((edu, index) => {
              const IconComponent = edu.isCert ? ShieldCheck : GraduationCap;
              const iconColor = edu.isCert ? 'var(--color-gold)' : 'var(--color-forest)';
              const iconBg = edu.isCert ? 'var(--color-gold-soft)' : 'var(--color-forest-light)';
              const badgeBg = edu.isCert ? 'var(--color-gold-soft)' : 'var(--color-forest-light)';
              const badgeColor = edu.isCert ? 'var(--color-gold)' : 'var(--color-forest)';

              return (
                <div 
                  key={index}
                  className={`reveal-init stagger-${index + 1} ${isRevealed ? 'revealed' : ''}`}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '22px 20px',
                    background: '#FFFFFF',
                    borderRadius: '20px',
                    border: '1px solid var(--card-border)',
                    boxShadow: 'var(--shadow-sm)',
                    transition: 'all 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
                    position: 'relative',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.borderColor = edu.isCert ? 'var(--color-gold)' : 'var(--color-forest)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = 'var(--card-border)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                  }}
                >
                  <div>
                    {/* Top Row: Icon + Badge */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', gap: '10px' }}>
                      <div 
                        style={{
                          width: '42px',
                          height: '42px',
                          borderRadius: '12px',
                          background: iconBg,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: iconColor,
                          flexShrink: 0,
                        }}
                      >
                        <IconComponent size={22} />
                      </div>

                      <span 
                        style={{ 
                          fontSize: '0.72rem', 
                          background: badgeBg, 
                          color: badgeColor, 
                          padding: '3px 10px', 
                          borderRadius: '999px', 
                          fontWeight: 700,
                          textAlign: 'right',
                          lineHeight: 1.3
                        }}
                      >
                        {edu.year}
                      </span>
                    </div>

                    {/* Degree / Certification Title */}
                    <h4 
                      style={{ 
                        fontSize: '1.02rem', 
                        fontWeight: 700, 
                        color: 'var(--text-primary)', 
                        margin: '0 0 6px 0', 
                        fontFamily: 'var(--font-heading)',
                        lineHeight: 1.35
                      }}
                    >
                      {edu.degree}
                    </h4>

                    {/* Institution */}
                    <div 
                      style={{ 
                        fontSize: '0.86rem', 
                        fontWeight: 600, 
                        color: 'var(--color-forest)', 
                        margin: '0 0 12px 0',
                        lineHeight: 1.4
                      }}
                    >
                      {edu.institution}
                    </div>

                    {/* Details / Specialism */}
                    <p 
                      style={{ 
                        fontSize: '0.82rem', 
                        color: 'var(--text-secondary)', 
                        margin: 0, 
                        lineHeight: 1.55 
                      }}
                    >
                      {edu.details}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        /* Living Ambient Animations for the About Photo */
        .about-photo-card:not(.is-tilting) {
          animation: photoFloatLiving 6s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite alternate;
        }

        .about-bg-frame {
          animation: bgFrameLiving 6.5s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite alternate;
        }

        .about-photo-ambient-orb {
          animation: orbGlowPulse 5s ease-in-out infinite alternate;
        }

        .about-persona-pill {
          animation: pillFloatLiving 4.8s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite alternate;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
        }

        .about-persona-pill:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 18px 36px rgba(20, 56, 43, 0.2) !important;
        }

        /* Periodic Light Shimmer Sweep across the Photo */
        .about-shimmer-sweep {
          position: absolute;
          top: 0;
          left: -140%;
          width: 70%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(255, 255, 255, 0.26) 50%,
            transparent 100%
          );
          transform: skewX(-24deg);
          pointer-events: none;
          z-index: 3;
          animation: photoShimmerSweep 7.5s ease-in-out infinite;
        }

        /* Live Sports Science Beacon Indicator */
        .live-status-beacon {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 10px;
          height: 10px;
          flex-shrink: 0;
        }

        .beacon-core {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #34D399;
          box-shadow: 0 0 10px #34D399;
        }

        .beacon-ping {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: #34D399;
          opacity: 0.75;
          animation: beaconPing 2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }

        /* Safari & WebKit Hardware Acceleration Optimizations */
        .about-photo-wrapper {
          -webkit-perspective: 1200px;
          perspective: 1200px;
        }

        .about-photo-card {
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
          -webkit-transform-style: preserve-3d;
          transform-style: preserve-3d;
          -webkit-mask-image: -webkit-radial-gradient(white, black);
        }

        /* Animation Keyframes */
        @keyframes photoFloatLiving {
          0% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(0.4deg);
          }
          100% {
            transform: translateY(0px) rotate(0deg);
          }
        }

        @keyframes bgFrameLiving {
          0% {
            transform: translateY(0px) scale(1) rotate(0deg);
          }
          50% {
            transform: translateY(7px) scale(1.018) rotate(-0.5deg);
          }
          100% {
            transform: translateY(0px) scale(1) rotate(0deg);
          }
        }

        @keyframes orbGlowPulse {
          0% {
            opacity: 0.45;
            transform: scale(0.95);
          }
          50% {
            opacity: 0.85;
            transform: scale(1.12);
          }
          100% {
            opacity: 0.45;
            transform: scale(0.95);
          }
        }

        @keyframes pillFloatLiving {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-6px);
          }
          100% {
            transform: translateY(0px);
          }
        }

        @keyframes photoShimmerSweep {
          0% {
            left: -140%;
            opacity: 0;
          }
          12% {
            opacity: 0.85;
          }
          28% {
            left: 150%;
            opacity: 0;
          }
          100% {
            left: 150%;
            opacity: 0;
          }
        }

        @keyframes beaconPing {
          0% {
            transform: scale(1);
            opacity: 0.8;
          }
          75%, 100% {
            transform: scale(2.5);
            opacity: 0;
          }
        }

        @media (max-width: 1080px) {
          .about-credentials-horizontal-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }

        @media (max-width: 960px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }

        @media (max-width: 640px) {
          .about-photo-card {
            animation: none !important;
            transform: none !important;
          }
          .about-bg-frame {
            animation: none !important;
            top: -6px !important;
            left: -6px !important;
            border-radius: 20px !important;
          }
          .about-persona-pill {
            animation: none !important;
            right: 8px !important;
            top: 14px !important;
          }
          .about-credentials-horizontal-grid {
            grid-template-columns: 1fr !important;
          }
          .about-actions-row {
            flex-direction: column;
            width: 100%;
          }
          .about-actions-row .btn {
            width: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .about-photo-card,
          .about-bg-frame,
          .about-photo-ambient-orb,
          .about-persona-pill,
          .about-shimmer-sweep,
          .beacon-ping {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}
