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

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Flame': return <Flame size={20} color="var(--color-terracotta)" />;
      case 'Leaf': return <Leaf size={20} color="var(--color-forest)" />;
      case 'Heart': return <Heart size={20} color="var(--color-forest)" />;
      case 'ShieldCheck': return <ShieldCheck size={20} color="var(--color-gold)" />;
      case 'Smile': return <Smile size={20} color="var(--color-forest)" />;
      default: return <Sparkles size={20} color="var(--color-forest)" />;
    }
  };

  return (
    <section id="superfoods" ref={sectionRef} className="section" style={{ background: '#FAF8F5', overflow: 'hidden' }}>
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
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '10px',
            marginBottom: '44px',
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '9px 20px',
                borderRadius: '999px',
                fontSize: '0.86rem',
                fontWeight: 600,
                border: activeCategory === cat ? '1px solid var(--color-forest)' : '1px solid var(--card-border)',
                background: activeCategory === cat ? 'var(--color-forest)' : '#FFFFFF',
                color: activeCategory === cat ? '#FFFFFF' : 'var(--text-secondary)',
                boxShadow: activeCategory === cat ? '0 4px 14px rgba(20, 56, 43, 0.2)' : 'var(--shadow-sm)',
                transition: 'all 0.2s ease',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Superfoods Grid with 1. Staggered Cascades */}
        <div className="grid-3" style={{ gap: '26px' }}>
          {filteredFoods.map((food, index) => (
            <div
              key={index}
              className={`reveal-init stagger-${(index % 3) + 1} ${isRevealed ? 'revealed' : ''}`}
              style={{
                background: '#FFFFFF',
                border: '1px solid var(--card-border)',
                borderRadius: '22px',
                padding: '30px',
                boxShadow: 'var(--shadow-sm)',
                transition: 'all 0.3s ease',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.borderColor = 'var(--color-forest)';
                e.currentTarget.style.boxShadow = 'var(--shadow-md)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'var(--card-border)';
                e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <div 
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      background: 'var(--color-forest-light)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {getIcon(food.icon)}
                  </div>
                  <span 
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      color: 'var(--color-forest)',
                      background: 'var(--color-forest-light)',
                      padding: '4px 10px',
                      borderRadius: '6px',
                    }}
                  >
                    {food.category}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.35rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px', fontFamily: 'var(--font-heading)' }}>
                  {food.name}
                </h3>

                <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--color-gold)', marginBottom: '12px' }}>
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
                  color: 'var(--color-forest)',
                }}
              >
                <CheckCircle size={15} color="var(--color-forest)" />
                <span>{food.metric}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
