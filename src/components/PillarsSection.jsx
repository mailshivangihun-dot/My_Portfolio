import React, { useState } from 'react';
import { fourPillars } from '../data/nutritionData';
import { Zap, HeartPulse, Activity, UtensilsCrossed, CheckCircle, Sparkles } from 'lucide-react';
import { useScrollReveal, useParallax } from '../hooks/useScrollAnimations';

export default function PillarsSection() {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.12 });
  const parallaxOffset = useParallax(0.12);

  const iconMap = {
    Zap: Zap,
    HeartPulse: HeartPulse,
    Activity: Activity,
    UtensilsCrossed: UtensilsCrossed,
  };

  return (
    <section 
      id="pillars" 
      ref={sectionRef} 
      className="section" 
      style={{ 
        background: 'var(--bg-primary)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* 2. Parallax Floating Ambient Orbs with Nutrient Tints */}
      <div 
        className="parallax-orb animate-float-orb"
        style={{
          top: '10%',
          right: '5%',
          width: '380px',
          height: '380px',
          background: 'radial-gradient(circle, rgba(224, 83, 21, 0.08) 0%, transparent 70%)',
          transform: `translateY(${parallaxOffset * -0.5}px)`,
        }}
      />
      <div 
        className="parallax-orb"
        style={{
          bottom: '8%',
          left: '2%',
          width: '420px',
          height: '420px',
          background: 'radial-gradient(circle, rgba(42, 126, 75, 0.08) 0%, transparent 70%)',
          transform: `translateY(${parallaxOffset * 0.4}px)`,
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {/* 1. Fade-in / Slide-in Section Header */}
        <div className={`section-header reveal-init ${isRevealed ? 'revealed' : ''}`}>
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

        {/* 2. Draw-on Scroll SVG Connecting Circuit Line */}
        <div style={{ width: '100%', maxWidth: '880px', margin: '0 auto 28px', height: '24px', display: 'flex', justifyContent: 'center' }}>
          <svg width="100%" height="24" viewBox="0 0 880 24" fill="none" style={{ overflow: 'visible' }}>
            <path
              d="M 10 12 Q 220 2, 440 12 T 870 12"
              stroke="url(#pillarGradient)"
              strokeWidth="2"
              strokeLinecap="round"
              className={`svg-draw-line ${isRevealed ? 'revealed' : ''}`}
            />
            <defs>
              <linearGradient id="pillarGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E05315" stopOpacity="0.3" />
                <stop offset="35%" stopColor="#2A7E4B" stopOpacity="0.8" />
                <stop offset="70%" stopColor="#0D9488" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#BE185D" stopOpacity="0.3" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* 1. Staggered Reveals + 3. Deck-of-Cards Stacking + 4. Cursor 3D Tilt */}
        <div className="grid-2" style={{ gap: '28px' }}>
          {fourPillars.map((pillar, idx) => {
            const Icon = iconMap[pillar.icon] || Zap;
            return (
              <PillarCard 
                key={pillar.id}
                pillar={pillar}
                index={idx}
                Icon={Icon}
                isRevealed={isRevealed}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PillarCard({ pillar, index, Icon, isRevealed }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -7;
    const rotateY = ((x - centerX) / centerX) * 7;
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div 
      className={`reveal-init stagger-${index + 1} ${isRevealed ? 'revealed' : ''}`}
      style={{ perspective: '1100px' }}
    >
      <div
        className="deck-card"
        style={{
          padding: '38px',
          borderRadius: '24px',
          position: 'relative',
          overflow: 'hidden',
          background: '#FFFFFF',
          border: isHovered ? `1px solid ${pillar.borderColor || 'var(--card-border-hover)'}` : '1px solid var(--card-border)',
          boxShadow: isHovered ? `0 20px 42px rgba(22, 70, 46, 0.12), 0 0 20px ${pillar.softBg}` : 'var(--shadow-sm)',
          transform: isHovered 
            ? `perspective(1100px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(-6px) scale(1.015)`
            : 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)',
          transition: isHovered ? 'transform 0.12s ease-out, box-shadow 0.25s ease, border-color 0.25s ease' : 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* 1. Clip-Path Geometric Reveal on Top Accent Stripe */}
        <div 
          className={`clip-reveal-x ${isRevealed ? 'revealed' : ''}`}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: `linear-gradient(90deg, ${pillar.accent} 0%, var(--color-forest) 100%)`,
          }}
        />

        {/* Shimmer Specular Streak on Hover */}
        <div className="shimmer-streak" />

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '18px' }}>
          <div 
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '14px',
              background: pillar.softBg || 'var(--color-leaf-soft)',
              border: `1px solid ${pillar.borderColor || 'var(--color-leaf-border)'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: pillar.accent || 'var(--color-forest)',
              transition: 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
              transform: isHovered ? 'scale(1.12) rotate(6deg)' : 'scale(1) rotate(0deg)',
              boxShadow: `0 4px 12px ${pillar.softBg}`,
            }}
          >
            <Icon size={24} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span style={{ fontSize: '0.74rem', color: pillar.accent || 'var(--color-gold)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                Pillar 0{pillar.id}
              </span>
              {pillar.badge && (
                <span style={{ 
                  fontSize: '0.66rem', 
                  padding: '2px 8px', 
                  borderRadius: '999px', 
                  background: pillar.softBg, 
                  color: pillar.accent, 
                  border: `1px solid ${pillar.borderColor}`, 
                  fontWeight: 700,
                  letterSpacing: '0.04em'
                }}>
                  {pillar.badge}
                </span>
              )}
            </div>
            <h3 style={{ fontSize: '1.45rem', color: 'var(--text-primary)', fontWeight: 600, margin: 0, fontFamily: 'var(--font-heading)' }}>
              {pillar.title}
            </h3>
          </div>
        </div>

        <div style={{ fontSize: '0.94rem', color: pillar.accent || 'var(--color-forest)', fontWeight: 600, marginBottom: '12px' }}>
          {pillar.tagline}
        </div>

        <p style={{ fontSize: '0.96rem', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '24px' }}>
          {pillar.description}
        </p>

        {/* Benefits List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', borderTop: '1px solid var(--card-border)', paddingTop: '18px' }}>
          {pillar.benefits.map((b, bIdx) => (
            <div 
              key={bIdx} 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '10px', 
                fontSize: '0.88rem', 
                color: 'var(--text-primary)',
                transition: 'transform 0.2s ease',
                transform: isHovered ? 'translateX(3px)' : 'translateX(0)',
              }}
            >
              <CheckCircle size={16} color={pillar.accent || 'var(--color-forest)'} style={{ flexShrink: 0 }} />
              <span>{b}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
