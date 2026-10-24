import React, { useState } from 'react';
import { 
  ClipboardCheck, 
  Sliders, 
  HeartHandshake, 
  TrendingUp, 
  MessageSquareHeart, 
  ShieldCheck, 
  ArrowRight, 
  Calendar,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollAnimations';

export default function HowItWorks({ onOpenBooking }) {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.1 });
  const [hoveredCard, setHoveredCard] = useState(null);

  const steps = [
    {
      number: '01',
      title: 'Assessment',
      description: 'We start with a comprehensive assessment to understand your needs and goals.',
      icon: ClipboardCheck,
      details: 'Metabolic history, lifestyle routine, blood work review & dietary audit.',
    },
    {
      number: '02',
      title: 'Personalization',
      description: 'Based on the assessment, we create a personalized nutrition plan just for you.',
      icon: Sliders,
      details: 'Bio-individual macro ratios, meal timing & gut-friendly whole foods.',
    },
    {
      number: '03',
      title: 'Support',
      description: 'Our team provides continuous support and guidance throughout your journey.',
      icon: HeartHandshake,
      details: 'Direct messaging, weekly habit check-ins & real-time answers.',
    },
    {
      number: '04',
      title: 'Progress Tracking',
      description: 'We monitor your progress and adjust the plan as needed to ensure success.',
      icon: TrendingUp,
      details: 'Energy levels, recovery speed, body composition & stamina metrics.',
    },
    {
      number: '05',
      title: 'Feedback',
      description: 'Your feedback is crucial. We listen and adapt to make sure you\'re on the right track.',
      icon: MessageSquareHeart,
      details: 'Collaborative adjustments based on your schedule, cravings & social life.',
    },
    {
      number: '06',
      title: 'Maintenance',
      description: 'Once you achieve your goals, we help you maintain a healthy lifestyle for the long term.',
      icon: ShieldCheck,
      details: 'Permanent lifestyle strategies, intuitive fueling & sustainable vitality.',
    },
  ];

  return (
    <section 
      id="how-it-works" 
      ref={sectionRef} 
      style={{
        position: 'relative',
        background: 'linear-gradient(168deg, #376648 0%, #2E5A3D 50%, #244931 100%)',
        color: '#FAF8F5',
        padding: 'clamp(64px, 8vw, 110px) 0 clamp(70px, 8vw, 120px)',
        overflow: 'hidden',
      }}
    >
      {/* Ambient Botanical Glows */}
      <div 
        style={{
          position: 'absolute',
          top: '-15%',
          left: '20%',
          width: 'min(550px, 90vw)',
          height: 'min(550px, 90vw)',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(222, 200, 154, 0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div 
        style={{
          position: 'absolute',
          bottom: '-10%',
          right: '10%',
          width: 'min(600px, 90vw)',
          height: 'min(600px, 90vw)',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(74, 158, 107, 0.18) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {/* Section Header */}
        <div 
          className={`section-header reveal-init ${isRevealed ? 'revealed' : ''}`}
          style={{ marginBottom: 'clamp(36px, 6vw, 64px)', textAlign: 'center' }}
        >
          <div 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 18px',
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.12)',
              border: '1px solid rgba(255, 255, 255, 0.22)',
              color: '#DEC89A',
              fontSize: '0.8rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '20px',
              backdropFilter: 'blur(8px)',
              maxWidth: '100%',
              boxSizing: 'border-box',
            }}
          >
            <Sparkles size={14} style={{ flexShrink: 0 }} />
            <span>The Clinical Methodology</span>
          </div>

          <h2 
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 5vw, 4.2rem)',
              fontWeight: 500,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
              marginBottom: '18px',
              lineHeight: 1.15,
              wordWrap: 'break-word',
            }}
          >
            How It Works
          </h2>

          <p 
            style={{
              fontSize: 'clamp(0.98rem, 2vw, 1.15rem)',
              color: 'rgba(250, 248, 245, 0.88)',
              maxWidth: '680px',
              margin: '0 auto',
              lineHeight: 1.7,
            }}
          >
            A high-touch, science-backed framework designed to transform your relationship with food, 
            optimize performance, and build lifelong metabolic vitality.
          </p>
        </div>

        {/* 6 Steps Grid (2 rows x 3 columns on desktop) */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: 'clamp(18px, 3vw, 32px)',
            marginBottom: 'clamp(40px, 6vw, 60px)',
          }}
          className="how-it-works-grid"
        >
          {steps.map((item, index) => {
            const Icon = item.icon;
            const isHovered = hoveredCard === index;

            return (
              <div
                key={item.number}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`reveal-init stagger-${(index % 3) + 1} ${isRevealed ? 'revealed' : ''}`}
                style={{
                  position: 'relative',
                  background: isHovered 
                    ? 'rgba(255, 255, 255, 0.12)' 
                    : 'rgba(255, 255, 255, 0.07)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  borderRadius: '24px',
                  border: isHovered 
                    ? '1px solid rgba(222, 200, 154, 0.55)' 
                    : '1px solid rgba(255, 255, 255, 0.14)',
                  padding: 'clamp(24px, 4vw, 36px) clamp(18px, 4vw, 32px)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  transform: isHovered ? 'translateY(-6px)' : 'translateY(0)',
                  boxShadow: isHovered 
                    ? '0 20px 40px rgba(0, 0, 0, 0.25), 0 0 24px rgba(222, 200, 154, 0.15)' 
                    : '0 8px 24px rgba(0, 0, 0, 0.12)',
                  transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                  cursor: 'default',
                }}
              >
                {/* Card Header: Number Badge & Icon */}
                <div 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div 
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '14px',
                      background: isHovered 
                        ? 'rgba(222, 200, 154, 0.22)' 
                        : 'rgba(255, 255, 255, 0.12)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: isHovered ? '#DEC89A' : '#FFFFFF',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <Icon size={22} />
                  </div>

                  <span 
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.4rem',
                      fontWeight: 700,
                      color: isHovered ? '#DEC89A' : 'rgba(255, 255, 255, 0.45)',
                      transition: 'color 0.3s ease',
                    }}
                  >
                    {item.number}
                  </span>
                </div>

                {/* Title */}
                <h3 
                  style={{
                    fontSize: '1.4rem',
                    fontWeight: 600,
                    color: '#FFFFFF',
                    margin: '4px 0 0',
                    fontFamily: 'var(--font-body)',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {item.title}
                </h3>

                {/* Primary Description from Slide */}
                <p 
                  style={{
                    fontSize: '1.02rem',
                    lineHeight: 1.68,
                    color: 'rgba(255, 255, 255, 0.92)',
                    margin: 0,
                  }}
                >
                  {item.description}
                </p>

                {/* Subtle Clinical Detail Tag */}
                <div 
                  style={{
                    marginTop: 'auto',
                    paddingTop: '16px',
                    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '0.85rem',
                    color: isHovered ? '#DEC89A' : 'rgba(255, 255, 255, 0.7)',
                    transition: 'color 0.3s ease',
                  }}
                >
                  <CheckCircle2 size={15} style={{ flexShrink: 0, color: '#6EE7B7' }} />
                  <span>{item.details}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Card */}
        <div 
          className={`reveal-init ${isRevealed ? 'revealed' : ''}`}
          style={{
            background: 'rgba(0, 0, 0, 0.22)',
            backdropFilter: 'blur(16px)',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.18)',
            padding: 'clamp(22px, 4vw, 36px) clamp(18px, 4vw, 40px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '24px',
          }}
        >
          <div>
            <h4 
              style={{
                fontSize: 'clamp(1.15rem, 3vw, 1.35rem)',
                fontWeight: 600,
                color: '#FFFFFF',
                marginBottom: '6px',
              }}
            >
              Ready to take the first step with Shivangi Hun?
            </h4>
            <p 
              style={{
                color: 'rgba(250, 248, 245, 0.82)',
                fontSize: 'clamp(0.88rem, 1.8vw, 0.98rem)',
                margin: 0,
              }}
            >
              Book your comprehensive nutrition assessment and receive a personalized evidence-based protocol.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', width: '100%' }}>
            <button
              onClick={() => onOpenBooking ? onOpenBooking('How It Works Section') : null}
              className="btn btn-primary"
              style={{
                background: '#FAF8F5',
                color: '#16462E',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
                fontWeight: 700,
                padding: 'clamp(12px, 3vw, 16px) clamp(20px, 4vw, 32px)',
              }}
            >
              <Calendar size={18} />
              <span>Book Your Assessment</span>
              <ArrowRight size={16} />
            </button>
            <a
              href="#services"
              className="btn btn-secondary"
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                color: '#FAF8F5',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                padding: 'clamp(12px, 3vw, 16px) clamp(18px, 4vw, 26px)',
              }}
            >
              <span>Explore Programs</span>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .how-it-works-grid {
            grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)) !important;
            gap: 20px !important;
          }
        }
        @media (max-width: 600px) {
          .how-it-works-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
        }
      `}</style>
    </section>
  );
}
