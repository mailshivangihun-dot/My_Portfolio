import React, { useState } from 'react';
import { faqs } from '../data/nutritionData';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollAnimations';

export default function FAQSection() {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.12 });
  const [openIdx, setOpenIdx] = useState(0);

  const toggleFAQ = (idx) => {
    setOpenIdx(openIdx === idx ? -1 : idx);
  };

  return (
    <section ref={sectionRef} className="section" style={{ background: 'var(--bg-primary)', overflow: 'hidden' }}>
      <div className="container" style={{ maxWidth: '860px' }}>
        {/* Header */}
        <div className={`section-header reveal-init ${isRevealed ? 'revealed' : ''}`}>
          <div className="pill-badge pill-badge-forest">
            <HelpCircle size={14} />
            <span>CLARITY & TRANSPARENCY</span>
          </div>
          <h2 className="section-title">
            Frequently Asked <span style={{ fontStyle: 'italic', color: 'var(--color-forest)' }}>Questions</span>
          </h2>
          <p className="section-subtitle">
            Everything you need to know about starting your clinical or sports performance fueling journey.
          </p>
        </div>

        {/* FAQs Accordion */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {faqs.map((faq, index) => {
            const isOpen = openIdx === index;
            return (
              <div
                key={index}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '16px',
                  border: isOpen ? '1px solid var(--color-leaf)' : '1px solid var(--card-border)',
                  boxShadow: isOpen ? '0 8px 24px rgba(42, 126, 75, 0.08)' : 'var(--shadow-sm)',
                  overflow: 'hidden',
                  transition: 'all 0.25s ease',
                }}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  style={{
                    width: '100%',
                    padding: '24px 28px',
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
                  <span style={{ fontSize: '1.08rem', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
                    {faq.q}
                  </span>
                  <div 
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: isOpen ? 'var(--color-forest-light)' : 'var(--bg-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: isOpen ? 'var(--color-forest)' : 'var(--text-muted)',
                      flexShrink: 0,
                    }}
                  >
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </div>
                </button>

                {isOpen && (
                  <div 
                    style={{
                      padding: '0 28px 24px',
                      fontSize: '0.96rem',
                      color: 'var(--text-secondary)',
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
      </div>
    </section>
  );
}
