import React, { useState, useEffect, useRef } from 'react';
import { getStoredPrograms, fetchProgramsFromSupabase } from '../lib/programsService';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Check, Star, ArrowRight, Trophy, Dna, Sparkles, ShieldCheck, MapPin, Microscope } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollAnimations';


export default function ServicesSection({ onOpenBooking, onOpenDnaPage }) {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.12 });
  const [programs, setPrograms] = useState(() => getStoredPrograms());
  const dnaVideoRef = useRef(null);

  useEffect(() => {
    if (dnaVideoRef.current) {
      dnaVideoRef.current.play().catch(() => {});
    }
  }, []);

  // 1. Initial fetch from central Supabase database on mount
  useEffect(() => {
    fetchProgramsFromSupabase().then((res) => {
      if (res && res.length > 0) {
        setPrograms(res);
      }
    });
  }, []);

  // 2. Realtime listener: instant cross-browser / cross-device updates from Supabase
  useEffect(() => {
    if (!isSupabaseConfigured() || !supabase) return;

    const channel = supabase
      .channel('public:programs:changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'programs' },
        () => {
          fetchProgramsFromSupabase().then((res) => {
            if (res && res.length > 0) {
              setPrograms(res);
            }
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  useEffect(() => {
    const handleUpdate = () => {
      setPrograms(getStoredPrograms());
    };

    window.addEventListener('programs_updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      window.removeEventListener('programs_updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  // Filter only published programs
  const visiblePrograms = (programs || []).filter((p) => p.published !== false);

  const handleDnaClick = () => {
    if (onOpenDnaPage) {
      onOpenDnaPage();
    } else {
      window.location.hash = '#dna-kit';
    }
  };

  return (
    <section id="services" ref={sectionRef} className="section section-alt" style={{ overflow: 'hidden' }}>
      <div className="container">
        {/* Header */}
        <div className={`section-header reveal-init ${isRevealed ? 'revealed' : ''}`}>
          <div className="pill-badge pill-badge-forest">
            <Trophy size={14} />
            <span>PROGRAMS & SERVICES</span>
          </div>
          <h2 className="section-title">
            Transform Your Fueling With <span style={{ fontStyle: 'italic', color: 'var(--color-leaf)' }}>Shivangi</span>
          </h2>
          <p className="section-subtitle">
            Scientific, goal-oriented sports nutrition programs and clinical genetic testing tailored around your training load, biomarkers, and personal routine.
          </p>
        </div>

        {/* Services Grid with dynamic count */}
        <div className={`programs-grid count-${visiblePrograms.length}`}>
          {visiblePrograms.map((plan, idx) => (
            <div
              key={plan.id}
              className={`deck-card reveal-init stagger-${idx + 1} ${isRevealed ? 'revealed' : ''}`}
              style={{
                background: plan.featured 
                  ? 'linear-gradient(145deg, var(--color-forest) 0%, #0F3320 100%)' 
                  : '#FFFFFF',
                color: plan.featured ? 'var(--bg-primary)' : 'var(--text-primary)',
                borderRadius: '26px',
                padding: 'clamp(24px, 3vw, 36px)',
                border: plan.featured 
                  ? '1px solid rgba(42, 126, 75, 0.4)' 
                  : '1px solid var(--card-border)',
                boxShadow: plan.featured 
                  ? '0 20px 48px rgba(22, 70, 46, 0.28)' 
                  : 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                if (!plan.featured) {
                  e.currentTarget.style.borderColor = 'var(--color-leaf)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                if (!plan.featured) {
                  e.currentTarget.style.borderColor = 'var(--card-border)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                }
              }}
            >
              <div>
                {/* Badge Row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
                  <span
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      padding: '5px 13px',
                      borderRadius: '999px',
                      background: plan.featured 
                        ? 'rgba(194, 120, 3, 0.22)' 
                        : plan.badge === 'MOST POPULAR'
                          ? 'rgba(194, 120, 3, 0.12)'
                          : 'rgba(42, 126, 75, 0.1)',
                      color: plan.featured 
                        ? '#FAD02C' 
                        : plan.badge === 'MOST POPULAR'
                          ? '#B45309'
                          : 'var(--color-leaf)',
                      border: plan.featured 
                        ? '1px solid rgba(250, 208, 44, 0.4)' 
                        : plan.badge === 'MOST POPULAR'
                          ? '1px solid rgba(245, 158, 11, 0.35)'
                          : '1px solid rgba(42, 126, 75, 0.25)',
                    }}
                  >
                    {plan.badge}
                  </span>

                  {plan.featured && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#FAD02C', fontSize: '0.8rem', fontWeight: 700 }}>
                      <Star size={13} fill="#FAD02C" />
                      <span>Lead CSS Program</span>
                    </div>
                  )}
                </div>

                {/* Title */}
                <h3 
                  style={{ 
                    fontSize: 'clamp(1.28rem, 2vw, 1.55rem)', 
                    fontWeight: 600, 
                    marginBottom: '10px',
                    color: plan.featured ? 'var(--bg-primary)' : 'var(--text-primary)',
                    fontFamily: 'var(--font-heading)',
                    lineHeight: 1.25,
                  }}
                >
                  {plan.title}
                </h3>

                {/* Price & Subtitle */}
                {(() => {
                  const hasPrice = Boolean(plan.price && String(plan.price).trim() && String(plan.price).trim().toLowerCase() !== 'null');
                  if (!hasPrice && !plan.subtitle) return null;
                  return (
                    <div style={{ marginBottom: '18px' }}>
                      {hasPrice && (
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: plan.subtitle ? '6px' : '0' }}>
                          <span 
                            style={{ 
                              fontSize: 'clamp(1.75rem, 2.2vw, 2.1rem)', 
                              fontWeight: 800, 
                              color: plan.featured ? '#FAD02C' : 'var(--color-forest)',
                              fontFamily: 'var(--font-heading)',
                              letterSpacing: '-0.02em',
                            }}
                          >
                            {plan.price}
                          </span>
                          {plan.period && String(plan.period).trim() && (
                            <span 
                              style={{ 
                                fontSize: '0.92rem', 
                                fontWeight: 600, 
                                color: plan.featured ? '#D5DDD8' : 'var(--text-muted)' 
                              }}
                            >
                              {plan.period}
                            </span>
                          )}
                        </div>
                      )}
                      {plan.subtitle && (
                        <div 
                          style={{ 
                            fontSize: '0.84rem', 
                            fontWeight: 600, 
                            color: plan.featured ? '#E8EFEA' : 'var(--color-leaf)',
                            lineHeight: 1.45,
                          }}
                        >
                          {plan.subtitle}
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* Description */}
                <p 
                  style={{ 
                    fontSize: '0.92rem', 
                    lineHeight: 1.6, 
                    marginBottom: '22px',
                    color: plan.featured ? '#E8EFEA' : 'var(--text-secondary)'
                  }}
                >
                  {plan.description}
                </p>

                {/* What's included header & Features List */}
                <div style={{ marginBottom: '28px' }}>
                  <div 
                    style={{ 
                      fontSize: '0.76rem', 
                      fontWeight: 700, 
                      textTransform: 'uppercase', 
                      letterSpacing: '0.07em', 
                      color: plan.featured ? '#FAD02C' : 'var(--color-forest)', 
                      marginBottom: '12px' 
                    }}
                  >
                    What&rsquo;s included:
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {plan.features.map((feat, fIdx) => (
                      <div key={fIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                        <div 
                          style={{
                            width: '18px',
                            height: '18px',
                            borderRadius: '50%',
                            background: plan.featured ? 'rgba(42, 126, 75, 0.4)' : 'rgba(42, 126, 75, 0.12)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: plan.featured ? '#FAD02C' : 'var(--color-leaf)',
                            flexShrink: 0,
                            marginTop: '2px',
                          }}
                        >
                          <Check size={11} strokeWidth={3} />
                        </div>
                        <span 
                          style={{ 
                            fontSize: '0.88rem', 
                            color: plan.featured ? '#FAF8F5' : 'var(--text-primary)',
                            lineHeight: 1.45
                          }}
                        >
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Target & Button */}
              <div style={{ marginTop: 'auto' }}>
                <div 
                  style={{
                    fontSize: '0.82rem',
                    color: plan.featured ? '#D5DDD8' : 'var(--text-secondary)',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    background: plan.featured ? 'rgba(255, 255, 255, 0.08)' : 'var(--bg-primary)',
                    border: plan.featured ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid var(--card-border)',
                    marginBottom: '20px',
                    lineHeight: 1.5,
                  }}
                >
                  <strong style={{ color: plan.featured ? '#FAF8F5' : 'var(--color-forest)' }}>Ideal for:</strong> {plan.idealFor}
                </div>

                <button
                  onClick={() => onOpenBooking(plan.title)}
                  className={`btn ${plan.featured ? 'btn-gold' : 'btn-primary'}`}
                  style={{
                    width: '100%',
                    padding: 'clamp(12px, 2.5vw, 15px)',
                    justifyContent: 'center',
                    fontWeight: 600,
                    fontSize: '0.92rem',
                  }}
                >
                  <span>{plan.cta || `Select ${plan.title.split(' ')[0]} Program`}</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* =============================================================
            DNA TESTING KIT SHOWCASE CARD (HIGHLIGHTED & GLOWING)
            ============================================================= */}
        <div className={`dna-showcase-banner reveal-init ${isRevealed ? 'revealed' : ''}`}>
          {/* Ambient Glowing Orbs & Periodic Shimmer */}
          <div className="dna-glow-orb-gold" />
          <div className="dna-glow-orb-emerald" />
          <div className="dna-glow-shimmer-sweep" />

          <div className="dna-showcase-grid">
            {/* Left Content */}
            <div className="dna-showcase-content">
              <div className="dna-showcase-pill">
                <span className="dna-pill-beacon" aria-hidden="true">
                  <span className="dna-beacon-ping" />
                  <span className="dna-beacon-dot" />
                </span>
                <Dna size={15} />
                <span>MUHDO DNA TEST • 187+ GENETIC INSIGHTS</span>
              </div>

              <h3 className="dna-showcase-title">
                MUHDO DNA Test: <span className="dna-title-glow">Discover What Makes You Unique</span>
              </h3>

              <p className="dna-showcase-lead">
                Move beyond generic recommendations. The MUHDO DNA Test uses a simple saliva sample to unlock <strong>187+ genetic insights</strong> across 
                fitness, exercise response, personalised nutrition, vitamins, recovery, and healthy ageing.
              </p>

              {/* Highlights Chips */}
              <div className="dna-showcase-chips">
                <div className="dna-chip">
                  <Sparkles size={14} color="#FAD02C" />
                  <span><strong>187+ Genetic Insights:</strong> Across 6 Key Wellness Domains</span>
                </div>
                <div className="dna-chip">
                  <Check size={14} color="#FAD02C" />
                  <span><strong>Simple Saliva Sample:</strong> 100% Painless (No Blood Draw)</span>
                </div>
                <div className="dna-chip">
                  <MapPin size={14} color="#FAD02C" />
                  <span><strong>Centre Collection & Payment:</strong> Collect Kit at Centre for Sports Science (CSS)</span>
                </div>
                <div className="dna-chip">
                  <Microscope size={14} color="#FAD02C" />
                  <span><strong>One Test:</strong> A Deeper, Lifetime Understanding of You</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="dna-showcase-actions">
                <button
                  type="button"
                  onClick={handleDnaClick}
                  className="dna-showcase-btn-primary"
                >
                  <Dna size={18} />
                  <span>Enquire for DNA Kit Today</span>
                  <ArrowRight size={18} />
                </button>

                <button
                  type="button"
                  onClick={handleDnaClick}
                  className="dna-showcase-btn-secondary"
                >
                  <span>Explore Process & Steps</span>
                </button>
              </div>
            </div>

            {/* Right Visual: Real Scientific DNA Helix Video */}
            <div 
              className="dna-showcase-media" 
              onClick={handleDnaClick} 
              role="button" 
              tabIndex={0} 
              onKeyDown={(e) => { if (e.key === 'Enter') handleDnaClick(); }}
              aria-label="Real Scientific MUHDO DNA Double Helix Video"
            >
              <video
                ref={dnaVideoRef}
                autoPlay
                loop
                muted
                playsInline
                poster="/dna-poster.jpg"
                className="dna-showcase-video"
                aria-label="Real DNA double helix scientific footage"
              >
                <source src="/dna-helix.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="dna-showcase-overlay">
                <div className="dna-showcase-badge-top">
                  <ShieldCheck size={14} />
                  <span>MUHDO DNA TESTING • 100% CONFIDENTIAL</span>
                </div>
                <div className="dna-showcase-floating-box">
                  <div className="dna-floating-box-title">Personalised. Precise. Powerful.</div>
                  <div className="dna-floating-box-genes">Fitness • Nutrition • Vitamins • Recovery • Healthy Ageing</div>
                  <div className="dna-floating-box-link">
                    <span>Click to explore MUHDO DNA Test</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .programs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
          gap: 28px;
          align-items: stretch;
          justify-content: center;
          margin-bottom: 48px;
        }

        @media (min-width: 1081px) {
          .programs-grid.count-3 {
            grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
          }
          .programs-grid.count-2 {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            max-width: 860px;
            margin: 0 auto 48px;
          }
          .programs-grid.count-1 {
            grid-template-columns: 1fr !important;
            max-width: 520px;
            margin: 0 auto 48px;
          }
        }

        @media (max-width: 1080px) {
          .programs-grid {
            grid-template-columns: 1fr !important;
            max-width: 620px;
            margin: 0 auto 48px;
            gap: 32px !important;
          }
        }

        /* DNA Showcase Banner - Highlighted & Glowing */
        .dna-showcase-banner {
          background: linear-gradient(145deg, #091F15 0%, #103324 45%, #184732 100%);
          border-radius: clamp(22px, 3.5vw, 32px);
          padding: clamp(28px, 4.5vw, 52px);
          color: #FAF8F5;
          position: relative;
          overflow: hidden;
          margin-top: 14px;
          border: 1.5px solid rgba(250, 208, 44, 0.55);
          box-shadow: 
            0 0 0 1px rgba(250, 208, 44, 0.35),
            0 0 32px rgba(250, 208, 44, 0.25),
            0 0 80px rgba(42, 126, 75, 0.35),
            0 24px 60px rgba(10, 30, 20, 0.45);
          animation: dnaBannerGlowPulse 4.5s ease-in-out infinite;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease;
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
        }

        .dna-showcase-banner:hover {
          transform: translateY(-4px);
          box-shadow: 
            0 0 0 2px rgba(250, 208, 44, 0.8),
            0 0 50px rgba(250, 208, 44, 0.42),
            0 0 110px rgba(42, 126, 75, 0.5),
            0 32px 75px rgba(10, 30, 20, 0.55);
        }

        /* Ambient Glowing Orbs inside Banner */
        .dna-glow-orb-gold {
          position: absolute;
          top: -70px;
          left: -50px;
          width: 260px;
          height: 260px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(250, 208, 44, 0.28) 0%, rgba(250, 208, 44, 0.08) 45%, transparent 72%);
          filter: blur(32px);
          pointer-events: none;
          z-index: 0;
          animation: dnaOrbFloat1 7s ease-in-out infinite alternate;
        }

        .dna-glow-orb-emerald {
          position: absolute;
          bottom: -80px;
          right: 25%;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(52, 211, 153, 0.24) 0%, rgba(16, 185, 129, 0.08) 50%, transparent 75%);
          filter: blur(38px);
          pointer-events: none;
          z-index: 0;
          animation: dnaOrbFloat2 8.5s ease-in-out infinite alternate;
        }

        /* Periodic Glass Shimmer Sweep across the Card */
        .dna-glow-shimmer-sweep {
          position: absolute;
          top: 0;
          left: -130%;
          width: 65%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(250, 208, 44, 0.16) 45%,
            rgba(255, 255, 255, 0.24) 52%,
            transparent 100%
          );
          transform: skewX(-24deg);
          pointer-events: none;
          z-index: 1;
          animation: dnaShimmerSweep 8s ease-in-out infinite;
        }

        .dna-showcase-grid {
          display: grid;
          grid-template-columns: 1.35fr 1fr;
          gap: clamp(28px, 4vw, 52px);
          align-items: center;
          position: relative;
          z-index: 2;
        }

        .dna-showcase-content {
          display: flex;
          flex-direction: column;
        }

        /* Glowing Pill Badge */
        .dna-showcase-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(250, 208, 44, 0.16);
          border: 1px solid rgba(250, 208, 44, 0.55);
          color: #FAD02C;
          box-shadow: 0 0 18px rgba(250, 208, 44, 0.3);
          font-size: 0.74rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          padding: 6px 14px;
          border-radius: 999px;
          margin-bottom: 18px;
          align-self: flex-start;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        .dna-pill-beacon {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 9px;
          height: 9px;
          flex-shrink: 0;
        }

        .dna-beacon-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #FAD02C;
          box-shadow: 0 0 10px #FAD02C;
        }

        .dna-beacon-ping {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: #FAD02C;
          opacity: 0.85;
          animation: beaconPing 2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }

        .dna-showcase-title {
          font-family: var(--font-heading, serif);
          font-size: clamp(1.6rem, 2.6vw, 2.3rem);
          font-weight: 700;
          line-height: 1.22;
          color: #FAF8F5;
          margin: 0 0 16px;
        }

        .dna-title-glow {
          color: #FAD02C;
          text-shadow: 0 0 20px rgba(250, 208, 44, 0.45);
        }

        .dna-showcase-lead {
          font-size: clamp(0.92rem, 1.4vw, 1.02rem);
          line-height: 1.65;
          color: #D5DDD8;
          margin: 0 0 24px;
        }

        .dna-showcase-lead strong {
          color: #FAD02C;
        }

        .dna-showcase-chips {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-bottom: 30px;
        }

        .dna-chip {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(250, 208, 44, 0.22);
          padding: 9px 13px;
          border-radius: 12px;
          font-size: 0.82rem;
          color: #FAF8F5;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          transition: border-color 0.25s ease, background 0.25s ease;
        }

        .dna-chip:hover {
          border-color: rgba(250, 208, 44, 0.55);
          background: rgba(255, 255, 255, 0.12);
        }

        .dna-chip strong {
          color: #FAD02C;
        }

        .dna-showcase-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 14px;
        }

        .dna-showcase-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 28px;
          font-size: 0.96rem;
          font-weight: 700;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.35);
          cursor: pointer;
          background: linear-gradient(135deg, #FAD02C 0%, #D98804 50%, #B46E08 100%);
          color: #0E261C;
          box-shadow: 0 0 25px rgba(250, 208, 44, 0.45), 0 8px 22px rgba(194, 120, 3, 0.35);
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          font-family: inherit;
        }

        .dna-showcase-btn-primary:hover {
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 0 35px rgba(250, 208, 44, 0.65), 0 12px 28px rgba(194, 120, 3, 0.45);
          background: linear-gradient(135deg, #FFE066 0%, #EAA20E 50%, #C27803 100%);
        }

        .dna-showcase-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 13px 22px;
          font-size: 0.9rem;
          font-weight: 600;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.28);
          background: rgba(255, 255, 255, 0.09);
          color: #FAF8F5;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: inherit;
        }

        .dna-showcase-btn-secondary:hover {
          background: rgba(255, 255, 255, 0.18);
          border-color: rgba(250, 208, 44, 0.5);
          color: #FFFFFF;
        }

        /* Right Media Card with Glowing Outline */
        .dna-showcase-media {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.4), 0 0 30px rgba(52, 211, 153, 0.22);
          border: 1.5px solid rgba(222, 200, 154, 0.4);
          cursor: pointer;
          background: #071A12;
          transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
          min-height: clamp(340px, 34vw, 420px);
          height: 100%;
          display: flex;
        }

        .dna-showcase-media:hover {
          transform: translateY(-3px);
          box-shadow: 0 20px 48px rgba(0, 0, 0, 0.5), 0 0 40px rgba(250, 208, 44, 0.35);
          border-color: rgba(250, 208, 44, 0.7);
        }

        .dna-showcase-video,
        .dna-showcase-img {
          width: 100%;
          height: 100%;
          min-height: clamp(340px, 34vw, 420px);
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }

        .dna-showcase-media:hover .dna-showcase-video,
        .dna-showcase-media:hover .dna-showcase-img {
          transform: scale(1.06);
        }

        .dna-showcase-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(0, 0, 0, 0.2) 0%, rgba(14, 38, 28, 0.75) 100%);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 20px;
          pointer-events: none;
        }

        .dna-showcase-badge-top,
        .dna-showcase-floating-box {
          pointer-events: auto;
        }

        .dna-showcase-badge-top {
          align-self: flex-start;
          background: rgba(14, 38, 28, 0.9);
          -webkit-backdrop-filter: blur(8px);
          backdrop-filter: blur(8px);
          color: #DEC89A;
          border: 1px solid rgba(222, 200, 154, 0.35);
          font-size: 0.68rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          padding: 5px 12px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .dna-showcase-floating-box {
          background: rgba(14, 38, 28, 0.92);
          -webkit-backdrop-filter: blur(10px);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(222, 200, 154, 0.3);
          border-radius: 14px;
          padding: 14px 18px;
          color: #FAF8F5;
        }

        .dna-floating-box-title {
          font-size: 0.88rem;
          font-weight: 700;
          color: #FAD02C;
          margin-bottom: 2px;
        }

        .dna-floating-box-genes {
          font-size: 0.74rem;
          color: #D5DDD8;
          margin-bottom: 6px;
          letter-spacing: 0.04em;
        }

        .dna-floating-box-link {
          font-size: 0.78rem;
          font-weight: 600;
          color: #FAF8F5;
          display: flex;
          align-items: center;
          gap: 5px;
        }

        /* Glowing Keyframes */
        @keyframes dnaBannerGlowPulse {
          0%, 100% {
            box-shadow: 
              0 0 0 1.5px rgba(250, 208, 44, 0.4),
              0 0 32px rgba(250, 208, 44, 0.22),
              0 0 75px rgba(42, 126, 75, 0.3),
              0 24px 60px rgba(10, 30, 20, 0.45);
          }
          50% {
            box-shadow: 
              0 0 0 2.5px rgba(250, 208, 44, 0.75),
              0 0 55px rgba(250, 208, 44, 0.42),
              0 0 110px rgba(42, 126, 75, 0.48),
              0 28px 70px rgba(10, 30, 20, 0.52);
          }
        }

        @keyframes dnaOrbFloat1 {
          0% {
            transform: translate(0, 0) scale(1);
          }
          100% {
            transform: translate(30px, 20px) scale(1.15);
          }
        }

        @keyframes dnaOrbFloat2 {
          0% {
            transform: translate(0, 0) scale(1);
          }
          100% {
            transform: translate(-25px, -15px) scale(1.12);
          }
        }

        @keyframes dnaShimmerSweep {
          0% {
            left: -130%;
            opacity: 0;
          }
          15% {
            opacity: 0.85;
          }
          30% {
            left: 150%;
            opacity: 0;
          }
          100% {
            left: 150%;
            opacity: 0;
          }
        }

        @media (max-width: 960px) {
          .dna-showcase-grid {
            grid-template-columns: 1fr;
          }
          .dna-showcase-media {
            order: -1;
          }
          .dna-showcase-chips {
            grid-template-columns: 1fr;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .dna-showcase-banner,
          .dna-glow-orb-gold,
          .dna-glow-orb-emerald,
          .dna-glow-shimmer-sweep,
          .dna-beacon-ping {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
