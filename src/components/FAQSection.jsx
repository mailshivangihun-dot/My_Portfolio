import React, { useState } from 'react';
import { coreFaqs, faqs as clinicalFaqs } from '../data/nutritionData';
import { 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight, 
  Sparkles,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollAnimations';

export default function FAQSection({ onOpenBooking }) {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.1 });
  const [showClinical, setShowClinical] = useState(false);
  const [openClinicalIdx, setOpenClinicalIdx] = useState(-1);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const toggleClinicalFAQ = (idx) => {
    setOpenClinicalIdx(openClinicalIdx === idx ? -1 : idx);
  };

  return (
    <section 
      id="faq" 
      ref={sectionRef} 
      style={{ 
        background: 'linear-gradient(172deg, #BDC9C3 0%, #B6C2BC 50%, #AEBAB4 100%)',
        position: 'relative',
        overflow: 'hidden',
        padding: 'clamp(64px, 8vw, 110px) 0 clamp(70px, 8vw, 120px)',
        color: '#16261D',
      }}
    >
      {/* Subtle organic light reflections */}
      <div 
        style={{
          position: 'absolute',
          top: '-10%',
          right: '15%',
          width: 'min(500px, 85vw)',
          height: 'min(500px, 85vw)',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.35) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div 
        style={{
          position: 'absolute',
          bottom: '-10%',
          left: '10%',
          width: 'min(550px, 85vw)',
          height: 'min(550px, 85vw)',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34, 70, 50, 0.05) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ maxWidth: '1180px', position: 'relative', zIndex: 2 }}>
        {/* Header */}
        <div 
          className={`section-header reveal-init ${isRevealed ? 'revealed' : ''}`}
          style={{ marginBottom: 'clamp(36px, 6vw, 64px)', textAlign: 'center' }}
        >
          <h2 
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.4rem, 5.5vw, 4.8rem)',
              fontWeight: 500,
              color: '#14221A',
              letterSpacing: '-0.02em',
              marginBottom: '16px',
              lineHeight: 1.1,
            }}
          >
            FAQ
          </h2>

          <p 
            style={{
              fontSize: 'clamp(0.98rem, 2vw, 1.15rem)',
              color: '#324539',
              maxWidth: '640px',
              margin: '0 auto',
              lineHeight: 1.65,
            }}
          >
            Everything you need to know about working with Shivangi Hun, personalized meal planning, and ongoing consultations.
          </p>
        </div>

        {/* 3 Columns x 2 Rows FAQ Grid (matching slide design & background) */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: 'clamp(18px, 3vw, 36px) clamp(18px, 3vw, 40px)',
            marginBottom: 'clamp(36px, 5vw, 54px)',
          }}
          className="faq-slide-grid"
        >
          {coreFaqs.map((faq, index) => {
            const isHovered = hoveredIdx === index;

            return (
              <div
                key={faq.q}
                onMouseEnter={() => setHoveredIdx(index)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`reveal-init stagger-${(index % 3) + 1} ${isRevealed ? 'revealed' : ''}`}
                style={{
                  background: isHovered 
                    ? 'rgba(255, 255, 255, 0.38)' 
                    : 'rgba(255, 255, 255, 0.20)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  borderRadius: '20px',
                  border: isHovered 
                    ? '1px solid rgba(255, 255, 255, 0.65)' 
                    : '1px solid rgba(255, 255, 255, 0.35)',
                  boxShadow: isHovered 
                    ? '0 16px 32px rgba(22, 45, 32, 0.08)' 
                    : '0 4px 16px rgba(22, 45, 32, 0.03)',
                  padding: 'clamp(22px, 4vw, 36px) clamp(18px, 4vw, 32px)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
                }}
              >
                {/* Question */}
                <h3 
                  style={{
                    fontSize: '1.32rem',
                    fontWeight: 600,
                    color: '#14221A',
                    fontFamily: 'var(--font-body)',
                    lineHeight: 1.35,
                    margin: 0,
                    letterSpacing: '-0.01em',
                  }}
                >
                  {faq.q}
                </h3>

                {/* Answer */}
                <p 
                  style={{
                    fontSize: '1.04rem',
                    lineHeight: 1.7,
                    color: '#304236',
                    margin: 0,
                    flexGrow: 1,
                  }}
                >
                  {faq.action ? (
                    <>
                      To begin, simply reach out to us through our{' '}
                      <button
                        onClick={() => onOpenBooking ? onOpenBooking('FAQ Contact Form') : null}
                        style={{
                          background: 'none',
                          border: 'none',
                          padding: 0,
                          color: '#0E3B24',
                          fontWeight: 700,
                          textDecoration: 'underline',
                          cursor: 'pointer',
                          fontFamily: 'inherit',
                          fontSize: 'inherit',
                        }}
                      >
                        contact form
                      </button>
                      .
                    </>
                  ) : (
                    faq.a
                  )}
                </p>

                {/* Direct Action button for Question 1 */}
                {faq.action && (
                  <div style={{ paddingTop: '10px' }}>
                    <button
                      onClick={() => onOpenBooking ? onOpenBooking('FAQ Getting Started') : null}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        background: 'rgba(255, 255, 255, 0.45)',
                        border: '1px solid rgba(255, 255, 255, 0.6)',
                        padding: '8px 16px',
                        borderRadius: '999px',
                        color: '#133522',
                        fontWeight: 600,
                        fontSize: '0.86rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#FFFFFF';
                        e.currentTarget.style.transform = 'translateX(2px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.45)';
                        e.currentTarget.style.transform = 'translateX(0)';
                      }}
                    >
                      <span>Open Contact Form</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Clinical & Scientific Deep Dive Accordion Toggle */}
        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <button
            onClick={() => setShowClinical(!showClinical)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(255, 255, 255, 0.35)',
              border: '1px solid rgba(255, 255, 255, 0.55)',
              borderRadius: '999px',
              padding: '12px 24px',
              fontSize: '0.92rem',
              fontWeight: 600,
              color: '#16281D',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
              backdropFilter: 'blur(8px)',
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.65)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.35)'}
          >
            <Sparkles size={15} color="#18482E" />
            <span>{showClinical ? 'Hide' : 'View'} Sports Science & Clinical FAQs</span>
            {showClinical ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>
        </div>

        {/* Collapsible Clinical FAQs */}
        {showClinical && (
          <div 
            style={{ 
              maxWidth: '860px', 
              margin: '32px auto 0', 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '14px' 
            }}
          >
            {clinicalFaqs.map((faq, index) => {
              const isOpen = openClinicalIdx === index;
              return (
                <div
                  key={index}
                  style={{
                    background: 'rgba(255, 255, 255, 0.45)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    borderRadius: '16px',
                    border: isOpen ? '1px solid #18482E' : '1px solid rgba(255, 255, 255, 0.55)',
                    boxShadow: isOpen ? '0 8px 24px rgba(22, 45, 32, 0.08)' : 'none',
                    overflow: 'hidden',
                    transition: 'all 0.25s ease',
                  }}
                >
                  <button
                    onClick={() => toggleClinicalFAQ(index)}
                    style={{
                      width: '100%',
                      padding: '22px 26px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '16px',
                      background: 'transparent',
                      border: 'none',
                      textAlign: 'left',
                      cursor: 'pointer',
                    }}
                  >
                    <span style={{ fontSize: '1.05rem', fontWeight: 600, color: '#16281D', fontFamily: 'var(--font-heading)' }}>
                      {faq.q}
                    </span>
                    <div 
                      style={{
                        width: '30px',
                        height: '30px',
                        borderRadius: '50%',
                        background: isOpen ? '#18482E' : 'rgba(255, 255, 255, 0.6)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: isOpen ? '#FFFFFF' : '#324539',
                        flexShrink: 0,
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  </button>

                  {isOpen && (
                    <div 
                      style={{
                        padding: '0 26px 22px',
                        fontSize: '0.96rem',
                        color: '#324539',
                        lineHeight: 1.68,
                      }}
                    >
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .faq-slide-grid {
            grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)) !important;
            gap: 20px !important;
          }
        }
        @media (max-width: 600px) {
          .faq-slide-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
        }
      `}</style>
    </section>
  );
}
