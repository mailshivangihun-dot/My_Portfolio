import React, { useState } from 'react';
import { interactivePlates } from '../data/nutritionData';
import { Utensils, Sparkles, Check, Info, Flame, Heart, Zap, Shield } from 'lucide-react';

export default function InteractivePlate() {
  const [selectedGoal, setSelectedGoal] = useState('endurance');
  const [activeSegment, setActiveSegment] = useState(null);

  const currentPlate = interactivePlates[selectedGoal];
  const { breakdown, plateVisual, nutritionistTip } = currentPlate;

  const goalTabs = [
    { key: 'endurance', label: 'Endurance & Track', icon: Zap, color: '#f59e0b' },
    { key: 'hypertrophy', label: 'Strength & Hypertrophy', icon: Flame, color: '#10b981' },
    { key: 'metabolic', label: 'Metabolic & Fat Loss', icon: Heart, color: '#06b6d4' },
    { key: 'longevity', label: 'Longevity & Gut Health', icon: Shield, color: '#8b5cf6' },
  ];

  return (
    <section id="plate-builder" className="section" style={{ background: '#fcfbf7' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="pill-badge pill-badge-emerald">
            <Utensils size={14} />
            <span>BIO-INDIVIDUAL PERFORMANCE SYSTEM</span>
          </div>
          <h2 className="section-title">
            The Interactive Fuel Plate Builder
          </h2>
          <p className="section-subtitle">
            See how Shivangi balances macronutrient architecture depending on your training demand, 
            glycogen oxidation rate, and cellular recovery needs.
          </p>
        </div>

        {/* Goal Selector Buttons */}
        <div 
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '42px',
          }}
        >
          {goalTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = selectedGoal === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => {
                  setSelectedGoal(tab.key);
                  setActiveSegment(null);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 22px',
                  borderRadius: '999px',
                  fontSize: '0.94rem',
                  fontWeight: 600,
                  transition: 'all 0.25s ease',
                  border: isActive ? `2px solid ${tab.color}` : '1px solid #e2e8f0',
                  background: isActive ? `${tab.color}15` : '#ffffff',
                  color: isActive ? tab.color : '#475569',
                  boxShadow: isActive ? `0 6px 20px ${tab.color}25` : '0 2px 6px rgba(0,0,0,0.03)',
                  transform: isActive ? 'scale(1.04)' : 'scale(1)',
                }}
              >
                <Icon size={18} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Plate Card */}
        <div 
          className="glass-panel-light"
          style={{
            padding: '40px',
            borderRadius: '28px',
            border: '1px solid rgba(226, 232, 240, 0.8)',
            boxShadow: '0 20px 50px rgba(15, 31, 23, 0.06)',
          }}
        >
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1.1fr',
              gap: '48px',
              alignItems: 'center',
            }}
            className="plate-grid"
          >
            {/* Visual Plate Graphic */}
            <div 
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                position: 'relative',
              }}
            >
              {/* Outer Plate Ceramic Edge */}
              <div 
                style={{
                  width: '320px',
                  height: '320px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, #ffffff 60%, #e2e8f0 100%)',
                  boxShadow: 'inset 0 4px 14px rgba(0,0,0,0.08), 0 16px 36px rgba(16, 185, 129, 0.12)',
                  border: '10px solid #ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'transform 0.4s ease',
                }}
              >
                {/* SVG Pie Representation */}
                <svg viewBox="0 0 100 100" style={{ width: '92%', height: '92%', transform: 'rotate(-90deg)' }}>
                  {/* Carbs */}
                  <circle
                    r="25"
                    cx="50"
                    cy="50"
                    fill="transparent"
                    stroke="#f59e0b"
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
                    stroke="#10b981"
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
                    stroke="#06b6d4"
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
                    stroke="#8b5cf6"
                    strokeWidth="50"
                    strokeDasharray={`${breakdown.fats * 1.57} 157`}
                    strokeDashoffset={`${-(breakdown.carbs + breakdown.protein + breakdown.veggies) * 1.57}`}
                    style={{ transition: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1)' }}
                  />
                  {/* Plate Center Hub */}
                  <circle cx="50" cy="50" r="16" fill="#ffffff" />
                </svg>

                {/* Center Badge Icon */}
                <div 
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    background: '#ffffff',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    border: '2px solid #ecfdf5',
                    textAlign: 'center',
                  }}
                >
                  <Utensils size={18} color="#10b981" />
                  <span style={{ fontSize: '0.62rem', fontWeight: 800, color: '#047857', letterSpacing: '0.04em' }}>
                    100% FUEL
                  </span>
                </div>
              </div>

              {/* Sub-label under plate */}
              <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b', fontSize: '0.84rem' }}>
                <Sparkles size={14} color="#f59e0b" />
                <span>Bio-synchronized macronutrient balance</span>
              </div>
            </div>

            {/* Right Information & Ingredients */}
            <div>
              <div style={{ marginBottom: '16px' }}>
                <span 
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: '#059669',
                    letterSpacing: '0.06em'
                  }}
                >
                  TARGET ARCHITECTURE
                </span>
                <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0f1f17', marginTop: '4px' }}>
                  {currentPlate.title}
                </h3>
                <p style={{ fontSize: '0.98rem', color: '#536b5e', marginTop: '6px' }}>
                  {currentPlate.subtitle}
                </p>
              </div>

              {/* Segment Bars */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', margin: '24px 0' }}>
                {Object.entries(plateVisual).map(([key, item]) => (
                  <div 
                    key={key}
                    style={{
                      background: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '14px',
                      padding: '12px 18px',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                      transition: 'all 0.2s ease',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = item.color;
                      e.currentTarget.style.transform = 'translateX(4px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = '#e2e8f0';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                      <span style={{ fontWeight: 700, color: '#0f1f17', fontSize: '0.92rem' }}>
                        {item.label}
                      </span>
                      <span 
                        style={{
                          fontSize: '0.82rem',
                          fontWeight: 800,
                          color: item.color,
                          background: `${item.color}15`,
                          padding: '2px 8px',
                          borderRadius: '6px'
                        }}
                      >
                        {breakdown[key]}%
                      </span>
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#64748b' }}>
                      {item.desc}
                    </div>
                  </div>
                ))}
              </div>

              {/* Shivangi's Expert Tip Box */}
              <div 
                style={{
                  background: 'rgba(16, 185, 129, 0.08)',
                  borderLeft: '4px solid #10b981',
                  borderRadius: '0 12px 12px 0',
                  padding: '16px 20px',
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'flex-start',
                }}
              >
                <Info size={20} color="#059669" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <h4 style={{ fontSize: '0.86rem', fontWeight: 700, color: '#047857', marginBottom: '4px' }}>
                    Shivangi’s Clinical Pearl:
                  </h4>
                  <p style={{ fontSize: '0.88rem', color: '#164e63', lineHeight: 1.5, margin: 0 }}>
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
