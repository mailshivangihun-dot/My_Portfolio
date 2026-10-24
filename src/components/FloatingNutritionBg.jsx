import React from 'react';

export default function FloatingNutritionBg() {
  const elements = [
    { top: '10%', left: '3%', size: 44, delay: '0s', duration: '12s', type: 'leaf', opacity: 0.22 },
    { top: '24%', right: '4%', size: 48, delay: '1.5s', duration: '14s', type: 'citrus', opacity: 0.2 },
    { top: '38%', left: '5%', size: 38, delay: '2.5s', duration: '10s', type: 'droplet', opacity: 0.22 },
    { top: '52%', right: '3%', size: 42, delay: '0.8s', duration: '13s', type: 'berry', opacity: 0.18 },
    { top: '66%', left: '4%', size: 40, delay: '3.2s', duration: '15s', type: 'grain', opacity: 0.22 },
    { top: '80%', right: '5%', size: 46, delay: '1.8s', duration: '11s', type: 'leaf', opacity: 0.2 },
    { top: '92%', left: '8%', size: 36, delay: '2s', duration: '13.5s', type: 'molecule', opacity: 0.24 },
  ];

  return (
    <div className="floating-nutrients-container" aria-hidden="true">
      {elements.map((item, index) => (
        <div
          key={index}
          className="floating-nutrient-item"
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            width: `${item.size}px`,
            height: `${item.size}px`,
            animationDelay: item.delay,
            animationDuration: item.duration,
            opacity: item.opacity,
          }}
        >
          {item.type === 'leaf' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="#2A7E4B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%' }}>
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" fill="rgba(42, 126, 75, 0.14)" />
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
            </svg>
          )}

          {item.type === 'citrus' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="#E05315" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%' }}>
              <circle cx="12" cy="12" r="10" fill="rgba(224, 83, 21, 0.1)" />
              <line x1="12" y1="2" x2="12" y2="22" strokeDasharray="2 2" />
              <line x1="2" y1="12" x2="22" y2="12" strokeDasharray="2 2" />
              <circle cx="12" cy="12" r="3" fill="rgba(224, 83, 21, 0.2)" />
            </svg>
          )}

          {item.type === 'droplet' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="#0D9488" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%' }}>
              <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" fill="rgba(13, 148, 136, 0.12)" />
            </svg>
          )}

          {item.type === 'berry' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="#BE185D" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%' }}>
              <circle cx="12" cy="14" r="7" fill="rgba(190, 24, 93, 0.12)" />
              <path d="M12 7V3M9 5h6" />
              <circle cx="9.5" cy="13" r="1.5" fill="#BE185D" />
              <circle cx="14" cy="15" r="1.5" fill="#BE185D" />
            </svg>
          )}

          {item.type === 'grain' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="#C27803" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%' }}>
              <path d="m2 22 10-10" />
              <path d="M16 8a4 4 0 0 0-5.66 0l-.34.34 6 6 .34-.34A4 4 0 0 0 16 8Z" fill="rgba(194, 120, 3, 0.14)" />
              <path d="M9 15a4 4 0 0 0-5.66 0l-.34.34 6 6 .34-.34A4 4 0 0 0 9 15Z" fill="rgba(194, 120, 3, 0.14)" />
            </svg>
          )}

          {item.type === 'molecule' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="#16462E" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%' }}>
              <circle cx="6" cy="6" r="3" fill="rgba(22, 70, 46, 0.16)" />
              <circle cx="18" cy="8" r="3" fill="rgba(22, 70, 46, 0.16)" />
              <circle cx="12" cy="18" r="4" fill="rgba(42, 126, 75, 0.16)" />
              <line x1="8.5" y1="7" x2="15.5" y2="7.5" />
              <line x1="8" y1="8" x2="10" y2="15" />
              <line x1="16.5" y1="10.5" x2="14" y2="15" />
            </svg>
          )}
        </div>
      ))}

      <style>{`
        .floating-nutrients-container {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
          overflow: hidden;
        }
        .floating-nutrient-item {
          position: absolute;
          animation: floatNutrientDrift ease-in-out infinite alternate;
          filter: drop-shadow(0 4px 10px rgba(42, 126, 75, 0.08));
        }
        @keyframes floatNutrientDrift {
          0% {
            transform: translateY(0px) rotate(0deg) scale(1);
          }
          50% {
            transform: translateY(-20px) rotate(7deg) scale(1.05);
          }
          100% {
            transform: translateY(16px) rotate(-6deg) scale(0.96);
          }
        }
      `}</style>
    </div>
  );
}
