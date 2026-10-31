import React from 'react';
import { Award, GraduationCap, Trophy, Building2 } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollAnimations';

export default function CredentialsBar() {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.2 });

  const credentials = [
    {
      institution: "Loughborough University, UK",
      subtext: "MSc Physiology & Nutrition of Sports & Exercise (World #1)",
      icon: GraduationCap,
      color: "#16462E",
      softBg: "#E8F5EB",
      borderColor: "#C2E4CA"
    },
    {
      institution: "Centre of Sports Science (CSS)",
      subtext: "Lead Sports Nutritionist | Sree Kanteerava Stadium",
      icon: Trophy,
      color: "#C27803",
      softBg: "#FEF7EA",
      borderColor: "#F6D69B"
    },
    {
      institution: "UKAD Clean Sport Hub",
      subtext: "Certified Clean Sport & Anti-Doping Practitioner",
      icon: Award,
      color: "#2A7E4B",
      softBg: "#E8F5EB",
      borderColor: "#C2E4CA"
    },
    {
      institution: "Mount Carmel College, Bengaluru",
      subtext: "MSc Food Science & Nutrition | B.Sc. Nutrition & Dietetics",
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
            gap: 'clamp(16px, 2.5vw, 24px)',
          }}
          className="credentials-grid"
        >
          {credentials.map((cred, index) => {
            const Icon = cred.icon;
            return (
              <div 
                key={index}
                className={`reveal-init stagger-${index + 1} ${isRevealed ? 'revealed' : ''}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '14px 18px',
                  borderRadius: '16px',
                  background: '#FFFFFF',
                  border: '1px solid var(--card-border)',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.borderColor = cred.borderColor;
                  e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'var(--card-border)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                }}
              >
                <div 
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    background: cred.softBg,
                    color: cred.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    border: `1px solid ${cred.borderColor}`,
                  }}
                >
                  <Icon size={20} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div 
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontWeight: 600,
                      fontSize: 'clamp(0.88rem, 1.8vw, 0.98rem)',
                      color: 'var(--text-primary)',
                      lineHeight: 1.25,
                      marginBottom: '3px',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {cred.institution}
                  </div>
                  <div 
                    style={{
                      fontSize: 'clamp(0.72rem, 1.5vw, 0.78rem)',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.35,
                      fontWeight: 500,
                    }}
                  >
                    {cred.subtext}
                  </div>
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
        @media (max-width: 600px) {
          .credentials-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
