import React from 'react';
import { Award, GraduationCap, ShieldCheck, Trophy, Sparkles, Building2 } from 'lucide-react';

export default function CredentialsBar() {
  const credentials = [
    {
      institution: "Loughborough University, UK",
      subtext: "MSc Sports & Clinical Nutrition (World #1 Sports Science)",
      icon: GraduationCap,
      color: "#34d399"
    },
    {
      institution: "Centre for Sports Science (CSS)",
      subtext: "Lead Sports Nutritionist | Sree Kanteerava Stadium",
      icon: Trophy,
      color: "#fbbf24"
    },
    {
      institution: "Paralympic Committee of India",
      subtext: "Elite Athlete Nutrition Strategies",
      icon: Award,
      color: "#38bdf8"
    },
    {
      institution: "Mount Carmel College",
      subtext: "B.Sc. Nutrition & Dietetics Distinction",
      icon: Building2,
      color: "#f472b6"
    }
  ];

  return (
    <div 
      style={{
        background: 'rgba(10, 37, 26, 0.95)',
        borderTop: '1px solid rgba(46, 196, 182, 0.18)',
        borderBottom: '1px solid rgba(46, 196, 182, 0.18)',
        padding: '32px 0',
        position: 'relative',
        zIndex: 5,
      }}
    >
      <div className="container">
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '24px',
            alignItems: 'center',
          }}
          className="credentials-grid"
        >
          {credentials.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '12px 16px',
                  borderRadius: '14px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  transition: 'transform 0.25s ease, background 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.07)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                }}
              >
                <div 
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '10px',
                    background: `${item.color}15`,
                    border: `1px solid ${item.color}35`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: item.color,
                    flexShrink: 0,
                  }}
                >
                  <Icon size={20} />
                </div>
                <div>
                  <h4 style={{ color: '#ffffff', fontSize: '0.94rem', fontWeight: 700, marginBottom: '2px' }}>
                    {item.institution}
                  </h4>
                  <p style={{ color: '#94a3b8', fontSize: '0.78rem', lineHeight: 1.35, margin: 0 }}>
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
        @media (max-width: 640px) {
          .credentials-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
