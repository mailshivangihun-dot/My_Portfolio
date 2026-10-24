import React, { useState } from 'react';
import { WhatsAppIcon } from './SocialIcons';
import { nutritionistProfile } from '../data/nutritionData';

export default function FloatingWhatsApp() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="floating-wa-container"
      style={{
        position: 'fixed',
        bottom: '28px',
        right: '28px',
        zIndex: 99,
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        flexDirection: 'row-reverse',
      }}
    >
      {/* WhatsApp Button */}
      <a
        href={nutritionistProfile.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Shivangi Hun"
        className="floating-wa-btn"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          width: '58px',
          height: '58px',
          borderRadius: '50%',
          background: '#25D366',
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 28px rgba(37, 211, 102, 0.45)',
          transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
          transform: hovered ? 'scale(1.1) rotate(6deg)' : 'scale(1)',
          position: 'relative',
          flexShrink: 0,
        }}
      >
        {/* Soft pulse wave */}
        <span
          style={{
            position: 'absolute',
            inset: '-4px',
            borderRadius: '50%',
            background: 'rgba(37, 211, 102, 0.35)',
            zIndex: -1,
            animation: 'pulseWhatsAppWave 2.4s infinite ease-out',
          }}
        />

        <WhatsAppIcon size={30} color="#FFFFFF" />

        {/* Online Status Green Dot */}
        <span
          style={{
            position: 'absolute',
            top: '2px',
            right: '2px',
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            background: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#10B981',
            }}
          />
        </span>
      </a>

      {/* Expandable Chat Pill */}
      <a
        href={nutritionistProfile.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-wa-label"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: '#FFFFFF',
          borderRadius: '999px',
          padding: '8px 16px',
          boxShadow: '0 6px 24px rgba(25, 34, 30, 0.1)',
          border: '1px solid rgba(20, 56, 43, 0.1)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          textDecoration: 'none',
          color: 'var(--text-primary)',
          fontSize: '0.82rem',
          fontWeight: 600,
          transition: 'all 0.25s ease',
          opacity: hovered ? 1 : 0.95,
          transform: hovered ? 'translateX(-4px)' : 'translateX(0)',
          whiteSpace: 'nowrap',
        }}
      >
        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#25D366' }} />
        <span>Chat on WhatsApp: <strong>{nutritionistProfile.whatsappNumber}</strong></span>
      </a>

      <style>{`
        @keyframes pulseWhatsAppWave {
          0% {
            transform: scale(0.95);
            opacity: 0.8;
          }
          70% {
            transform: scale(1.35);
            opacity: 0;
          }
          100% {
            transform: scale(1.35);
            opacity: 0;
          }
        }
        @media (max-width: 640px) {
          .floating-wa-container {
            bottom: 18px !important;
            right: 18px !important;
          }
          .floating-wa-label {
            display: none !important;
          }
          .floating-wa-btn {
            width: 50px !important;
            height: 50px !important;
          }
        }
      `}</style>
    </div>
  );
}
