import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
  GraduationCap,
  Award,
  ArrowUpRight,
  MapPin,
  ShieldCheck,
  Sparkles,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { LinkedinIcon, InstagramIcon } from './SocialIcons';
import { nutritionistProfile } from '../data/nutritionData';
import { useScrollReveal, useParallax } from '../hooks/useScrollAnimations';

const profileSlides = [
  {
    src: '/shivangi-hun.jpg',
    alt: 'Shivangi Hun preparing nutrition meals in kitchen',
    location: 'Sree Kanteerava Stadium, Bengaluru & Global Virtual',
    role: 'Lead Sports Nutritionist, Centre of Sports Science (CSS)',
    tag: 'Elite Sports Nutrition',
    objectPosition: 'center 20%',
  },
  {
    src: '/shivangi-boxing.jpg',
    alt: 'Shivangi Hun at Boxing Federation of India South India Championship',
    location: 'South India Boxing Championship, Bengaluru',
    role: 'Official Nutritionist • Boxing Federation of India',
    tag: 'Combat Sports Fueling',
    objectPosition: 'center 48%',
  },
  {
    src: '/shivangi-track.jpg',
    alt: 'Shivangi Hun on track with sprinters at Sree Kanteerava Stadium',
    location: 'Centre of Sports Science (CSS), Sree Kanteerava Stadium',
    role: 'Lead Sports Science Team • Track & Field Nutrition',
    tag: 'Track & Sprint Conditioning',
    objectPosition: 'center 35%',
  },
  {
    src: '/shivangi-seminar.jpg',
    alt: 'Shivangi Hun conducting athlete sports nutrition & anti-doping education workshop',
    location: 'High Performance Workshop & Clean Sport Hub',
    role: 'UK Anti-Doping Certified Clean Sport Practitioner',
    tag: 'Anti-Doping & Clean Sport',
    objectPosition: 'center 25%',
  },
];

export default function AboutShivangi({ onOpenBooking }) {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.1 });
  const parallaxOffset = useParallax(0.08);

  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });
  const [sheen, setSheen] = useState({ x: 50, y: 50 });
  const [photoIdx, setPhotoIdx] = useState(0);
  const [isPhotoPaused, setIsPhotoPaused] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    if (isPhotoPaused) return;
    const timer = setInterval(() => {
      setPhotoIdx((prev) => (prev + 1) % profileSlides.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [isPhotoPaused, photoIdx]);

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
              onMouseEnter={() => setIsPhotoPaused(true)}
              onMouseLeave={() => {
                handlePhotoMouseLeave();
                setIsPhotoPaused(false);
              }}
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
              {/* Instagram / Story Style 4-Segment Progress Indicatorss */}
              <div className="about-photo-progress-track">
                {profileSlides.map((slide, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPhotoIdx(idx);
                    }}
                    className={`about-progress-segment ${photoIdx === idx ? 'active' : photoIdx > idx ? 'completed' : ''}`}
                    aria-label={`Switch to photo ${idx + 1}: ${slide.tag}`}
                    title={slide.tag}
                  >
                    <span className="about-progress-fill" />
                  </button>
                ))}
              </div>

              {/* 4-Image Slider Stack with Silky Smooth Crossfade & Scale Transition */}
              <div className="about-photo-slides-container">
                {profileSlides.map((slide, idx) => {
                  const isActive = photoIdx === idx;
                  return (
                    <div
                      key={slide.src}
                      className={`about-photo-slide ${isActive ? 'active' : ''}`}
                      aria-hidden={!isActive}
                    >
                      <img
                        src={slide.src}
                        alt={slide.alt}
                        className="about-profile-img"
                        style={{
                          width: '100%',
                          height: 'clamp(340px, 46vh, 520px)',
                          objectFit: 'cover',
                          objectPosition: slide.objectPosition,
                          display: 'block',
                          transform: tilt.active && isActive ? 'scale(1.06)' : isActive ? 'scale(1.02)' : 'scale(1)',
                          transition: 'transform 1.8s cubic-bezier(0.16, 1, 0.3, 1), filter 0.5s ease',
                          filter: tilt.active && isActive ? 'contrast(102%) brightness(101%)' : 'none',
                        }}
                      />
                    </div>
                  );
                })}
              </div>

              {/* Previous / Next Chevron Navigation Arrows */}
              <button
                type="button"
                className="about-carousel-arrow prev"
                onClick={(e) => {
                  e.stopPropagation();
                  setPhotoIdx((prev) => (prev - 1 + profileSlides.length) % profileSlides.length);
                }}
                aria-label="Previous photo"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="about-carousel-arrow next"
                onClick={(e) => {
                  e.stopPropagation();
                  setPhotoIdx((prev) => (prev + 1) % profileSlides.length);
                }}
                aria-label="Next photo"
              >
                <ChevronRight size={18} />
              </button>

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
                  background: 'linear-gradient(to top, rgba(20, 56, 43, 0.96) 0%, rgba(20, 56, 43, 0.62) 55%, transparent 100%)',
                  color: '#FFFFFF',
                  zIndex: 4,
                  transform: 'translateZ(20px)',
                  WebkitTransform: 'translateZ(20px)',
                  pointerEvents: 'none',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  {/* Glowing live sports science beacon */}
                  <span className="live-status-beacon" title="Active Lead Practitioner">
                    <span className="beacon-ping" />
                    <span className="beacon-core" />
                  </span>
                  <MapPin size={15} color="#DEC89A" style={{ flexShrink: 0 }} />
                  <span
                    key={`loc-${photoIdx}`}
                    className="about-text-fade"
                    style={{ fontSize: 'clamp(0.74rem, 1.8vw, 0.84rem)', color: '#FAF8F5', letterSpacing: '0.01em' }}
                  >
                    {profileSlides[photoIdx].location}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                  <h3 style={{ fontSize: 'clamp(1.2rem, 3vw, 1.45rem)', fontWeight: 600, color: '#FFFFFF', margin: '0 0 2px 0', fontFamily: 'var(--font-heading)' }}>
                    Shivangi Hun
                  </h3>
                  <span
                    key={`badge-${photoIdx}`}
                    className="about-slide-tag about-text-fade"
                    style={{
                      fontSize: '0.68rem',
                      padding: '2px 8px',
                      borderRadius: '999px',
                      background: 'rgba(222, 200, 154, 0.22)',
                      color: '#DEC89A',
                      border: '1px solid rgba(222, 200, 154, 0.45)',
                      fontWeight: 600,
                      letterSpacing: '0.03em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {profileSlides[photoIdx].tag}
                  </span>
                </div>
                <p
                  key={`role-${photoIdx}`}
                  className="about-text-fade"
                  style={{ fontSize: 'clamp(0.74rem, 1.8vw, 0.84rem)', color: '#DEC89A', margin: 0, fontWeight: 500 }}
                >
                  {profileSlides[photoIdx].role}
                </p>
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

        /* 4-Image Auto-Cycling Story Carousel */
        .about-photo-slides-container {
          position: relative;
          width: 100%;
          height: clamp(340px, 46vh, 520px);
          overflow: hidden;
          background-color: #14382B;
        }

        .about-photo-slide {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          opacity: 0;
          visibility: hidden;
          transform: scale(1.04) translateY(6px);
          transition: opacity 0.75s cubic-bezier(0.4, 0, 0.2, 1),
                      transform 1.8s cubic-bezier(0.16, 1, 0.3, 1),
                      visibility 0.75s ease;
          will-change: opacity, transform;
        }

        .about-photo-slide.active {
          opacity: 1;
          visibility: visible;
          transform: scale(1) translateY(0);
          z-index: 2;
        }

        /* Top Progress Indicators */
        .about-photo-progress-track {
          position: absolute;
          top: 14px;
          left: 14px;
          right: 14px;
          display: flex;
          gap: 6px;
          z-index: 6;
          pointer-events: auto;
        }

        .about-progress-segment {
          flex: 1;
          height: 3.5px;
          background: rgba(255, 255, 255, 0.28);
          border-radius: 999px;
          overflow: hidden;
          border: none;
          padding: 0;
          cursor: pointer;
          position: relative;
          backdrop-filter: blur(4px);
          transition: background 0.25s ease, transform 0.2s ease;
        }

        .about-progress-segment:hover {
          transform: scaleY(1.5);
          background: rgba(255, 255, 255, 0.5);
        }

        .about-progress-fill {
          display: block;
          height: 100%;
          background: linear-gradient(90deg, #F5E8D0 0%, #DEC89A 100%);
          box-shadow: 0 0 8px rgba(222, 200, 154, 0.85);
          border-radius: 999px;
          width: 0%;
        }

        .about-progress-segment.active .about-progress-fill {
          width: 100%;
          animation: aboutProgressFill 2s linear forwards;
        }

        .about-photo-card:hover .about-progress-segment.active .about-progress-fill {
          animation-play-state: paused;
        }

        .about-progress-segment.completed .about-progress-fill {
          width: 100%;
        }

        @keyframes aboutProgressFill {
          from { width: 0%; }
          to { width: 100%; }
        }

        /* Carousel Navigation Chevrons */
        .about-carousel-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(20, 56, 43, 0.72);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          color: #FAF8F5;
          border: 1px solid rgba(255, 255, 255, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 6;
          opacity: 0;
          transition: opacity 0.3s ease, transform 0.2s ease, background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
        }

        .about-photo-card:hover .about-carousel-arrow {
          opacity: 1;
        }

        .about-carousel-arrow.prev {
          left: 12px;
        }

        .about-carousel-arrow.next {
          right: 12px;
        }

        .about-carousel-arrow:hover {
          background: rgba(20, 56, 43, 0.95);
          border-color: #DEC89A;
          color: #DEC89A;
          transform: translateY(-50%) scale(1.12);
        }

        /* Dynamic In-image Text Fade */
        .about-text-fade {
          animation: aboutTextFadeIn 0.45s ease-out forwards;
        }

        @keyframes aboutTextFadeIn {
          from {
            opacity: 0;
            transform: translateY(4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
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
