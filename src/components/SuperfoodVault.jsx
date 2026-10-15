import React, { useState } from 'react';
import { superfoods } from '../data/nutritionData';
import { Sparkles, Flame, Leaf, Heart, ShieldCheck, Smile, CheckCircle, Apple } from 'lucide-react';

export default function SuperfoodVault() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Immunity & Collagen', 'Cellular Oxygenation', 'Brain & Muscle Recovery', 'Vascular Stamina'];

  const filteredFoods = activeCategory === 'All' 
    ? superfoods 
    : superfoods.filter(f => f.category === activeCategory);

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Flame': return <Flame size={20} color="#f97316" />;
      case 'Leaf': return <Leaf size={20} color="#10b981" />;
      case 'Heart': return <Heart size={20} color="#ec4899" />;
      case 'ShieldCheck': return <ShieldCheck size={20} color="#38bdf8" />;
      case 'Smile': return <Smile size={20} color="#f59e0b" />;
      default: return <Sparkles size={20} color="#10b981" />;
    }
  };

  return (
    <section id="superfoods" className="section" style={{ background: '#ffffff' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="pill-badge pill-badge-emerald">
            <Apple size={14} />
            <span>MICRONUTRIENT & PHYTOCHEMICAL SCIENCE</span>
          </div>
          <h2 className="section-title">
            The Whole Food Micronutrient Vault
          </h2>
          <p className="section-subtitle">
            Look closely at Shivangi's kitchen table. Real performance isn't found in expensive proprietary powders—it 
            is unlocked through the synergistic bio-molecules inside authentic whole foods.
          </p>
        </div>

        {/* Filter Pills */}
        <div 
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '10px',
            marginBottom: '40px',
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '8px 18px',
                borderRadius: '999px',
                fontSize: '0.86rem',
                fontWeight: 600,
                border: activeCategory === cat ? '1px solid #10b981' : '1px solid #e2e8f0',
                background: activeCategory === cat ? '#10b981' : '#f8fafc',
                color: activeCategory === cat ? '#ffffff' : '#64748b',
                transition: 'all 0.2s ease',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Superfoods Grid */}
        <div className="grid-3" style={{ gap: '24px' }}>
          {filteredFoods.map((food, index) => (
            <div
              key={index}
              style={{
                background: '#ffffff',
                border: '1px solid #e8e3d7',
                borderRadius: '20px',
                padding: '28px',
                boxShadow: '0 4px 18px rgba(0,0,0,0.04)',
                transition: 'all 0.3s ease',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.borderColor = '#10b981';
                e.currentTarget.style.boxShadow = '0 14px 32px rgba(16, 185, 129, 0.12)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = '#e8e3d7';
                e.currentTarget.style.boxShadow = '0 4px 18px rgba(0,0,0,0.04)';
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                  <div 
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      background: '#f0fdf4',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '1px solid #dcfce7',
                    }}
                  >
                    {getIcon(food.icon)}
                  </div>
                  <span 
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      color: '#059669',
                      background: 'rgba(16, 185, 129, 0.1)',
                      padding: '4px 10px',
                      borderRadius: '6px',
                    }}
                  >
                    {food.category}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f1f17', marginBottom: '6px' }}>
                  {food.name}
                </h3>

                <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#f59e0b', marginBottom: '12px' }}>
                  🧬 {food.microNutrient}
                </div>

                <p style={{ fontSize: '0.9rem', color: '#536b5e', lineHeight: 1.55, marginBottom: '20px' }}>
                  {food.desc}
                </p>
              </div>

              {/* Metric Badge */}
              <div 
                style={{
                  borderTop: '1px solid #f1f5f9',
                  paddingTop: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  color: '#047857',
                }}
              >
                <CheckCircle size={15} color="#10b981" />
                <span>{food.metric}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
