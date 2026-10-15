import React from 'react';
import { clientTestimonials } from '../data/nutritionData';
import { Star, Quote, Award, ShieldCheck, HeartHandshake } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="section" style={{ background: '#ffffff' }}>
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="pill-badge pill-badge-emerald">
            <HeartHandshake size={14} />
            <span>REAL RESULTS & TRANSFORMATIONS</span>
          </div>
          <h2 className="section-title">
            Trusted by Elite Athletes & Health Achievers
          </h2>
          <p className="section-subtitle">
            From podium finishes at national track meets to long-term reversal of metabolic fatigue, 
            here is what athletes and clients experience working with Shivangi.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid-2" style={{ gap: '30px' }}>
          {clientTestimonials.map((story) => (
            <div
              key={story.id}
              style={{
                background: '#fcfbf7',
                border: '1px solid #e8e3d7',
                borderRadius: '24px',
                padding: '36px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
                position: 'relative',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = '#10b981';
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(16, 185, 129, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = '#e8e3d7';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.03)';
              }}
            >
              <div>
                {/* Header: Stars & Tag */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    {[...Array(story.rating)].map((_, i) => (
                      <Star key={i} size={18} fill="#f59e0b" color="#f59e0b" />
                    ))}
                  </div>
                  <span 
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      color: '#059669',
                      background: 'rgba(16, 185, 129, 0.12)',
                      padding: '4px 10px',
                      borderRadius: '6px',
                    }}
                  >
                    {story.tag}
                  </span>
                </div>

                {/* Achievement Highlight */}
                <div 
                  style={{
                    fontSize: '1.05rem',
                    fontWeight: 800,
                    color: '#047857',
                    marginBottom: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <Award size={18} color="#10b981" />
                  <span>{story.achievement}</span>
                </div>

                {/* Quote */}
                <p style={{ fontSize: '0.96rem', color: '#334155', lineHeight: 1.65, fontStyle: 'italic', marginBottom: '24px' }}>
                  "{story.quote}"
                </p>
              </div>

              {/* Author */}
              <div 
                style={{
                  borderTop: '1px solid #e2e8f0',
                  paddingTop: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#0f1f17', margin: 0 }}>
                    {story.name}
                  </h4>
                  <div style={{ fontSize: '0.82rem', color: '#64748b' }}>
                    {story.role}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#059669', fontSize: '0.78rem', fontWeight: 600 }}>
                  <ShieldCheck size={16} />
                  <span>Verified Client</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
