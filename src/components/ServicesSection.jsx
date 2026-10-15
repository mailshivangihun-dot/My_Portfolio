import React from 'react';
import { services } from '../data/nutritionData';
import { Check, Star, ArrowRight, Zap, Trophy, ShieldCheck, HeartPulse } from 'lucide-react';

export default function ServicesSection({ onOpenBooking }) {
  return (
    <section id="services" className="section" style={{ background: '#fcfbf7' }}>
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="pill-badge pill-badge-emerald">
            <Trophy size={14} />
            <span>CLINICAL & SPORTS NUTRITION PROGRAMS</span>
          </div>
          <h2 className="section-title">
            Transform Your Fueling With Shivangi
          </h2>
          <p className="section-subtitle">
            Whether you are preparing for national athletic trials or seeking a scientific, 
            permanent solution to metabolic fatigue and body composition.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid-2" style={{ gap: '32px' }}>
          {services.map((plan) => (
            <div
              key={plan.id}
              style={{
                background: plan.featured 
                  ? 'linear-gradient(145deg, #0f382c 0%, #061811 100%)' 
                  : '#ffffff',
                color: plan.featured ? '#ffffff' : '#0f1f17',
                borderRadius: '26px',
                padding: '40px',
                border: plan.featured 
                  ? '2px solid #10b981' 
                  : '1px solid #e2e8f0',
                boxShadow: plan.featured 
                  ? '0 20px 48px rgba(16, 185, 129, 0.22)' 
                  : '0 8px 24px rgba(0,0,0,0.04)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {/* Badge */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <span
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    padding: '4px 12px',
                    borderRadius: '999px',
                    background: plan.featured ? 'rgba(16, 185, 129, 0.25)' : 'rgba(16, 185, 129, 0.1)',
                    color: plan.featured ? '#34d399' : '#059669',
                    border: plan.featured ? '1px solid rgba(16, 185, 129, 0.4)' : '1px solid rgba(16, 185, 129, 0.2)',
                  }}
                >
                  {plan.badge}
                </span>

                {plan.featured && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#fbbf24', fontSize: '0.8rem', fontWeight: 700 }}>
                    <Star size={14} fill="#fbbf24" />
                    <span>Lead CSS Program</span>
                  </div>
                )}
              </div>

              <div>
                <h3 
                  style={{ 
                    fontSize: '1.65rem', 
                    fontWeight: 800, 
                    marginBottom: '8px',
                    color: plan.featured ? '#ffffff' : '#0f1f17'
                  }}
                >
                  {plan.title}
                </h3>

                <div 
                  style={{ 
                    fontSize: '1.05rem', 
                    fontWeight: 700, 
                    color: plan.featured ? '#fbbf24' : '#059669',
                    marginBottom: '16px'
                  }}
                >
                  {plan.price} <span style={{ fontSize: '0.85rem', fontWeight: 500, color: plan.featured ? '#94a3b8' : '#64748b' }}>({plan.period})</span>
                </div>

                <p 
                  style={{ 
                    fontSize: '0.94rem', 
                    lineHeight: 1.6, 
                    marginBottom: '24px',
                    color: plan.featured ? '#cbd5e1' : '#536b5e'
                  }}
                >
                  {plan.description}
                </p>

                {/* Features List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px' }}>
                  {plan.features.map((feat, fIdx) => (
                    <div key={fIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                      <div 
                        style={{
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          background: plan.featured ? 'rgba(16, 185, 129, 0.2)' : '#ecfdf5',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#10b981',
                          flexShrink: 0,
                          marginTop: '2px',
                        }}
                      >
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span 
                        style={{ 
                          fontSize: '0.88rem', 
                          color: plan.featured ? '#e2e8f0' : '#334155',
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
                    fontSize: '0.8rem',
                    color: plan.featured ? '#94a3b8' : '#64748b',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    background: plan.featured ? 'rgba(255,255,255,0.05)' : '#f8fafc',
                    marginBottom: '20px',
                  }}
                >
                  <strong>Ideal for:</strong> {plan.idealFor}
                </div>

                <button
                  onClick={() => onOpenBooking(plan.title)}
                  className={`btn ${plan.featured ? 'btn-primary' : 'btn-secondary-light'}`}
                  style={{
                    width: '100%',
                    padding: '14px',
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
    </section>
  );
}
