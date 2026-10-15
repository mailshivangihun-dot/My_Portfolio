import React from 'react';
import { fourPillars } from '../data/nutritionData';
import { Zap, HeartPulse, Activity, UtensilsCrossed, CheckCircle, Sparkles } from 'lucide-react';

export default function PillarsSection() {
  const iconMap = {
    Zap: Zap,
    HeartPulse: HeartPulse,
    Activity: Activity,
    UtensilsCrossed: UtensilsCrossed,
  };

  return (
    <section id="pillars" className="section section-dark" style={{ background: '#061811' }}>
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="pill-badge pill-badge-dark">
            <Sparkles size={14} />
            <span>THE SCIENTIFIC FRAMEWORK</span>
          </div>
          <h2 className="section-title">
            The 4 Pillars of High-Performance Fueling
          </h2>
          <p className="section-subtitle">
            How we translate complex exercise biochemistry, clinical gut physiology, 
            and behavioral psychology into sustainable daily vigor.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid-2" style={{ gap: '28px' }}>
          {fourPillars.map((pillar) => {
            const Icon = iconMap[pillar.icon] || Zap;
            return (
              <div
                key={pillar.id}
                className="glass-panel-dark"
                style={{
                  padding: '36px',
                  borderRadius: '24px',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.borderColor = `${pillar.accent}60`;
                  e.currentTarget.style.boxShadow = `0 16px 36px ${pillar.accent}20`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {/* Accent top gradient stripe */}
                <div 
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: `linear-gradient(90deg, ${pillar.accent} 0%, transparent 100%)`,
                  }}
                />

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '18px' }}>
                  <div 
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '14px',
                      background: `${pillar.accent}20`,
                      border: `1px solid ${pillar.accent}45`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: pillar.accent,
                    }}
                  >
                    <Icon size={24} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.78rem', color: pillar.accent, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      Pillar 0{pillar.id}
                    </span>
                    <h3 style={{ fontSize: '1.4rem', color: '#ffffff', fontWeight: 700, margin: 0 }}>
                      {pillar.title}
                    </h3>
                  </div>
                </div>

                <div style={{ fontSize: '0.94rem', color: '#34d399', fontWeight: 600, marginBottom: '12px' }}>
                  {pillar.tagline}
                </div>

                <p style={{ fontSize: '0.94rem', color: '#cbd5e1', lineHeight: 1.6, marginBottom: '22px' }}>
                  {pillar.description}
                </p>

                {/* Benefits List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '1px solid rgba(255, 255, 255, 0.06)', paddingTop: '16px' }}>
                  {pillar.benefits.map((b, bIdx) => (
                    <div key={bIdx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.86rem', color: '#94a3b8' }}>
                      <CheckCircle size={16} color={pillar.accent} style={{ flexShrink: 0 }} />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
