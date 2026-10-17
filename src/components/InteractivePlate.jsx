import React, { useState } from 'react';
import { interactivePlates } from '../data/nutritionData';
import { Utensils, Sparkles, Check, Info, Flame, Heart, Zap, Shield } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollAnimations';

export default function InteractivePlate() {
  const [selectedGoal, setSelectedGoal] = useState('endurance');
  const [plateRotation, setPlateRotation] = useState(0);
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.15 });

  const currentPlate = interactivePlates[selectedGoal];
  const { breakdown, plateVisual, nutritionistTip } = currentPlate;

  const goalTabs = [
    { key: 'endurance', label: 'Endurance & Track', icon: Zap, color: '#E05315', bg: '#FFF3EB', border: '#FDCFB5', rotation: 0 },
    { key: 'hypertrophy', label: 'Strength & Hypertrophy', icon: Flame, color: '#16462E', bg: '#E8F5EB', border: '#C2E4CA', rotation: 45 },
    { key: 'metabolic', label: 'Metabolic & Fat Loss', icon: Heart, color: '#2A7E4B', bg: '#E8F5EB', border: '#C2E4CA', rotation: 90 },
    { key: 'longevity', label: 'Longevity & Gut Health', icon: Shield, color: '#BE185D', bg: '#FDF2F8', border: '#FBCFE8', rotation: 135 },
  ];

  const handleGoalChange = (key, rot) => {
    setSelectedGoal(key);
    setPlateRotation(rot);
  };

  return (
    <section id="plate-builder" ref={sectionRef} className="section section-alt" style={{ overflow: 'hidden' }}>
      <div className="container">
        {/* Section Header */}
        <div className={`section-header reveal-init ${isRevealed ? 'revealed' : ''}`}>
          <div className="pill-badge pill-badge-forest">
            <Utensils size={14} />
            <span>BIO-INDIVIDUAL PERFORMANCE SYSTEM</span>
          </div>
          <h2 className="section-title">
            The Interactive <span style={{ fontStyle: 'italic', color: 'var(--color-forest)' }}>Fuel Plate</span> Builder
          </h2>
          <p className="section-subtitle">
            Experience how Shivangi reconfigures macronutrient architecture based on your training block, 
            glycogen oxidation demand, and cellular recovery targets.
          </p>
        </div>

        {/* Goal Selector Buttons */}
        <div 
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '44px',
          }}
        >
          {goalTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = selectedGoal === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => handleGoalChange(tab.key, tab.rotation)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 24px',
                  borderRadius: '999px',
                  fontSize: '0.94rem',
                  fontWeight: 600,
                  transition: 'all 0.25s ease',
                  border: isActive ? `1px solid ${tab.color}` : '1px solid var(--card-border)',
                  background: isActive ? tab.color : '#FFFFFF',
                  color: isActive ? '#FFFFFF' : 'var(--text-secondary)',
                  boxShadow: isActive ? `0 6px 18px ${tab.color}40` : 'var(--shadow-sm)',
                  transform: isActive ? 'scale(1.04) translateY(-2px)' : 'scale(1)',
                }}
              >
                <Icon size={17} color={isActive ? '#FFFFFF' : tab.color} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* 3. Interactive Plate Card with Reveal & Scrubbing Rotation */}
        <div 
          className={`reveal-scale ${isRevealed ? 'revealed' : ''}`}
          style={{
            background: '#FFFFFF',
            borderRadius: '28px',
            padding: '48px',
            border: '1px solid var(--card-border)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1.15fr',
              gap: '48px',
              alignItems: 'center',
            }}
            className="plate-grid"
          >
            {/* Visual Plate Graphic with 3. Scrubbing Rotation */}
            <div 
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                position: 'relative',
              }}
            >
              {/* Ceramic Edge with Smooth Scrubbing Rotation */}
              <div 
                style={{
                  width: '320px',
                  height: '320px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, #FFFFFF 60%, #F3EFE8 100%)',
                  boxShadow: 'inset 0 4px 14px rgba(0,0,0,0.06), 0 16px 36px rgba(20, 56, 43, 0.08)',
                  border: '12px solid #FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                  transform: `rotate(${plateRotation}deg)`,
                  transition: 'transform 0.85s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
              >
                {/* SVG Pie Chart */}
                <svg viewBox="0 0 100 100" style={{ width: '92%', height: '92%', transform: 'rotate(-90deg)' }}>
                  {/* Carbs */}
                  <circle
                    r="25"
                    cx="50"
                    cy="50"
                    fill="transparent"
                    stroke={plateVisual.carbs.color || '#E05315'}
                    strokeWidth="50"
                    strokeDasharray={`${breakdown.carbs * 1.57} 157`}
                    strokeDashoffset="0"
                    style={{ transition: 'stroke-dasharray 0.7s cubic-bezier(0.16, 1, 0.3, 1)' }}
                  />
                  {/* Protein */}
                  <circle
                    r="25"
                    cx="50"
                    cy="50"
                    fill="transparent"
                    stroke={plateVisual.protein.color || '#16462E'}
                    strokeWidth="50"
                    strokeDasharray={`${breakdown.protein * 1.57} 157`}
                    strokeDashoffset={`${-breakdown.carbs * 1.57}`}
                    style={{ transition: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1)' }}
                  />
                  {/* Veggies */}
                  <circle
                    r="25"
                    cx="50"
                    cy="50"
                    fill="transparent"
                    stroke={plateVisual.veggies.color || '#2A7E4B'}
                    strokeWidth="50"
                    strokeDasharray={`${breakdown.veggies * 1.57} 157`}
                    strokeDashoffset={`${-(breakdown.carbs + breakdown.protein) * 1.57}`}
                    style={{ transition: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1)' }}
                  />
                  {/* Healthy Fats */}
                  <circle
                    r="25"
                    cx="50"
                    cy="50"
                    fill="transparent"
                    stroke={plateVisual.fats.color || '#C27803'}
                    strokeWidth="50"
                    strokeDasharray={`${breakdown.fats * 1.57} 157`}
                    strokeDashoffset={`${-(breakdown.carbs + breakdown.protein + breakdown.veggies) * 1.57}`}
                    style={{ transition: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1)' }}
                  />
                  {/* Plate Center Hub */}
                  <circle cx="50" cy="50" r="16" fill="#FFFFFF" />
                </svg>

                {/* Center Badge */}
                <div 
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    background: '#FFFFFF',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                    border: '1px solid var(--card-border)',
                    textAlign: 'center',
                  }}
                >
                  <Utensils size={18} color="var(--color-forest)" />
                  <span style={{ fontSize: '0.62rem', fontWeight: 800, color: 'var(--color-forest)', letterSpacing: '0.04em' }}>
                    100% FUEL
                  </span>
                </div>
              </div>

              {/* Sub-label under plate */}
              <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '0.84rem' }}>
                <Sparkles size={14} color="var(--color-gold)" />
                <span>Synchronized macronutrient calibration</span>
              </div>
            </div>

            {/* Right Information & Ingredients */}
            <div>
              <div style={{ marginBottom: '16px' }}>
                <span 
                  style={{
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: 'var(--color-gold)',
                    letterSpacing: '0.08em'
                  }}
                >
                  TARGET ARCHITECTURE
                </span>
                <h3 style={{ fontSize: '1.9rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '4px', fontFamily: 'var(--font-heading)' }}>
                  {currentPlate.title}
                </h3>
                <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
                  {currentPlate.subtitle}
                </p>
              </div>

              {/* Segment Bars */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', margin: '24px 0' }}>
                {Object.entries(plateVisual).map(([key, item]) => (
                  <div 
                    key={key}
                    style={{
                      background: 'var(--bg-primary)',
                      border: '1px solid var(--card-border)',
                      borderLeft: `4px solid ${item.color}`,
                      borderRadius: '14px',
                      padding: '14px 18px',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = item.color;
                      e.currentTarget.style.transform = 'translateX(4px)';
                      e.currentTarget.style.boxShadow = `0 4px 14px ${item.color}25`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'var(--card-border)';
                      e.currentTarget.style.borderLeftColor = item.color;
                      e.currentTarget.style.transform = 'translateX(0)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                      <span style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.92rem' }}>
                        {item.label}
                      </span>
                      <span 
                        style={{
                          fontSize: '0.82rem',
                          fontWeight: 800,
                          color: item.color,
                          background: `${item.color}15`,
                          border: `1px solid ${item.color}35`,
                          padding: '2px 8px',
                          borderRadius: '6px'
                        }}
                      >
                        {breakdown[key]}%
                      </span>
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      {item.desc}
                    </div>
                  </div>
                ))}
              </div>

              {/* Expert Pearl Box */}
              <div 
                style={{
                  background: 'var(--color-forest-light)',
                  borderLeft: '4px solid var(--color-forest)',
                  borderRadius: '0 14px 14px 0',
                  padding: '18px 22px',
                  display: 'flex',
                  gap: '14px',
                  alignItems: 'flex-start',
                }}
              >
                <Info size={20} color="var(--color-forest)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <h4 style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-forest)', marginBottom: '4px', fontFamily: 'var(--font-body)' }}>
                    Shivangi’s Clinical Pearl:
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.55, margin: 0 }}>
                    "{nutritionistTip}"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .plate-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
        }
      `}</style>
    </section>
  );
}
