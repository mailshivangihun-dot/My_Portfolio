import React, { useState } from 'react';
import { faqs } from '../data/nutritionData';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState(0);

  const toggleFAQ = (idx) => {
    setOpenIdx(openIdx === idx ? -1 : idx);
  };

  return (
    <section className="section" style={{ background: '#fcfbf7', borderTop: '1px solid #e8e3d7' }}>
      <div className="container" style={{ maxWidth: '860px' }}>
        {/* Header */}
        <div className="section-header">
          <div className="pill-badge pill-badge-emerald">
            <HelpCircle size={14} />
            <span>CLARITY & TRANSPARENCY</span>
          </div>
          <h2 className="section-title">
            Frequently Asked Questions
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
                  background: '#ffffff',
                  borderRadius: '16px',
                  border: isOpen ? '1px solid #10b981' : '1px solid #e2e8f0',
                  boxShadow: isOpen ? '0 8px 24px rgba(16, 185, 129, 0.08)' : '0 2px 6px rgba(0,0,0,0.02)',
                  overflow: 'hidden',
                  transition: 'all 0.25s ease',
                }}
              >
                <button
                  onClick={() => toggleFAQ(index)}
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
                  <span style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f1f17' }}>
                    {faq.q}
                  </span>
                  <div 
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: isOpen ? '#ecfdf5' : '#f1f5f9',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: isOpen ? '#10b981' : '#64748b',
                      flexShrink: 0,
                    }}
                  >
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </div>
                </button>

                {isOpen && (
                  <div 
                    style={{
                      padding: '0 26px 22px',
                      fontSize: '0.95rem',
                      color: '#475569',
                      lineHeight: 1.65,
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
