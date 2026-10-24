import React, { useState } from 'react';
import { superfoods } from '../data/nutritionData';
import { Sparkles, Flame, Leaf, Heart, ShieldCheck, Smile, CheckCircle, Apple } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollAnimations';

export default function SuperfoodVault() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.12 });

  const categories = ['All', 'Immunity & Collagen', 'Cellular Oxygenation', 'Brain & Muscle Recovery', 'Vascular Stamina'];

  const filteredFoods = activeCategory === 'All' 
    ? superfoods 
    : superfoods.filter(f => f.category === activeCategory);

  const getIcon = (iconName, color) => {
    const iconColor = color || 'var(--color-forest)';
    switch (iconName) {
      case 'Flame': return <Flame size={20} color={iconColor} />;
      case 'Leaf': return <Leaf size={20} color={iconColor} />;
      case 'Heart': return <Heart size={20} color={iconColor} />;
      case 'ShieldCheck': return <ShieldCheck size={20} color={iconColor} />;
      case 'Smile': return <Smile size={20} color={iconColor} />;
      default: return <Sparkles size={20} color={iconColor} />;
    }
  };

  return (
    <section id="superfoods" ref={sectionRef} className="section" style={{ background: 'var(--bg-primary)', overflow: 'hidden' }}>
      <div className="container">
        {/* Section Header */}
        <div className={`section-header reveal-init ${isRevealed ? 'revealed' : ''}`}>
          <div className="pill-badge pill-badge-forest">
            <Apple size={14} />
            <span>MICRONUTRIENT & PHYTOCHEMICAL SCIENCE</span>
          </div>
          <h2 className="section-title">
            The Whole Food <span style={{ fontStyle: 'italic', color: 'var(--color-forest)' }}>Micronutrient</span> Vault
          </h2>
          <p className="section-subtitle">
            Look closely at Shivangi's kitchen counter. True stamina and metabolic longevity aren't found in synthetic powders—they are unlocked through the synergistic bio-molecules inside fresh, authentic whole foods.
          </p>
        </div>

        {/* Filter Pills */}
        <div 
          className="superfoods-filter-bar"
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '8px',
            marginBottom: 'clamp(28px, 5vw, 44px)',
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: 'clamp(7px, 2vw, 9px) clamp(13px, 2.5vw, 20px)',
                borderRadius: '999px',
                fontSize: 'clamp(0.78rem, 1.8vw, 0.86rem)',
                fontWeight: 600,
                border: activeCategory === cat ? '1px solid var(--color-forest)' : '1px solid var(--card-border)',
                background: activeCategory === cat ? 'var(--color-forest)' : '#FFFFFF',
                color: activeCategory === cat ? '#FFFFFF' : 'var(--text-secondary)',
                boxShadow: activeCategory === cat ? '0 4px 14px rgba(22, 70, 46, 0.2)' : 'var(--shadow-sm)',
                transition: 'all 0.2s ease',
                minHeight: '38px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Superfoods Grid with 1. Staggered Cascades */}
        <div className="grid-3" style={{ gap: 'clamp(18px, 2.5vw, 26px)' }}>
          {filteredFoods.map((food, index) => (
            <div
              key={index}
              className={`reveal-init stagger-${(index % 3) + 1} ${isRevealed ? 'revealed' : ''}`}
              style={{
                background: '#FFFFFF',
                border: '1px solid var(--card-border)',
                borderTop: `4px solid ${food.color || 'var(--color-forest)'}`,
                borderRadius: '22px',
                padding: 'clamp(20px, 3.5vw, 30px)',
                boxShadow: 'var(--shadow-sm)',
                transition: 'all 0.3s ease',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.borderColor = food.color || 'var(--color-forest)';
                e.currentTarget.style.boxShadow = `0 14px 30px ${food.softBg || 'rgba(0,0,0,0.06)'}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'var(--card-border)';
                e.currentTarget.style.borderTopColor = food.color || 'var(--color-forest)';
                e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <div 
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      background: food.softBg || 'var(--color-leaf-soft)',
                      border: `1px solid ${food.borderColor || 'var(--color-leaf-border)'}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {getIcon(food.icon, food.color)}
                  </div>
                  <span 
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      color: food.color || 'var(--color-forest)',
                      background: food.softBg || 'var(--color-leaf-soft)',
                      border: `1px solid ${food.borderColor || 'var(--color-leaf-border)'}`,
                      padding: '4px 10px',
                      borderRadius: '999px',
                    }}
                  >
                    {food.category}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.35rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px', fontFamily: 'var(--font-heading)' }}>
                  {food.name}
                </h3>

                <div style={{ fontSize: '0.84rem', fontWeight: 600, color: food.color || 'var(--color-gold)', marginBottom: '12px' }}>
                  🧬 {food.microNutrient}
                </div>

                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '22px' }}>
                  {food.desc}
                </p>
              </div>

              {/* Metric Badge */}
              <div 
                style={{
                  borderTop: '1px solid var(--card-border)',
                  paddingTop: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  color: food.color || 'var(--color-forest)',
                }}
              >
                <CheckCircle size={15} color={food.color || 'var(--color-forest)'} />
                <span>{food.metric}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
