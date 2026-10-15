import React from 'react';

export default function FloatingNutritionBg() {
  const elements = [
    { top: '12%', left: '4%', size: 48, delay: '0s', duration: '9s', type: 'leaf', opacity: 0.18 },
    { top: '22%', right: '6%', size: 52, delay: '1.5s', duration: '11s', type: 'citrus', opacity: 0.16 },
    { top: '45%', left: '8%', size: 40, delay: '2.5s', duration: '8s', type: 'droplet', opacity: 0.2 },
    { top: '68%', right: '5%', size: 44, delay: '0.8s', duration: '10s', type: 'apple', opacity: 0.15 },
    { top: '85%', left: '15%', size: 42, delay: '3s', duration: '12s', type: 'leaf', opacity: 0.14 },
    { top: '75%', right: '20%', size: 36, delay: '1s', duration: '9.5s', type: 'molecule', opacity: 0.22 },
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
            <svg viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%' }}>
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" fill="rgba(52, 211, 153, 0.1)" />
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
            </svg>
          )}

          {item.type === 'citrus' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%' }}>
              <circle cx="12" cy="12" r="10" fill="rgba(251, 191, 36, 0.08)" />
              <line x1="12" y1="2" x2="12" y2="22" strokeDasharray="2 2" />
              <line x1="2" y1="12" x2="22" y2="12" strokeDasharray="2 2" />
            </svg>
          )}

          {item.type === 'droplet' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%' }}>
              <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" fill="rgba(56, 189, 248, 0.1)" />
            </svg>
          )}

          {item.type === 'apple' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%' }}>
              <path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z" fill="rgba(248, 113, 113, 0.08)" />
              <path d="M10 2c1 .5 2 2 2 5" />
            </svg>
          )}

          {item.type === 'molecule' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%' }}>
              <circle cx="6" cy="6" r="3" fill="rgba(167, 139, 250, 0.15)" />
              <circle cx="18" cy="8" r="3" fill="rgba(167, 139, 250, 0.15)" />
              <circle cx="12" cy="18" r="4" fill="rgba(167, 139, 250, 0.15)" />
              <line x1="8.5" y1="7" x2="15.5" y2="7.5" />
              <line x1="8" y1="8" x2="10" y2="15" />
              <line x1="16.5" y1="10.5" x2="14" y2="15" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}
