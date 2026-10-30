import React, { useState, useEffect } from 'react';
import { getStoredPrograms } from '../lib/programsService';
import { Check, Star, ArrowRight, Trophy, Dna, Sparkles, ShieldCheck, Truck, Microscope } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollAnimations';

export default function ServicesSection({ onOpenBooking, onOpenDnaPage }) {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.12 });
  const [programs, setPrograms] = useState(() => getStoredPrograms());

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
                <div style={{ marginBottom: '18px' }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '6px' }}>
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
                    <span 
                      style={{ 
                        fontSize: '0.92rem', 
                        fontWeight: 600, 
                        color: plan.featured ? '#D5DDD8' : 'var(--text-muted)' 
                      }}
                    >
                      {plan.period}
                    </span>
                  </div>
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
                </div>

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
            DNA TESTING KIT SHOWCASE CARD (BELOW THE PROGRAM CARDS)
            ============================================================= */}
        <div className={`dna-showcase-banner reveal-init ${isRevealed ? 'revealed' : ''}`}>
          <div className="dna-showcase-grid">
            {/* Left Content */}
            <div className="dna-showcase-content">
              <div className="dna-showcase-pill">
                <Dna size={14} />
                <span>MUHDO DNA TEST • 187+ GENETIC INSIGHTS</span>
              </div>

              <h3 className="dna-showcase-title">
                MUHDO DNA Test: Discover What Makes You Unique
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
                  <Truck size={14} color="#FAD02C" />
                  <span><strong>Doorstep Delivery & Pickup:</strong> Prepaid Return Packaging</span>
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
                  <span>Book your DNA Kit Today</span>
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

            {/* Right Visual Image */}
            <div className="dna-showcase-media" onClick={handleDnaClick} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') handleDnaClick(); }}>
              <img
                src="https://images.unsplash.com/photo-1637929476734-bd7f5f78e40a?auto=format&fit=crop&w=1200&q=80"
                alt="MUHDO DNA double helix genetic structure and sports nutrigenomics"
                className="dna-showcase-img"
              />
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
                    <ArrowRight size={13} />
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

        /* DNA Showcase Banner Styles */
        .dna-showcase-banner {
          background: linear-gradient(145deg, #0E261C 0%, #153A2A 55%, #1C4D38 100%);
          border-radius: clamp(22px, 3.5vw, 32px);
          padding: clamp(28px, 4.5vw, 52px);
          color: #FAF8F5;
          border: 1px solid rgba(222, 200, 154, 0.3);
          box-shadow: 0 20px 60px rgba(14, 38, 28, 0.22);
          position: relative;
          overflow: hidden;
          margin-top: 10px;
        }

        .dna-showcase-grid {
          display: grid;
          grid-template-columns: 1.35fr 1fr;
          gap: clamp(28px, 4vw, 52px);
          align-items: center;
        }

        .dna-showcase-content {
          display: flex;
          flex-direction: column;
        }

        .dna-showcase-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: rgba(222, 200, 154, 0.16);
          border: 1px solid rgba(222, 200, 154, 0.35);
          color: #FAD02C;
          font-size: 0.74rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          padding: 6px 14px;
          border-radius: 999px;
          margin-bottom: 18px;
          align-self: flex-start;
        }

        .dna-showcase-title {
          font-family: var(--font-heading, serif);
          font-size: clamp(1.6rem, 2.6vw, 2.3rem);
          font-weight: 700;
          line-height: 1.22;
          color: #FAF8F5;
          margin: 0 0 16px;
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
          background: rgba(255, 255, 255, 0.07);
          border: 1px solid rgba(255, 255, 255, 0.12);
          padding: 8px 12px;
          border-radius: 10px;
          font-size: 0.82rem;
          color: #FAF8F5;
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
          border: none;
          cursor: pointer;
          background: linear-gradient(135deg, var(--color-gold, #C27803) 0%, #A16207 100%);
          color: #FFFFFF;
          box-shadow: 0 6px 20px rgba(194, 120, 3, 0.35);
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          font-family: inherit;
        }

        .dna-showcase-btn-primary:hover {
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 10px 28px rgba(194, 120, 3, 0.48);
          background: linear-gradient(135deg, #D98804 0%, #B46E08 100%);
        }

        .dna-showcase-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 13px 22px;
          font-size: 0.9rem;
          font-weight: 600;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.25);
          background: rgba(255, 255, 255, 0.08);
          color: #FAF8F5;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: inherit;
        }

        .dna-showcase-btn-secondary:hover {
          background: rgba(255, 255, 255, 0.16);
          border-color: rgba(255, 255, 255, 0.45);
        }

        /* Right Media Card */
        .dna-showcase-media {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.35);
          border: 1px solid rgba(222, 200, 154, 0.3);
          cursor: pointer;
          background: #0A1C14;
        }

        .dna-showcase-img {
          width: 100%;
          height: clamp(260px, 32vw, 360px);
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }

        .dna-showcase-media:hover .dna-showcase-img {
          transform: scale(1.05);
        }

        .dna-showcase-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(0, 0, 0, 0.2) 0%, rgba(14, 38, 28, 0.75) 100%);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 20px;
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
      `}</style>
    </section>
  );
}
