import React, { useState, useEffect } from 'react';
import { getStoredPrograms } from '../lib/programsService';
import { Check, Star, ArrowRight, Trophy } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollAnimations';

export default function ServicesSection({ onOpenBooking }) {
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

  return (
    <section id="services" ref={sectionRef} className="section section-alt" style={{ overflow: 'hidden' }}>
      <div className="container">
        {/* Header */}
        <div className={`section-header reveal-init ${isRevealed ? 'revealed' : ''}`}>
          <div className="pill-badge pill-badge-forest">
            <Trophy size={14} />
            <span>OUR PROGRAMS</span>
          </div>
          <h2 className="section-title">
            Transform Your Fueling With <span style={{ fontStyle: 'italic', color: 'var(--color-leaf)' }}>Shivangi</span>
          </h2>
          <p className="section-subtitle">
            Scientific, goal-oriented sports and lifestyle nutrition programs tailored around your training load, growth phase, and personal routine.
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
      </div>

      <style>{`
        .programs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
          gap: 28px;
          align-items: stretch;
          justify-content: center;
        }

        @media (min-width: 1081px) {
          .programs-grid.count-3 {
            grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
          }
          .programs-grid.count-2 {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            max-width: 860px;
            margin: 0 auto;
          }
          .programs-grid.count-1 {
            grid-template-columns: 1fr !important;
            max-width: 520px;
            margin: 0 auto;
          }
        }

        @media (max-width: 1080px) {
          .programs-grid {
            grid-template-columns: 1fr !important;
            max-width: 620px;
            margin: 0 auto;
            gap: 32px !important;
          }
        }
      `}</style>
    </section>
  );
}
