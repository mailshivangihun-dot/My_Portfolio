import React from 'react';
import { clientTestimonials } from '../data/nutritionData';
import { Star, Award, ShieldCheck, HeartHandshake } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollAnimations';

export default function Testimonials() {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.12 });

  return (
    <section id="testimonials" ref={sectionRef} className="section section-alt" style={{ overflow: 'hidden' }}>
      <div className="container">
        {/* Header */}
        <div className={`section-header reveal-init ${isRevealed ? 'revealed' : ''}`}>
          <div className="pill-badge pill-badge-forest">
            <HeartHandshake size={14} />
            <span>REAL RESULTS & TRANSFORMATIONS</span>
          </div>
          <h2 className="section-title">
            Trusted by Elite Athletes & <span style={{ fontStyle: 'italic', color: 'var(--color-forest)' }}>Health Achievers</span>
          </h2>
          <p className="section-subtitle">
            From podium finishes at national track meets to long-term reversal of metabolic fatigue, 
            here is what athletes and clients experience working with Shivangi.
          </p>
        </div>

        {/* Testimonials Grid with Staggered Cascades */}
        <div className="grid-2" style={{ gap: '30px' }}>
          {clientTestimonials.map((story, idx) => (
            <div
              key={story.id}
              className={`deck-card reveal-init stagger-${idx + 1} ${isRevealed ? 'revealed' : ''}`}
              style={{
                background: '#FFFFFF',
                border: '1px solid var(--card-border)',
                borderRadius: '24px',
                padding: 'clamp(20px, 4vw, 38px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: 'var(--shadow-sm)',
                position: 'relative',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = 'var(--color-forest)';
                e.currentTarget.style.boxShadow = 'var(--shadow-md)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'var(--card-border)';
                e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
              }}
            >
              <div>
                {/* Header: Stars & Tag */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '8px' }}>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    {[...Array(story.rating)].map((_, i) => (
                      <Star key={i} size={17} fill="#B8860B" color="#B8860B" />
                    ))}
                  </div>
                  <span 
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      color: 'var(--color-forest)',
                      background: 'var(--color-forest-light)',
                      padding: '4px 12px',
                      borderRadius: '6px',
                    }}
                  >
                    {story.tag}
                  </span>
                </div>

                {/* Achievement Highlight */}
                <div 
                  style={{
                    fontSize: 'clamp(0.96rem, 2vw, 1.08rem)',
                    fontWeight: 700,
                    color: 'var(--color-forest)',
                    marginBottom: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <Award size={18} color="var(--color-gold)" style={{ flexShrink: 0 }} />
                  <span>{story.achievement}</span>
                </div>

                {/* Quote */}
                <p style={{ fontSize: 'clamp(0.94rem, 2vw, 1.02rem)', color: 'var(--text-secondary)', lineHeight: 1.68, fontStyle: 'italic', marginBottom: '26px', fontFamily: 'var(--font-heading)' }}>
                  "{story.quote}"
                </p>
              </div>

              {/* Author */}
              <div 
                style={{
                  borderTop: '1px solid var(--card-border)',
                  paddingTop: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '10px',
                }}
              >
                <div>
                  <h4 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0, fontFamily: 'var(--font-body)' }}>
                    {story.name}
                  </h4>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    {story.role}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--color-forest)', fontSize: '0.78rem', fontWeight: 600 }}>
                  <ShieldCheck size={16} />
                  <span>Verified Client</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          #testimonials .grid-2 {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }
        }
      `}</style>
    </section>
  );
}
