import React from 'react';
import { services } from '../data/nutritionData';
import { Check, Star, ArrowRight, Trophy } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollAnimations';

export default function ServicesSection({ onOpenBooking }) {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.12 });

  return (
    <section id="services" ref={sectionRef} className="section section-alt" style={{ overflow: 'hidden' }}>
      <div className="container">
        {/* Header */}
        <div className={`section-header reveal-init ${isRevealed ? 'revealed' : ''}`}>
          <div className="pill-badge pill-badge-forest">
            <Trophy size={14} />
            <span>CLINICAL & SPORTS NUTRITION PROGRAMS</span>
          </div>
          <h2 className="section-title">
            Transform Your Fueling With <span style={{ fontStyle: 'italic', color: 'var(--color-leaf)' }}>Shivangi</span>
          </h2>
          <p className="section-subtitle">
            Whether preparing for national athletic meets or seeking a scientific, 
            permanent solution to metabolic fatigue and body composition.
          </p>
        </div>

        {/* Services Grid with 1. Staggered Cascades & 3. Deck-of-cards Lift */}
        <div className="grid-2" style={{ gap: '32px' }}>
          {services.map((plan, idx) => (
            <div
              key={plan.id}
              className={`deck-card reveal-init stagger-${idx + 1} ${isRevealed ? 'revealed' : ''}`}
              style={{
                background: plan.featured 
                  ? 'linear-gradient(145deg, var(--color-forest) 0%, #0F3320 100%)' 
                  : '#FFFFFF',
                color: plan.featured ? 'var(--bg-primary)' : 'var(--text-primary)',
                borderRadius: '26px',
                padding: 'clamp(24px, 4vw, 44px)',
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
              {/* Badge */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '8px' }}>
                <span
                  style={{
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    padding: '5px 14px',
                    borderRadius: '999px',
                    background: plan.featured ? 'rgba(194, 120, 3, 0.2)' : 'rgba(42, 126, 75, 0.1)',
                    color: plan.featured ? '#FAD02C' : 'var(--color-leaf)',
                    border: plan.featured ? '1px solid rgba(250, 208, 44, 0.4)' : '1px solid rgba(42, 126, 75, 0.25)',
                  }}
                >
                  {plan.badge}
                </span>

                {plan.featured && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#FAD02C', fontSize: '0.82rem', fontWeight: 700 }}>
                    <Star size={14} fill="#FAD02C" />
                    <span>Lead CSS Program</span>
                  </div>
                )}
              </div>

              <div>
                <h3 
                  style={{ 
                    fontSize: 'clamp(1.4rem, 2.5vw, 1.75rem)', 
                    fontWeight: 600, 
                    marginBottom: '8px',
                    color: plan.featured ? 'var(--bg-primary)' : 'var(--text-primary)',
                    fontFamily: 'var(--font-heading)',
                  }}
                >
                  {plan.title}
                </h3>

                <div 
                  style={{ 
                    fontSize: '1.05rem', 
                    fontWeight: 700, 
                    color: plan.featured ? '#FAD02C' : 'var(--color-leaf)',
                    marginBottom: '16px'
                  }}
                >
                  {plan.price} <span style={{ fontSize: '0.85rem', fontWeight: 500, color: plan.featured ? '#D5DDD8' : 'var(--text-muted)' }}>({plan.period})</span>
                </div>

                <p 
                  style={{ 
                    fontSize: '0.96rem', 
                    lineHeight: 1.65, 
                    marginBottom: '26px',
                    color: plan.featured ? '#E8EFEA' : 'var(--text-secondary)'
                  }}
                >
                  {plan.description}
                </p>

                {/* Features List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
                  {plan.features.map((feat, fIdx) => (
                    <div key={fIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                      <div 
                        style={{
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          background: plan.featured ? 'rgba(42, 126, 75, 0.35)' : 'rgba(42, 126, 75, 0.12)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: plan.featured ? '#FAD02C' : 'var(--color-leaf)',
                          flexShrink: 0,
                          marginTop: '2px',
                        }}
                      >
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span 
                        style={{ 
                          fontSize: '0.9rem', 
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

              {/* Bottom Target & Button */}
              <div>
                <div 
                  style={{
                    fontSize: '0.82rem',
                    color: plan.featured ? '#D5DDD8' : 'var(--text-secondary)',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    background: plan.featured ? 'rgba(255, 255, 255, 0.08)' : 'var(--bg-primary)',
                    marginBottom: '22px',
                  }}
                >
                  <strong>Ideal for:</strong> {plan.idealFor}
                </div>

                <button
                  onClick={() => onOpenBooking(plan.title)}
                  className={`btn ${plan.featured ? 'btn-gold' : 'btn-primary'}`}
                  style={{
                    width: '100%',
                    padding: 'clamp(12px, 2.5vw, 15px)',
                    justifyContent: 'center',
                  }}
                >
                  <span>Select {plan.title.split(' ')[0]} Program</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          #services .grid-2 {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
        }
      `}</style>
    </section>
  );
}
