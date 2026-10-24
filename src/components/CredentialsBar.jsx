import React from 'react';
import { Award, GraduationCap, Trophy, Building2 } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollAnimations';

export default function CredentialsBar() {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.2 });

  const credentials = [
    {
      institution: "Loughborough University, UK",
      subtext: "MSc Sports & Clinical Nutrition (World #1 Sports Science)",
      icon: GraduationCap,
      color: "#16462E",
      softBg: "#E8F5EB",
      borderColor: "#C2E4CA"
    },
    {
      institution: "Centre for Sports Science (CSS)",
      subtext: "Lead Sports Nutritionist | Sree Kanteerava Stadium",
      icon: Trophy,
      color: "#C27803",
      softBg: "#FEF7EA",
      borderColor: "#F6D69B"
    },
    {
      institution: "Paralympic Committee of India",
      subtext: "Elite Athlete Nutrition Strategies",
      icon: Award,
      color: "#2A7E4B",
      softBg: "#E8F5EB",
      borderColor: "#C2E4CA"
    },
    {
      institution: "Mount Carmel College",
      subtext: "B.Sc. Nutrition & Dietetics Distinction",
      icon: Building2,
      color: "#E05315",
      softBg: "#FFF3EB",
      borderColor: "#FDCFB5"
    }
  ];

  return (
    <div 
      ref={sectionRef}
      style={{
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--card-border)',
        borderBottom: '1px solid var(--card-border)',
        padding: 'clamp(24px, 4vw, 36px) 0',
        position: 'relative',
        zIndex: 5,
        overflow: 'hidden',
      }}
    >
      <div className="container">
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 'clamp(12px, 2vw, 20px)',
            alignItems: 'center',
          }}
          className="credentials-grid"
        >
          {credentials.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className={`reveal-init stagger-${idx + 1} ${isRevealed ? 'revealed' : ''}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: 'clamp(12px, 3vw, 16px) clamp(12px, 3vw, 18px)',
                  borderRadius: '16px',
                  background: '#FFFFFF',
                  border: '1px solid var(--card-border)',
                  boxShadow: '0 2px 8px rgba(25, 34, 30, 0.03)',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)';
                  e.currentTarget.style.borderColor = 'var(--card-border-hover)';
                  e.currentTarget.style.boxShadow = '0 10px 24px rgba(25, 34, 30, 0.08)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.borderColor = 'var(--card-border)';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(25, 34, 30, 0.03)';
                }}
              >
                <div 
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: `${item.color}12`,
                    border: `1px solid ${item.color}25`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: item.color,
                    flexShrink: 0,
                    transition: 'transform 0.3s ease',
                  }}
                >
                  <Icon size={19} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <h4 style={{ color: 'var(--text-primary)', fontSize: 'clamp(0.86rem, 2vw, 0.94rem)', fontWeight: 700, marginBottom: '2px', fontFamily: 'var(--font-body)', wordBreak: 'break-word' }}>
                    {item.institution}
                  </h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 'clamp(0.74rem, 1.8vw, 0.78rem)', lineHeight: 1.35, margin: 0, wordBreak: 'break-word' }}>
                    {item.subtext}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .credentials-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 580px) {
          .credentials-grid {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
          }
        }
      `}</style>
    </div>
  );
}
