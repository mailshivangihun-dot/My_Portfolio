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
    <section id="pillars" className="section" style={{ background: '#FAF8F5' }}>
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="pill-badge pill-badge-forest">
            <Sparkles size={14} />
            <span>THE SCIENTIFIC FRAMEWORK</span>
          </div>
          <h2 className="section-title">
            The 4 Pillars of <span style={{ fontStyle: 'italic', color: 'var(--color-forest)' }}>High-Performance</span> Fueling
          </h2>
          <p className="section-subtitle">
            How Shivangi translates complex exercise biochemistry, clinical gut physiology, 
            and behavioral psychology into sustainable, high-energy daily living.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid-2" style={{ gap: '28px' }}>
          {fourPillars.map((pillar) => {
            const Icon = iconMap[pillar.icon] || Zap;
            return (
              <div
                key={pillar.id}
                className="offwhite-card"
                style={{
                  padding: '38px',
                  borderRadius: '24px',
                  position: 'relative',
                  overflow: 'hidden',
                  background: '#FFFFFF',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.borderColor = 'var(--color-forest)';
                  e.currentTarget.style.boxShadow = '0 16px 36px rgba(20, 56, 43, 0.08)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'var(--card-border)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                }}
              >
                {/* Accent top stripe */}
                <div 
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: 'linear-gradient(90deg, var(--color-forest) 0%, var(--color-gold) 100%)',
                  }}
                />

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '18px' }}>
                  <div 
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      background: 'var(--color-forest-light)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--color-forest)',
                    }}
                  >
                    <Icon size={22} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.74rem', color: 'var(--color-gold)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      Pillar 0{pillar.id}
                    </span>
                    <h3 style={{ fontSize: '1.45rem', color: 'var(--text-primary)', fontWeight: 600, margin: 0, fontFamily: 'var(--font-heading)' }}>
                      {pillar.title}
                    </h3>
                  </div>
                </div>

                <div style={{ fontSize: '0.94rem', color: 'var(--color-forest)', fontWeight: 600, marginBottom: '12px' }}>
                  {pillar.tagline}
                </div>

                <p style={{ fontSize: '0.96rem', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '24px' }}>
                  {pillar.description}
                </p>

                {/* Benefits List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', borderTop: '1px solid var(--card-border)', paddingTop: '18px' }}>
                  {pillar.benefits.map((b, bIdx) => (
                    <div key={bIdx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                      <CheckCircle size={16} color="var(--color-forest)" style={{ flexShrink: 0 }} />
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
